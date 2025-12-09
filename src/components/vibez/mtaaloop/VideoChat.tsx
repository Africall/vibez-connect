import React, { useRef, useEffect } from 'react';
import { Video, VideoOff } from 'lucide-react';
import { useState } from 'react';
import ReportModal from './ReportModal';

interface VideoChatProps {
  isVideoOff?: boolean;
  isMuted?: boolean;
  localStream?: MediaStream | null;
  remoteStream?: MediaStream | null;
}

interface VideoChatPropsInternal extends VideoChatProps {
  onReport?: (reason: string, details: string) => Promise<void> | void;
  onEnd?: () => void;
  compact?: boolean;
}

const VideoChat: React.FC<VideoChatPropsInternal> = ({ isVideoOff = false, isMuted = false, localStream: propLocalStream = null, remoteStream: propRemoteStream = null, onReport, onEnd, compact = false }) => {
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const internalLocalStreamRef = useRef<MediaStream | null>(null);
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    // If parent provides streams, prefer those
    if (propLocalStream && localVideoRef.current) {
      localVideoRef.current.srcObject = propLocalStream;
    }

    if (propRemoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = propRemoteStream;
    }

    // If no local stream provided, fall back to simple placeholder getUserMedia behavior
    const initializeLocal = async () => {
      if (!propLocalStream) {
        try {
          const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: !isMuted });
          internalLocalStreamRef.current = s;
          if (localVideoRef.current) localVideoRef.current.srcObject = s;
        } catch (error) {
          console.error('Error accessing media devices:', error);
        }
      }
    };

    initializeLocal();

    return () => {
      // Cleanup internal stream if we created one
      if (internalLocalStreamRef.current) {
        try {
          internalLocalStreamRef.current.getTracks().forEach((t) => t.stop());
        } catch (e) {
          // ignore
        }
        internalLocalStreamRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propLocalStream, propRemoteStream, isMuted]);

  return (
    <div className="space-y-4">
      {/* Remote Video */}
      <div className={`relative bg-card border border-border rounded-2xl overflow-hidden ${compact ? 'p-2' : 'aspect-video'}`}>
        {isVideoOff ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4">
              <Video className="w-12 h-12 text-white" />
            </div>
            <p className="text-white text-lg font-medium">Camera is off</p>
          </div>
        ) : (
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className={`w-full ${compact ? 'h-48' : 'h-full'} object-cover bg-gray-900`}
          />
        )}
        
        {/* Neighbor Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
          <div>
            <p className="text-white font-medium">John, 28</p>
            <p className="text-white/80 text-sm">Sports, Music</p>
          </div>
          <div>
            <button
              className="btn btn-sm bg-destructive text-destructive-foreground"
              onClick={() => setReportOpen(true)}
            >
              Report
            </button>
          </div>
        </div>
      </div>

      <ReportModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={async (reason: string, details: string) => {
          try {
            await onReport?.(reason, details);
          } catch (e) {
            console.error('report submit failed', e);
          }
          setReportOpen(false);
        }}
      />

      {/* Local Video (Picture-in-Picture) */}
      <div className={`relative bg-card border border-border rounded-xl overflow-hidden ${compact ? 'w-40' : 'aspect-video max-w-xs'}`}>
        {isVideoOff ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-mtaaloop-teal to-mtaaloop-coral">
            <VideoOff className="w-8 h-8 text-white mb-2" />
            <p className="text-white text-sm font-medium">Your camera is off</p>
          </div>
        ) : (
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className={`w-full ${compact ? 'h-24' : 'h-full'} object-cover bg-gray-900 scale-x-[-1]`}
          />
        )}
        
        <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded px-2 py-1 flex items-center justify-between">
          <p className="text-white text-xs font-medium">You</p>
          <div className="flex gap-2">
            <button className="btn btn-sm" onClick={() => { /* toggle camera placeholder */ }}>
              {isVideoOff ? 'Camera Off' : 'Camera On'}
            </button>
            <button
              className="btn btn-sm bg-destructive text-destructive-foreground"
              onClick={() => {
                try {
                  onEnd?.();
                } catch (e) {
                  console.error('onEnd handler failed', e);
                }
              }}
            >
              End Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoChat;