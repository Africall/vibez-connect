# Vibez Random Video Chat Documentation

## Overview

Vibez Random Video Chat is a real-time peer-to-peer (P2P) video chat feature that connects logged-in users within the same estate/community for random one-to-one video conversations. Built using WebRTC (`simple-peer`), Supabase Realtime for signaling, and inspired by Omegle's matching model.

## Architecture

```
Vibez Index (/vibez)
    └── Random Video Chat Link (for authenticated users)
        └── RandomVideo Page (/vibez/random)
            ├── RandomMatcher (matchmaking UI & logic)
            ├── VideoChat (video streams & controls)
            ├── ReportModal (safety/reporting)
            └── useWebRTC (P2P peer management)
                └── simple-peer (WebRTC wrapper)
                    └── Supabase Realtime (SDP/ICE signaling)
```

## File Structure

```
src/
├── pages/
│   └── vibez/
│       ├── Index.tsx                    # Vibez home (includes Random Chat CTA for signed-in users)
│       └── RandomVideo.tsx              # Main random video chat page orchestrator
├── components/
│   └── vibez/
│       └── mtaaloop/
│           ├── VideoChat.tsx            # Video rendering + mute/camera/report controls
│           ├── RandomMatcher.tsx        # Matchmaking UI + search status
│           └── ReportModal.tsx          # Report user interface (reused)
├── hooks/
│   └── useWebRTC.ts                     # WebRTC peer + signaling via Supabase Realtime
├── lib/
│   ├── webrtc/
│   │   └── iceServers.ts                # ICE server config (TURN/STUN)
│   └── matchReporting.ts                # Helper to submit reports to DB
└── integrations/
    └── supabase/
        └── client.ts                    # Supabase client (Realtime + Auth)

supabase/
├── functions/
│   └── matchmaker/
│       └── index.ts                     # Edge function: pair waiting users
└── migrations/
    └── 20251209_create_matches_and_reports.sql  # DB schema for matches + reports
```

---

## Components & Hooks

### 1. RandomVideo Page (`src/pages/vibez/RandomVideo.tsx`)

Main orchestrator for the random video chat experience. Manages matchmaking, WebRTC lifecycle, and user controls.

#### State Management

| State | Type | Default | Description |
|-------|------|---------|-------------|
| `currentMatchId` | `string \| null` | `null` | Active match room identifier |
| `isMuted` | `boolean` | `false` | Microphone mute state |
| `isVideoOff` | `boolean` | `false` | Camera on/off state |
| `connectedAt` | `number \| null` | `null` | Timestamp when peer connected |

#### Key Functions

| Function | Description |
|----------|-------------|
| `handleMatched(matchId)` | Called when matchmaker pairs users; initiates WebRTC handshake |
| `handleNext()` | End call, clear match state, restart search for next user |
| `toggleMute()` | Toggle audio tracks enabled/disabled |
| `toggleVideo()` | Toggle video tracks enabled/disabled |
| `handleReport(reason, details)` | Submit report with matched peer info to DB |

#### Control Buttons

- **Enable Camera**: Request media permissions (if not already granted)
- **Mute/Unmute**: Toggle microphone
- **Turn Camera On/Off**: Toggle video
- **Next**: Skip current match and auto-search for next
- **End**: Terminate call and stop searching

---

### 2. useWebRTC Hook (`src/hooks/useWebRTC.ts`)

Encapsulates all WebRTC peer creation, SDP/ICE exchange, and stream management using `simple-peer` and Supabase Realtime channels.

#### Props

```typescript
useWebRTC(userId: string | null)
```

#### Returns

```typescript
{
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  startCall(matchId: string): Promise<void>;
  answerCall(matchId: string): Promise<void>;
  hangup(): void;
  initLocalStream(): Promise<MediaStream>;
}
```

#### Signaling Flow

1. **Offer Creation**: Initiator calls `startCall(matchId)` → creates a Peer with `initiator: true` → generates SDP offer
2. **Signal Broadcast**: Hook broadcasts offer + ICE candidates to Supabase channel `mtaaloop:match:{matchId}`
3. **Answer Generation**: Non-initiator joins same channel → receives offer → calls `answerCall(matchId)` → generates answer
4. **Connection**: Both peers exchange candidates until connection established
5. **Cleanup**: Channels unsubscribed, tracks stopped on `hangup()`

