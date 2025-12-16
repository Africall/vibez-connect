import { createClient } from 'npm:@supabase/supabase-js'
import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    console.log('Matchmaker function called with method:', req.method);

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    console.log('Environment check - SUPABASE_URL:', supabaseUrl ? 'SET' : 'NOT SET');
    console.log('Environment check - SUPABASE_SERVICE_ROLE_KEY:', supabaseServiceKey ? 'SET' : 'NOT SET');

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Missing required environment variables');
      return new Response(JSON.stringify({
        error: 'Server configuration error: Missing environment variables',
        details: {
          supabaseUrl: !!supabaseUrl,
          supabaseServiceKey: !!supabaseServiceKey
        }
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    const body = await req.json().catch(() => ({}));
    console.log('Request body:', body);

    const userId = body.userId;
    const estateId = body.estateId;
    const preferences = body.preferences ?? {};

    console.log('Parsed parameters:', { userId, estateId, preferences });

    if (!userId) {
      console.log('Missing userId in request');
      return new Response(JSON.stringify({ error: 'Missing userId' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      });
    }

    console.log('Attempting to find pending matches...');

    // Clean up stale pending matches first (older than 10 minutes)
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    await supabaseAdmin
      .from('matches')
      .delete()
      .eq('status', 'pending')
      .lt('created_at', tenMinutesAgo);

    // Try to find a pending match from another user (only very recent ones to ensure user is still waiting)
    // If estateId is provided, match within the same estate; otherwise, match globally
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();

    let query = supabaseAdmin
      .from('matches')
      .select('*')
      .eq('status', 'pending')
      .neq('initiator_user_id', userId)
      .gte('created_at', twoMinutesAgo) // Only match with very recent pending matches

    if (estateId) {
      // Estate-specific matching
      query = query.eq('estate_id', estateId)
    }
    // If no estateId, match globally (no estate filter)

    console.log('Executing query for pending matches...');
    const { data: pendingMatches, error: pendingError } = await query.limit(1)
    console.log('Query result:', { data: pendingMatches, error: pendingError });

    if (pendingError) {
      console.error('Database query error:', pendingError);
      throw pendingError;
    }

    if (pendingMatches && pendingMatches.length > 0) {
      const found = pendingMatches[0]

      // Verify that the waiting user has an active/confirmed account
      const { data: userData, error: userError } = await supabaseAdmin.auth.admin.getUserById(found.initiator_user_id)

      if (userError || !userData.user) {
        console.log('Waiting user not found or invalid:', found.initiator_user_id);
        // Remove stale pending match and continue to create new one
        await supabaseAdmin.from('matches').delete().eq('id', found.id);
      } else if (userData.user.email_confirmed_at === null) {
        console.log('Waiting user email not confirmed:', found.initiator_user_id);
        // Skip unconfirmed users - remove stale match
        await supabaseAdmin.from('matches').delete().eq('id', found.id);
      } else {
        // User is active and confirmed - proceed with match
        const matchId = found.match_id

        // Update the existing pending row to become active, set peer_user_id, and set role as initiator (was waiting first)
        await supabaseAdmin
          .from('matches')
          .update({ peer_user_id: userId, status: 'active', metadata: { role: 'initiator' } })
          .eq('id', found.id)

        // Insert a new row for the caller representing the same match, with role as responder
        const { data: insertData, error: insertError } = await supabaseAdmin
          .from('matches')
          .insert([
            {
              match_id: matchId,
              estate_id: estateId,
              initiator_user_id: userId,
              peer_user_id: found.initiator_user_id,
              status: 'active',
              metadata: { role: 'responder', preferences },
            },
          ])

        if (insertError) throw insertError

        // Allow realtime events to propagate to waiting users
        await new Promise(resolve => setTimeout(resolve, 200));

        return new Response(JSON.stringify({ matchId, peerUserId: found.initiator_user_id }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        })
      }
    }

    // No match found — insert a pending match row for the caller
    console.log('No pending matches found, creating new pending match...');

    // Generate a match_id for the pending match (will be used when matched)
    const pendingMatchId = crypto.randomUUID();

    const insertData = {
      match_id: pendingMatchId,
      estate_id: estateId,
      initiator_user_id: userId,
      status: 'pending',
      metadata: { preferences },
    };

    console.log('Inserting data:', insertData);

    const { data: created, error: createError } = await supabaseAdmin
      .from('matches')
      .insert([insertData])
      .select()

    console.log('Insert result:', { data: created, error: createError });

    if (createError) {
      console.error('Insert error:', createError);
      throw createError;
    }

    console.log('Matchmaker function completed successfully');
    return new Response(JSON.stringify({ status: 'waiting', record: created?.[0] ?? null }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})
