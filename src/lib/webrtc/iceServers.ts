import { supabase } from '@/integrations/supabase/client';

let cachedIceServers: RTCIceServer[] | null = null;
let cacheExpiration: number | null = null;

// Debug: set true to bypass cache
const FORCE_FRESH = true;

// Cache TURN credentials for 90 minutes (TURN expires in 2 hours)
const CACHE_DURATION = 90 * 60 * 1000;

const STUN_FALLBACK: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

function normalizeUrls(urls: any): string[] {
  if (!urls) return [];
  if (Array.isArray(urls)) return urls.filter(Boolean);
  if (typeof urls === 'string') return [urls];
  return [];
}

export async function getIceServers(): Promise<RTCIceServer[]> {
  // Use cache unless forcing fresh
  if (!FORCE_FRESH && cachedIceServers && cacheExpiration && Date.now() < cacheExpiration) {
    console.log(
      'Using cached ICE servers, expires in:',
      Math.round((cacheExpiration - Date.now()) / 1000),
      'seconds'
    );
    return cachedIceServers;
  }

  console.log('Fetching TURN credentials from Supabase...');

  try {
    const { data, error } = await supabase.functions.invoke('get-turn-credentials');

    console.log('TURN function response - data:', data, 'error:', error);

    if (error || !data?.iceServers) {
      console.warn('TURN failed / missing iceServers. Falling back to STUN only.');
      return STUN_FALLBACK;
    }

    // ✅ Validate + normalize
    const raw = Array.isArray(data.iceServers) ? data.iceServers : [];
    const validated: RTCIceServer[] = raw
      .map((s: any) => {
        const urls = normalizeUrls(s.urls);
        if (!urls.length) return null;

        const server: RTCIceServer = { urls };

        // only attach creds if present
        if (s.username && s.credential) {
          server.username = s.username;
          server.credential = s.credential;
        }

        return server;
      })
      .filter(Boolean) as RTCIceServer[];

    if (!validated.length) {
      console.warn('No valid ICE servers after validation. Using STUN fallback.');
      return STUN_FALLBACK;
    }

    // ✅ Helpful debug: ensure TURN/TURNS exists (mobile needs TURNS:443 often)
    const hasTurn = validated.some((s) =>
      normalizeUrls(s.urls).some((u) => u.startsWith('turn:') || u.startsWith('turns:'))
    );
    const hasTurns443 = validated.some((s) =>
      normalizeUrls(s.urls).some((u) => u.startsWith('turns:') && u.includes(':443'))
    );

    console.log('ICE servers validated:', validated.length, {
      hasTurn,
      hasTurns443,
    });

    // ✅ Cache the validated list (not raw)
    cachedIceServers = validated;
    cacheExpiration = Date.now() + CACHE_DURATION;

    return validated;
  } catch (err) {
    console.error('Error fetching TURN credentials:', err);
    return STUN_FALLBACK;
  }
}

export default getIceServers;