#### Signaling Channel Scheme

- **Channel name**: `mtaaloop:match:{matchId}`
- **Message type**: broadcast event named `signal`
- **Message shape**:
  ```json
  {
    "from": "user-id",
    "matchId": "match-id",
    "data": {
      "type": "offer|answer|candidate",
      "sdp": "...",
      "candidate": {...},
      "sdpMid": "...",
      "sdpMLineIndex": ...
    },
    "ts": "ISO-8601-timestamp"
  }
  ```

---

### 3. VideoChat Component (`src/components/vibez/mtaaloop/VideoChat.tsx`)

Renders local and remote video streams with Omegle-style layout and controls.

#### Props

```typescript
interface VideoChatProps {
  isVideoOff?: boolean;
  isMuted?: boolean;
  localStream?: MediaStream | null;
  remoteStream?: MediaStream | null;
  onReport?: (reason: string, details: string) => Promise<void> | void;
  onEnd?: () => void;
  compact?: boolean;
}
```

#### Layout

- **Remote Video** (main, larger): Full-width video of matched peer
  - Shows neighbor info overlay (name, age, interests)
  - Report button in overlay
  - Displays placeholder (gradient) when camera is off
- **Local Video** (PiP, small): Picture-in-Picture of user's own video in corner
  - Shows "You" label
  - Mute/Camera/End Chat controls overlay

#### Responsive Sizing

- **Remote**: 
  - Compact mode: `h-48` (192px)
  - Full mode: `aspect-video` (16:9)
- **Local**:
  - Compact mode: `w-40 h-24` (160px × 96px)
  - Full mode: `aspect-video max-w-xs`

---

### 4. RandomMatcher Component (`src/components/vibez/mtaaloop/RandomMatcher.tsx`)

Handles matchmaking lifecycle and search UI. Uses forwardRef to expose `startSearch`/`stopSearch` for programmatic control (used by Next button).

#### Props

```typescript
interface RandomMatcherProps {
  onMatched?: (matchId: string) => void;
}

// Ref methods
interface RandomMatcherHandle {
  startSearch(): Promise<void>;
  stopSearch(): void;
  getStatus(): 'idle' | 'searching' | 'matched';
}
```

#### Matchmaking Flow

1. **User clicks "Find a neighbor"** → calls `startSearch()`
2. **Calls matchmaker Edge Function** with `{ userId, estateId, preferences }`
3. **Function checks for pending matches**:
   - If found: pairs users, returns shared `matchId`, emits `onMatched` callback
   - If not found: inserts pending row, subscribes to DB updates for when pairing occurs
4. **Row UPDATE triggers callback** → parent initiates WebRTC via `useWebRTC.startCall(matchId)`

#### Error Handling

- Shows error messages if:
  - User not authenticated
  - Auth still initializing
  - Matchmaker function returns error or non-2xx status
  - Network/Supabase failures

---

### 5. Matchmaker Edge Function (`supabase/functions/matchmaker/index.ts`)

Deno-based serverless function that pairs waiting users.

#### Request Body

```typescript
{
  userId: string;         // UUID of requesting user
  estateId: string;       // Estate/community ID
  preferences: object;    // (Optional) match preferences
}
```

#### Response (Match Found)

```json
{
  "matchId": "uuid",
  "peerUserId": "uuid"
}
```

#### Response (Waiting)

```json
{
  "status": "waiting",
  "record": {
    "id": "uuid",
    "match_id": null,
    "estate_id": "string",
    "initiator_user_id": "uuid",
    "peer_user_id": null,
    "status": "pending",
    "created_at": "timestamp"
  }
}
```

#### Logic

1. Queries `matches` table for pending rows in same estate from other users
2. If found:
   - Updates found row with `peer_user_id`, `match_id`, status→`active`
   - Inserts new row for caller with same `match_id`, status→`active`
   - Returns `matchId` to trigger immediate connection
3. If not found:
   - Inserts pending row for caller
   - Returns `waiting` status
   - Client subscribes to DB updates; when another user pairs, UPDATE triggers callback

---

### 6. ICE Servers Utility (`src/lib/webrtc/iceServers.ts`)

Reads environment variables and exports ICE servers for NAT traversal.

#### Usage

```typescript
import getIceServers from '@/lib/webrtc/iceServers';

const peer = new SimplePeer({
  config: { iceServers: getIceServers() }
});
```

