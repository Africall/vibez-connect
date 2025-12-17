// supabase/functions/get-turn-credentials/index.ts
import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const userId = 'anonymous';

    // Valid for 2 hours
    const expiry = Math.floor(Date.now() / 1000) + 7200;

    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY');
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN');

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      return new Response(
        JSON.stringify({
          error: 'TURN configuration missing',
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 500,
        }
      );
    }

    // TURN REST API username format
    const username = `${expiry}:${userId}`;

    // Generate HMAC-SHA1 credential
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(METERED_SECRET_KEY),
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      encoder.encode(username)
    );

    const credential = btoa(
      String.fromCharCode(...new Uint8Array(signature))
    );

    // ✅ CORRECT ICE SERVERS
    const iceServers = [
      // Public STUN (required)
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },

      // TURN UDP (primary – mobile networks)
      {
        urls: `turn:turn.${METERED_DOMAIN}:3478?transport=udp`,
        username,
        credential,
      },

      // TURN TCP fallback
      {
        urls: `turn:turn.${METERED_DOMAIN}:80?transport=tcp`,
        username,
        credential,
      },

      // TURN TLS (best for restrictive networks)
      {
        urls: `turns:turn.${METERED_DOMAIN}:443?transport=tcp`,
        username,
        credential,
      },
    ];

    return new Response(
      JSON.stringify({
        iceServers,
        expires_at: expiry,
        domain: METERED_DOMAIN,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('TURN error:', error);

    return new Response(
      JSON.stringify({
        error: 'TURN credential generation failed',
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
