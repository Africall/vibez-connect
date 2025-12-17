import { corsHeaders } from '../_shared/cors.ts'

function base64Encode(bytes: Uint8Array) {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { matchId } = await req.json().catch(() => ({}))

    if (!matchId) {
      return new Response(
        JSON.stringify({ error: 'matchId required' }),
        { status: 400, headers: corsHeaders }
      )
    }

    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY')
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN')

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      throw new Error('Missing TURN env vars')
    }

    // 🔒 FIXED 2-hour bucket (rounded)
    const expiry = Math.floor(Date.now() / 1000 / 3600) * 3600 + 7200

    // 🔑 MATCH-SCOPED username (same for both peers)
    const username = `${expiry}:${matchId}`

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

    const iceServers: RTCIceServer[] = [
      // STUN
      { urls: `stun:stun.${METERED_DOMAIN}:80` },

      // TURN UDP (fastest)
      {
        urls: [
          `turn:turn.${METERED_DOMAIN}:80?transport=udp`,
          `turn:turn.${METERED_DOMAIN}:443?transport=udp`,
        ],
        username,
        credential,
      },

      // TURN TCP
      {
        urls: [
          `turn:turn.${METERED_DOMAIN}:80?transport=tcp`,
          `turn:turn.${METERED_DOMAIN}:443?transport=tcp`,
        ],
        username,
        credential,
      },

      // TURN TLS 443 (fallback)
      {
        urls: `turns:turn.${METERED_DOMAIN}:443?transport=tcp`,
        username,
        credential,
      },
    ]

    return new Response(
      JSON.stringify({
        iceServers,
        expires_at: expiry,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : String(err),
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      }),
      { status: 500, headers: corsHeaders }
    )
  }
})