#### Environment Variables

```env
VITE_TURN_URL=turn:your.turn.server:3478
VITE_TURN_USER=username
VITE_TURN_PASS=password
```

#### Defaults

- Always includes Google STUN (`stun:stun.l.google.com:19302`) as fallback
- If `VITE_TURN_*` vars are set, TURN server is added to list

---

## Database Schema

### matches Table

```sql
CREATE TABLE public.matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id text UNIQUE,                          -- Shared identifier for a peer pair
  estate_id text NOT NULL,                        -- Estate/community scope
  initiator_user_id uuid NOT NULL,                -- First user to request match
  peer_user_id uuid,                              -- Second user (NULL until paired)
  status text CHECK (status IN ('pending','active','completed','cancelled','failed')),
  metadata jsonb DEFAULT '{}'::jsonb,             -- Match metadata (preferences, etc.)
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### reports Table

```sql
CREATE TABLE public.reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid NOT NULL,                      -- User submitting report
  reported_user_id uuid NOT NULL,                 -- User being reported
  match_id uuid,                                  -- Associated match (nullable)
  reason text NOT NULL,                           -- Report category
  details jsonb DEFAULT '{}'::jsonb,              -- Additional info
  resolved boolean DEFAULT false,                 -- Admin review flag
  created_at timestamptz DEFAULT now()
);
```

---

## User Flow Diagram

```
┌──────────────────┐
│  Sign in to app  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Visit /vibez    │
│  (Vibez Index)   │
└────────┬─────────┘
         │
         ├─ If NOT signed in: No CTA shown
         │
         └─ If signed in: Show "Open Random Video Chat" button
              │
              ▼
         ┌──────────────────┐
         │ /vibez/random    │
         │ (RandomVideo)    │
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │  Find a neighbor │
         │  (RandomMatcher) │◄─────────────────┐
         │  Status: idle    │                  │
         └────────┬─────────┘                  │
                  │                            │
                  ▼                            │
         ┌──────────────────┐                  │
         │   Searching...   │                  │
         │   (Matcher UI)   │                  │
         └────────┬─────────┘                  │
                  │                            │
         ┌────────┴──────────┐                 │
         │ Matchmaker called │                 │
         │ (Edge Function)   │                 │
         └────────┬──────────┘                 │
                  │                            │
         ┌────────┴──────────┐                 │
         │                   │                 │
   Found Match         Waiting (DB UPDATE)     │
         │                   │                 │
         └────────┬──────────┘                 │
                  │                            │
                  ▼                            │
         ┌──────────────────┐                  │
         │  Match found!    │                  │
         │  (onMatched)     │                  │
         └────────┬─────────┘                  │
                  │                            │
                  ▼                            │
         ┌──────────────────┐                  │
         │  WebRTC handshake│                  │
         │  (useWebRTC)     │                  │
         │  SDP + ICE via   │                  │
         │  Supabase        │                  │
         │  Realtime        │                  │
         └────────┬─────────┘                  │
                  │                            │
                  ▼                            │
         ┌──────────────────┐                  │
         │   Connected!     │                  │
         │  (VideoChat)     │                  │
         │  Connected timer │                  │
         │  running         │                  │
         └────────┬─────────┘                  │
                  │                            │
         ┌────────┼─────────┬──────────┐       │
         │        │         │          │       │
      Next      End     Mute       Camera     │
      (Skip)   (Hangup) (Toggle)  (Toggle)   │
         │        │         │          │       │
    Click Next   Click End  Toggle     Toggle  │
    (End call)   (Hangup)   Audio      Video  │
         │        │         │          │       │
         └────────┴─────┬───┴──────────┘       │
                        │                     │
                        ▼                     │
              ┌─────────────────┐             │
              │  Return to idle │─────────────┘
              │  (RandomMatcher)│
              └─────────────────┘
