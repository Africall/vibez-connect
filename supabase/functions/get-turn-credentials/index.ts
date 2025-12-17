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

  // Supabase requires body read or it returns 400
  const body = await req.json().catch(() => ({}))
  const matchId = body?.matchId || 'anonymous'

  try {
    const METERED_SECRET_KEY = Deno.env.get('METERED_SECRET_KEY')
    const METERED_DOMAIN = Deno.env.get('METERED_DOMAIN')

    if (!METERED_SECRET_KEY || !METERED_DOMAIN) {
      return new Response(
        JSON.stringify({
          error: 'Missing TURN env vars',
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
          ],
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 2 hour expiry
    const expiry = Math.floor(Date.now() / 1000) + 7200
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

    // ✅ FINAL ICE CONFIG (DO NOT ADD MORE)
    const iceServers = [
      // STUN first (fast, local, same network)
      { urls: 'stun:stun.l.google.com:19302' },

      // TURN fallback (cross-network, mobile, CGNAT)
      {
        urls: [`turns:turn.${METERED_DOMAIN}:443`],
        username,
        credential,
      },
    ]

    return new Response(
      JSON.stringify({
        iceServers,
        expires_at: expiry,
        domain: METERED_DOMAIN,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : String(err),
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
