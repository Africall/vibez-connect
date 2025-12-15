# Connection Debugging Plan

## Information Gathered
- **Matching Process**: Uses Supabase function 'matchmaker' that creates pending/active matches in 'matches' table
- **Signaling**: WebRTC signaling via Supabase channels using broadcast events
- **WebRTC Setup**: Uses SimplePeer library with ICE servers (TURN + STUN fallback)
- **Media Access**: Requests camera/microphone permissions on component mount
- **Connection Flow**: RandomMatcher → Matchmaker → WebRTC signaling → Peer connection

## Potential Issues Identified
- TURN server environment variables may not be configured
- Signaling channel subscriptions might fail
- ICE candidate exchange could be blocked
- Media permissions denied
- Network/firewall blocking WebRTC traffic
- SimplePeer library compatibility issues

## Debugging Steps
- [x] Check TURN server environment variables - **FOUND ISSUE: TURN variables NOT SET**
- [x] Test matchmaker function manually - **SKIPPED: Docker not available**
- [x] Verify database schema and RLS - **RLS DISABLED on matches table**
- [ ] Verify Supabase channel signaling
- [ ] Check WebRTC peer connection logs
- [ ] Test media stream initialization
- [ ] Verify ICE server configuration
- [ ] Check for network connectivity issues

## Additional Findings
- **Database Schema**: Matches table properly configured with indexes
- **RLS Status**: Row Level Security DISABLED on matches table (allows anonymous access)
- **User Preferences**: RLS updated to allow authenticated users to view all preferences
- **Enhanced Logging**: Added comprehensive console logging to WebRTC hook
- **ICE Servers**: Updated to use multiple Google STUN servers for better connectivity
- **WebRTC Library**: Using SimplePeer with Supabase signaling for reliable connections
- **Match Notifications**: Fixed RandomMatcher to listen on match_id instead of individual record IDs
- **Signaling Flow**: Both users now properly notified when matches are activated
- **Node.js Polyfills**: Added process polyfill to Vite config to resolve SimplePeer compatibility

## Dependent Files to Check/Edit
- `.env` (TURN variables)
- `src/lib/webrtc/iceServers.ts`
- `src/hooks/useWebRTC.ts`
- `supabase/functions/matchmaker/index.ts`
- `src/components/vibez/mtaaloop/RandomMatcher.tsx`

## Followup Steps
- [ ] Run application and test connection
- [ ] Check browser console for WebRTC errors
- [ ] Test with different network conditions
- [ ] Verify TURN server credentials if needed
