import { corsHeaders } from '../_shared/cors.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // OPTIONAL: Verify user auth here
    const userId = "anonymous"; // or from Supabase auth

    // Credentials valid for 2 hours to ensure stability during calls
    const expiry = Math.floor(Date.now() / 1000) + 7200;

    // Get environment variables
    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY');
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN');

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      console.error('Missing Metered TURN configuration');
      return new Response(JSON.stringify({
        error: 'TURN service configuration error',
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' }
        ]
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      });
    }

    // Metered username format
    const username = expiry + ":" + userId;
    console.log('TURN: Generating credentials for user:', userId, 'expiry:', expiry);
    console.log('TURN: Username:', username);

    // Generate HMAC password using Web Crypto API (Deno/Node.js compatible)
    const encoder = new TextEncoder();
    const keyData = encoder.encode(METERED_SECRET_KEY);
    const key = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    );
    const messageData = encoder.encode(username);
    const signature = await crypto.subtle.sign('HMAC', key, messageData);
    const credential = btoa(String.fromCharCode(...new Uint8Array(signature)));
    console.log('TURN: Generated credential (base64):', credential);

    // Check if TURN credentials are valid (basic validation)
    const isTurnValid = METERED_SECRET_KEY && METERED_SECRET_KEY.length > 10 && METERED_DOMAIN;

    const iceServers = [];

    // Always include STUN servers (free)
    iceServers.push({
      urls: [`stun:stun.${METERED_DOMAIN}:80`]
    });

    // Only include TURN servers if credentials appear valid
    if (isTurnValid) {
      iceServers.push({
        urls: [
          `turn:turn.${METERED_DOMAIN}:80`,
          `turn:turn.${METERED_DOMAIN}:443`,
          `turns:turn.${METERED_DOMAIN}:443`
        ],
        username,
        credential
      });
      console.log('✅ TURN servers included in ICE configuration');
    } else {
      console.log('⚠️ TURN servers skipped - invalid credentials, using STUN only');
      // Add fallback public STUN servers
      iceServers.push(
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      );
    }

    console.log('✅ TURN credentials generated successfully');
    console.log('🔑 Username:', username);
    console.log('🔐 Credential length:', credential.length);
    console.log('🌐 Domain:', METERED_DOMAIN);
    console.log('🕐 Expires:', new Date(expiry * 1000).toISOString());

    return new Response(
      JSON.stringify({
        iceServers,
        expires_at: expiry,
        domain: METERED_DOMAIN
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('TURN credentials error:', error);
    return new Response(JSON.stringify({
      error: error instanceof Error ? error.message : String(error),
      iceServers: [
        // Fallback to public STUN servers only
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
})
