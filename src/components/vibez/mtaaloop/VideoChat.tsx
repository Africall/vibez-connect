import React, { useRef, useEffect } from 'react';
import { Video, VideoOff } from 'lucide-react';

interface VideoChatProps {
  isVideoOff: boolean;
  isMuted: boolean;
}

const VideoChat: React.FC<VideoChatProps> = ({ isVideoOff, isMuted }) => {
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // TODO: Initialize WebRTC connection
    // This is a placeholder for the actual video chat implementation
    const initializeVideo = async () => {
      try {
        if (!isVideoOff) {
          const stream = await navigator.mediaDevices.getUserMedia({ 
            video: true, 
            audio: !isMuted 
          });
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        }
      } catch (error) {
        console.error('Error accessing media devices:', error);
      }
    };

    initializeVideo();

    return () => {
      // Cleanup: stop all tracks
      if (localVideoRef.current?.srcObject) {
        const stream = localVideoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isVideoOff, isMuted]);

  return (
    <div className="space-y-4">
      {/* Remote Video */}
      <div className="relative bg-card border border-border rounded-2xl overflow-hidden aspect-video">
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
            className="w-full h-full object-cover bg-gray-900"
          />
        )}
        
        {/* Neighbor Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
          <p className="text-white font-medium">John, 28</p>
          <p className="text-white/80 text-sm">Sports, Music</p>
        </div>
      </div>

      {/* Local Video (Picture-in-Picture) */}
      <div className="relative bg-card border border-border rounded-xl overflow-hidden aspect-video max-w-xs">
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
            className="w-full h-full object-cover bg-gray-900 scale-x-[-1]"
          />
        )}
        
        <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded px-2 py-1">
          <p className="text-white text-xs font-medium">You</p>
        </div>
      </div>
    </div>
  );
};

export default VideoChat;