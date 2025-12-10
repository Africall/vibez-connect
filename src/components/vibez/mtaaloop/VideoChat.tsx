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
    <div className="flex flex-col h-full">
      {/* Remote Video - Main video area */}
      <div className="flex-1 relative bg-card border border-border rounded-2xl overflow-hidden min-h-0">
        {isVideoOff ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3">
              <Video className="w-8 h-8 text-white" />
            </div>
            <p className="text-white text-base font-medium">Camera is off</p>
          </div>
        ) : (
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover bg-gray-900"
          />
        )}

        {/* Neighbor Info Overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-sm rounded-lg p-2 flex items-center justify-between">
          <div>
            <p className="text-white font-medium text-sm">John, 28</p>
            <p className="text-white/80 text-xs">Sports, Music</p>
          </div>
          <div>
            <button
              className="btn btn-xs bg-destructive text-destructive-foreground"
              onClick={() => setReportOpen(true)}
            >
              Report
            </button>
          </div>
        </div>
      </div>

      {/* Local Video (Picture-in-Picture) - Compact overlay */}
      <div className="absolute top-4 right-4 w-32 h-24 bg-card border border-border rounded-lg overflow-hidden shadow-lg">
        {isVideoOff ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-mtaaloop-teal to-mtaaloop-coral">
            <VideoOff className="w-4 h-4 text-white mb-1" />
            <p className="text-white text-xs font-medium">Off</p>
          </div>
        ) : (
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover bg-gray-900 scale-x-[-1]"
          />
        )}

        <div className="absolute bottom-1 left-1 right-1 bg-black/50 backdrop-blur-sm rounded px-1 py-0.5 flex items-center justify-between">
          <p className="text-white text-xs font-medium">You</p>
          <button
            className="btn btn-xs bg-destructive text-destructive-foreground text-xs px-1 py-0.5"
            onClick={() => {
              try {
                onEnd?.();
              } catch (e) {
                console.error('onEnd handler failed', e);
              }
            }}
          >
            End
          </button>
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
    </div>
  );
};

export default VideoChat;