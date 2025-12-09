export function getIceServers(): RTCIceServer[] {
  const servers: RTCIceServer[] = [];

  const turnUrl = (import.meta.env as any).VITE_TURN_URL;
  const turnUser = (import.meta.env as any).VITE_TURN_USER;
  const turnPass = (import.meta.env as any).VITE_TURN_PASS;

  if (turnUrl) {
    servers.push({ urls: [turnUrl], username: turnUser, credential: turnPass });
  }

  // Always include a public STUN as a fallback
  servers.push({ urls: ['stun:stun.l.google.com:19302'] });

  return servers;
}

export default getIceServers;
