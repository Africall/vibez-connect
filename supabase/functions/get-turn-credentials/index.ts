import { corsHeaders } from '../_shared/cors.ts'

function base64(bytes: ArrayBuffer) {
  const bin = String.fromCharCode(...new Uint8Array(bytes))
  return btoa(bin)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY')
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN') // e.g. "mtaaloop.metered.live"

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      return new Response(
        JSON.stringify({
          error: 'Missing TURN env vars',
          iceServers: [
            { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
          ],
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 2 hours
    const expiry = Math.floor(Date.now() / 1000) + 7200

    // If you want per-user, read JWT here; for now keep stable but unique-ish:
    const userId = 'anonymous'

    // Metered username: "<expiry>:<userId>"
    const username = `${expiry}:${userId}`

    // HMAC-SHA1(username, secret)
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(METERED_SECRET_KEY),
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    )
    const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(username))
    const credential = base64(sig)

    const iceServers: RTCIceServer[] = [
      // ✅ Correct STUN ports
      { urls: [`stun:stun.${METERED_DOMAIN}:3478`] },

      // Optional public STUN backups
      { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },

      // ✅ TURN UDP + TCP (3478)
      {
        urls: [
          `turn:turn.${METERED_DOMAIN}:3478?transport=udp`,
          `turn:turn.${METERED_DOMAIN}:3478?transport=tcp`,
        ],
        username,
        credential,
      },

      // ✅ TURNS over 443 (TCP) – critical for mobile networks / restrictive firewalls
      {
        urls: [`turns:turn.${METERED_DOMAIN}:443?transport=tcp`],
        username,
        credential,
      },
    ]

    return new Response(
      JSON.stringify({ iceServers, expires_at: expiry, domain: METERED_DOMAIN }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : String(error),
        iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }],
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
