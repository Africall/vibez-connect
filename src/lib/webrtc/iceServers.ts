export function getIceServers(): RTCIceServer[] {
  const servers: RTCIceServer[] = [];

  const turnUrl = (import.meta.env as any).VITE_TURN_URL;
  const turnUser = (import.meta.env as any).VITE_TURN_USER;
  const turnPass = (import.meta.env as any).VITE_TURN_PASS;

  if (turnUrl) {
    servers.push({ urls: [turnUrl], username: turnUser, credential: turnPass });
  }

  // Multiple STUN servers for better connectivity
  servers.push(
    { urls: ['stun:stun.l.google.com:19302'] },
    { urls: ['stun:stun1.l.google.com:19302'] },
    { urls: ['stun:stun2.l.google.com:19302'] },
    { urls: ['stun:stun3.l.google.com:19302'] },
    { urls: ['stun:stun4.l.google.com:19302'] }
  );

  return servers;
}

export default getIceServers;
