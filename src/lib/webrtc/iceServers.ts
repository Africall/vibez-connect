import { supabase } from '@/integrations/supabase/client'

let cachedIceServers: RTCIceServer[] | null = null
let cacheExpiration: number | null = null

const FORCE_FRESH = true
const CACHE_DURATION = 90 * 60 * 1000

const STUN_FALLBACK: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
]

function normalizeUrls(urls: unknown): string[] {
  if (!urls) return []
  if (Array.isArray(urls)) return urls.filter(Boolean)
  if (typeof urls === 'string') return [urls]
  return []
}

export async function getIceServers(matchId: string): Promise<RTCIceServer[]> {
  if (!matchId) {
    console.warn('getIceServers called without matchId — STUN fallback')
    return STUN_FALLBACK
  }

  if (!FORCE_FRESH && cachedIceServers && cacheExpiration && Date.now() < cacheExpiration) {
    return cachedIceServers
  }

  console.log('Fetching TURN credentials from Supabase…', matchId)

  try {
    const { data, error } = await supabase.functions.invoke(
      'get-turn-credentials',
      {
        body: { matchId },
      }
    )

    if (error || !data?.iceServers) {
      console.warn('TURN failed — STUN fallback', error)
      return STUN_FALLBACK
    }

    const raw = Array.isArray(data.iceServers) ? data.iceServers : []

    let username: string | undefined
    let credential: string | undefined
    let domain: string | undefined

    for (const s of raw) {
      if (s.username && s.credential) {
        username = s.username
        credential = s.credential
      }

      const urls = normalizeUrls(s.urls)
      const turns = urls.find((u) => u.startsWith('turns:'))
      if (turns) {
        const m = turns.match(/turns:turn\.([^:/]+)/)
        if (m) domain = m[1]
      }
    }

    if (!username || !credential || !domain) {
      console.warn('Missing TURN credentials — STUN fallback')
      return STUN_FALLBACK
    }

    const iceServers: RTCIceServer[] = [
      { urls: `stun:stun.${domain}:80` },
      {
        urls: [
          `turns:turn.${domain}:443?transport=tcp`,
          `turn:turn.${domain}:443?transport=tcp`,
          `turn:turn.${domain}:80?transport=tcp`,
        ],
        username,
        credential,
      },
    ]

    console.log('✅ ICE servers locked to TCP/TLS TURN', iceServers)

    cachedIceServers = iceServers
    cacheExpiration = Date.now() + CACHE_DURATION

    return iceServers
  } catch (err) {
    console.error('TURN fetch error:', err)
    return STUN_FALLBACK
  }
}

export default getIceServers
