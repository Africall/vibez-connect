import { createClient } from 'npm:@supabase/supabase-js'
import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const body = await req.json().catch(() => ({}))
    const userId = body.userId
    const estateId = body.estateId
    const preferences = body.preferences ?? {}

    if (!userId) {
      return new Response(JSON.stringify({ error: 'Missing userId' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      })
    }

    // Try to find a pending match from another user
    // If estateId is provided, match within the same estate; otherwise, match globally
    let query = supabaseAdmin
      .from('matches')
      .select('*')
      .eq('status', 'pending')
      .neq('initiator_user_id', userId)

    if (estateId) {
      // Estate-specific matching
      query = query.eq('estate_id', estateId)
    }
    // If no estateId, match globally (no estate filter)

    const { data: pendingMatches, error: pendingError } = await query.limit(1)

    if (pendingError) throw pendingError

    if (pendingMatches && pendingMatches.length > 0) {
      const found = pendingMatches[0]
      // Create a shared match_id
      const matchId = crypto.randomUUID()

      // Update the existing pending row to become active and set peer_user_id and match_id
      await supabaseAdmin
        .from('matches')
        .update({ peer_user_id: userId, status: 'active', match_id: matchId })
        .eq('id', found.id)

      // Insert a new row for the caller representing the same match
      const { data: insertData, error: insertError } = await supabaseAdmin
        .from('matches')
        .insert([
          {
            match_id: matchId,
            estate_id: estateId,
            initiator_user_id: userId,
            peer_user_id: found.initiator_user_id,
            status: 'active',
            metadata: { preferences },
          },
        ])

      if (insertError) throw insertError

      return new Response(JSON.stringify({ matchId, peerUserId: found.initiator_user_id }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    // No match found — insert a pending match row for the caller
    const { data: created, error: createError } = await supabaseAdmin
      .from('matches')
      .insert([
        {
          estate_id: estateId,
          initiator_user_id: userId,
          status: 'pending',
          metadata: { preferences },
        },
      ])
      .select()

    if (createError) throw createError

    return new Response(JSON.stringify({ status: 'waiting', record: created?.[0] ?? null }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message ?? String(error) }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})
