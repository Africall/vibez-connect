import React, { useRef, useEffect } from 'react';
import { Video, VideoOff } from 'lucide-react';

interface VideoChatProps {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  isLocalVideoOff: boolean;
  matchedUser?: {
    name: string;
    age: number;
    interests: string[];
  };
}

const VideoChat: React.FC<VideoChatProps> = ({ 
  localStream, 
  remoteStream, 
  isLocalVideoOff,
  matchedUser 
}) => {
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);

  // Attach local stream to video element
  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
      
      // Control video track based on isLocalVideoOff
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isLocalVideoOff;
      }
    }
  }, [localStream, isLocalVideoOff]);

  // Attach remote stream to video element
  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      console.log('VideoChat: Attaching remote stream to video element');
      remoteVideoRef.current.srcObject = remoteStream;

      // Ensure remote audio tracks are enabled
      const audioTracks = remoteStream.getAudioTracks();
      audioTracks.forEach(track => {
        console.log('VideoChat: Enabling remote audio track:', track.label);
        track.enabled = true;
      });

      // Log stream details
      console.log('VideoChat: Remote stream tracks:', {
        videoTracks: remoteStream.getVideoTracks().length,
        audioTracks: remoteStream.getAudioTracks().length,
        videoEnabled: remoteStream.getVideoTracks()[0]?.enabled,
        audioEnabled: remoteStream.getAudioTracks()[0]?.enabled
      });
    } else if (remoteVideoRef.current && !remoteStream) {
      console.log('VideoChat: Clearing remote video srcObject');
      remoteVideoRef.current.srcObject = null;
    }
  }, [remoteStream]);

  const hasRemoteVideo = remoteStream && remoteStream.getVideoTracks().length > 0 && remoteStream.getVideoTracks()[0].enabled;

  return (
    <div className="space-y-4">
      {/* Remote Video - Always shows remote user's video if available */}
      <div className="relative bg-card border border-border rounded-2xl overflow-hidden aspect-video">
        {!remoteStream || !hasRemoteVideo ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4">
              <Video className="w-12 h-12 text-white" />
            </div>
            <p className="text-white text-lg font-medium">
              {remoteStream ? "Neighbor's camera is off" : "Connecting..."}
            </p>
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
        {matchedUser && (
          <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
            <p className="text-white font-medium">{matchedUser.name}, {matchedUser.age}</p>
            <p className="text-white/80 text-sm">{matchedUser.interests.join(", ")}</p>
          </div>
        )}
      </div>

      {/* Local Video (Picture-in-Picture) - Only controls YOUR video */}
      <div className="relative bg-card border border-border rounded-xl overflow-hidden aspect-video max-w-xs">
        {isLocalVideoOff || !localStream ? (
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
 