```

---

## Features & Controls

### Omegle-Style Controls

| Control | Action | Icon |
|---------|--------|------|
| **Enable Camera** | Request media permissions | Mic |
| **Mute/Unmute** | Toggle audio tracks | Mic/MicOff |
| **Turn Camera On/Off** | Toggle video tracks | Video/VideoOff |
| **Next** | Skip match, auto-search next | SkipForward |
| **End** | Terminate call, return to idle | X |
| **Report** | Flag user for inappropriate behavior | AlertTriangle |

### Timer & Status

- **Connected For**: Displays elapsed seconds since peer connection established
- **Status Display**: Shows `idle`, `searching`, or `matched`
- **Error Messages**: Clear feedback if matchmaking fails

---

## Styling & Theming

### Color Tokens

| Token | Usage |
|-------|-------|
| `bg-background` | Page background |
| `bg-card` | Card surfaces, video overlays |
| `text-foreground` | Primary text |
| `text-muted-foreground` | Secondary text, timer |
| `border-border` | Video frame borders |
| `bg-mtaaloop-coral` | Accent elements |
| `bg-mtaaloop-teal` | Secondary accent |
| `bg-destructive` | End button, muted state |

### Responsive Design

- **Desktop**: Full layout, both videos visible
- **Mobile**: Stacked layout, controls below videos

---

## Route Information

| Route | Component | Auth Required | Description |
|-------|-----------|---------------|-------------|
| `/vibez` | `VibezIndex` | No | Vibez home page (shows Random Chat CTA if signed in) |
| `/vibez/random` | `RandomVideo` | No (but UI requires auth) | Random video chat page |

---

## Dependencies

| Package | Version | Usage |
|---------|---------|-------|
| `simple-peer` | `^9.11.1` | P2P WebRTC wrapper |
| `@types/simple-peer` | `^9.11.0` | TypeScript types |
| `webrtc-adapter` | `^8.0.0` | Browser WebRTC compatibility |
| `@supabase/supabase-js` | `^2.76.0` | Realtime signaling + Auth |
| `react` | `^18.3.1` | UI framework |
| `lucide-react` | `^0.462.0` | Icons |

---

## Environment Variables

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_TURN_URL=turn:your.turn.server:3478
VITE_TURN_USER=username
VITE_TURN_PASS=password
```

---

## Deployment & Setup Checklist

- [ ] Install dependencies: `npm install`
- [ ] Add `simple-peer`, `webrtc-adapter` to `package.json`
- [ ] Create Supabase migration: `supabase/migrations/20251209_create_matches_and_reports.sql`
- [ ] Deploy Supabase Edge Function: `supabase/functions/matchmaker/index.ts`
- [ ] Configure TURN server (or use free STUN only for testing)
- [ ] Set environment variables in `.env` (Supabase + TURN credentials)
- [ ] Test matchmaking: two browser tabs or devices → `/vibez/random` → "Find a neighbor"
- [ ] Verify WebRTC handshake: DevTools Network → look for SDP exchanges on `mtaaloop:match:*` channels
- [ ] Test controls: mute, camera, next, end

---

## Troubleshooting

### "global is not defined"
- **Cause**: `randombytes` (used by `simple-peer`) tries to access Node.js globals
- **Fix**: Ensure `src/main.tsx` includes polyfill:
  ```typescript
  (window as any).global = window as any;
  import 'webrtc-adapter';
  ```

### Matchmaker invocation fails
- **Check**: Supabase Edge Function deployed and accessible
- **Check**: Network tab for function URL and response status
- **Check**: Function logs in Supabase dashboard

### WebRTC connection fails / no remote video
- **Cause**: TURN server missing or unreachable
- **Fix**: Provision TURN server and set `VITE_TURN_*` env vars
- **Workaround**: Test on same WiFi (no NAT) or use free STUN-only mode (less reliable)

### No match found / stuck on "Searching"
- **Check**: DB migration applied (`matches` table exists)
- **Check**: Both users in same `estateId` or `estateId` is `null` (global search)
- **Workaround**: Open two tabs, same user account, both click "Find a neighbor" simultaneously

---

## Future Enhancements

1. **Connecting Overlay**: Show spinner while SDP exchange in progress
2. **Text Chat**: Data channel for side-channel messaging
3. **Smart Matching**: Filter by interests, age, reputation
4. **Cooldown**: Rate-limit skip button (e.g., 3s cooldown after match)
5. **Recording**: Optional call recording with consent
6. **Moderation**: AI content detection, manual review queue
7. **Reputation**: User ratings, badge system
8. **Friend System**: Add matched user as friend for direct future calls

---

## Support & Issues

For bugs or feature requests, open an issue in the repository or contact the development team.

---

**Last Updated**: December 9, 2025  
**Status**: MVP (Minimum Viable Product) — P2P WebRTC with basic matching and reporting
