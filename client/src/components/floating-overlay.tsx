import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VideoThumbnail } from "@/components/video-thumbnail";
import { X, Minimize2, Maximize2, Mic, MicOff, Video, VideoOff, Settings, PhoneOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Peer } from "@shared/schema";

interface FloatingOverlayProps {
  peers: Peer[];
  onClose?: () => void;
  isOwnMicMuted?: boolean;
  isOwnCameraOff?: boolean;
  onToggleMic?: () => void;
  onToggleCamera?: () => void;
  onLeave?: () => void;
}

export function FloatingOverlay({
  peers,
  onClose,
  isOwnMicMuted = false,
  isOwnCameraOff = false,
  onToggleMic,
  onToggleCamera,
  onLeave,
}: FloatingOverlayProps) {
  const [isMinimized, setIsMinimized] = useState(false);

  const handleMuteToggle = (peerId: string) => {
    console.log(`Mute toggled for peer: ${peerId}`);
  };

  return (
    <Card
      className={cn(
        "fixed bottom-4 right-4 z-50 shadow-2xl transition-all duration-300",
        isMinimized ? "w-64" : "w-96"
      )}
      data-testid="floating-overlay"
    >
      <CardHeader className="p-2 cursor-move bg-card border-b flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium">Study Session</span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={() => setIsMinimized(!isMinimized)}
            data-testid="button-toggle-minimize"
          >
            {isMinimized ? (
              <Maximize2 className="w-3 h-3" />
            ) : (
              <Minimize2 className="w-3 h-3" />
            )}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={onClose}
            data-testid="button-close-overlay"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-2">
              {peers.map((peer) => (
                <VideoThumbnail
                  key={peer.id}
                  peerId={peer.id}
                  displayName={peer.displayName}
                  photoUrl={peer.photoUrl}
                  isMuted={peer.isAudioMuted}
                  isCameraOff={peer.isCameraOff}
                  onMuteToggle={() => handleMuteToggle(peer.id)}
                />
              ))}
            </div>
          </CardContent>

          <div className="p-2 border-t bg-card flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant={isOwnMicMuted ? "destructive" : "secondary"}
              onClick={onToggleMic}
              data-testid="button-toggle-mic"
            >
              {isOwnMicMuted ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant={isOwnCameraOff ? "destructive" : "secondary"}
              onClick={onToggleCamera}
              data-testid="button-toggle-camera"
            >
              {isOwnCameraOff ? (
                <VideoOff className="w-4 h-4" />
              ) : (
                <Video className="w-4 h-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={() => console.log("Settings clicked")}
              data-testid="button-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="destructive"
              onClick={onLeave}
              data-testid="button-leave"
            >
              <PhoneOff className="w-4 h-4" />
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
