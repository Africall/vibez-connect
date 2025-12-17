import { supabase } from '@/integrations/supabase/client';

let cachedIceServers: RTCIceServer[] | null = null;
let cacheExpiration: number | null = null;

// Force fresh credentials for debugging
const FORCE_FRESH = true;

// Cache TURN credentials for 90 minutes (TURN expires in 2 hours)
const CACHE_DURATION = 90 * 60 * 1000;

export async function getIceServers(): Promise<RTCIceServer[]> {
  // Force fresh credentials for debugging (bypass cache)
  if (!FORCE_FRESH && cachedIceServers && cacheExpiration && Date.now() < cacheExpiration) {
    console.log('Using cached ICE servers, expires in:', Math.round((cacheExpiration - Date.now()) / 1000), 'seconds');
    return cachedIceServers;
  }

  console.log('Fetching fresh TURN credentials from Supabase...');

  try {
    // Call Supabase Edge Function for TURN credentials
    const { data, error } = await supabase.functions.invoke('get-turn-credentials');

    console.log('TURN function response - data:', data, 'error:', error);

    if (error) {
      console.warn('Failed to get TURN credentials, falling back to STUN only:', error);
      // Fallback to STUN servers only
      const fallbackServers = [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'stun:stun3.l.google.com:19302' },
        { urls: 'stun:stun4.l.google.com:19302' }
      ];
      return fallbackServers;
    }

    if (!data?.iceServers) {
      console.warn('No ICE servers returned, falling back to STUN only');
      const fallbackServers = [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ];
      return fallbackServers;
    }

    // Validate ICE server format
    const validatedServers = data.iceServers.filter((server: any) => {
      if (!server.urls) {
        console.warn('ICE server missing urls:', server);
        return false;
      }
      if (server.username && !server.credential) {
        console.warn('ICE server has username but no credential:', server);
        return false;
      }
      return true;
    });

    // Cache the servers
    cachedIceServers = data.iceServers;
    cacheExpiration = Date.now() + CACHE_DURATION;

    return data.iceServers;

  } catch (err) {
    console.error('Error fetching TURN credentials:', err);
    // Emergency fallback to STUN-only
    const fallbackServers = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ];
    return fallbackServers;
  }
}

// Legacy sync function for backward compatibility (deprecated)
export function getIceServersSync(): RTCIceServer[] {
  console.warn('getIceServersSync() is deprecated and may not work properly. Use getIceServers() instead.');
  // Emergency fallback servers
  return [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
  ];
}

export default getIceServers;
