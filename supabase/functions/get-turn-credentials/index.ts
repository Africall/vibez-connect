import { corsHeaders } from '../_shared/cors.ts'

function base64Encode(bytes: Uint8Array) {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY')
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN')

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      return new Response(
        JSON.stringify({
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
          error: 'Missing TURN env vars',
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }

    // ✅ IMPORTANT: use real user id when available (fine if anonymous for now)
    const userId = 'anonymous'

    // 2 hours
    const expiry = Math.floor(Date.now() / 1000) + 7200
    const username = `${expiry}:${userId}`

    const enc = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(METERED_SECRET_KEY),
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    )

    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(username))
    const credential = base64Encode(new Uint8Array(sig))

    const stun = { urls: [`stun:stun.${METERED_DOMAIN}:80`] }

    // ✅ CRITICAL: add TCP + TLS(443) transports explicitly
    const turn: RTCIceServer = {
      urls: [
        `turn:turn.${METERED_DOMAIN}:80?transport=tcp`,
        `turn:turn.${METERED_DOMAIN}:443?transport=tcp`,
        `turns:turn.${METERED_DOMAIN}:443?transport=tcp`,
      ],
      username,
      credential,
    }

    // (Optional) include UDP too, but TCP-only is usually best for mobile carriers
    const turnUdp: RTCIceServer = {
      urls: [
        `turn:turn.${METERED_DOMAIN}:80?transport=udp`,
        `turn:turn.${METERED_DOMAIN}:443?transport=udp`,
      ],
      username,
      credential,
    }

    return new Response(
      JSON.stringify({
        iceServers: [stun, turn, turnUdp],
        expires_at: expiry,
        domain: METERED_DOMAIN,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
        error: err instanceof Error ? err.message : String(err),
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
