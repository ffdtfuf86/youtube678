import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video as VideoIcon, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoThumbnailProps {
  peerId: string;
  displayName: string;
  photoUrl?: string;
  isMuted?: boolean;
  isCameraOff?: boolean;
  stream?: MediaStream;
  onMuteToggle?: () => void;
  isActiveSpeaker?: boolean;
}

export function VideoThumbnail({
  peerId,
  displayName,
  photoUrl,
  isMuted = false,
  isCameraOff = false,
  stream,
  onMuteToggle,
  isActiveSpeaker = false,
}: VideoThumbnailProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className={cn(
        "relative aspect-[4/3] rounded-md overflow-hidden bg-muted group",
        isActiveSpeaker && "ring-2 ring-primary"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`video-thumbnail-${peerId}`}
    >
      {isCameraOff || !stream ? (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <Avatar className="w-20 h-20">
            <AvatarImage src={photoUrl} alt={displayName} />
            <AvatarFallback className="text-2xl">
              {getInitials(displayName)}
            </AvatarFallback>
          </Avatar>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-medium truncate">
            {displayName}
          </span>
          <div className="flex items-center gap-1">
            {isMuted ? (
              <MicOff className="w-4 h-4 text-red-400" data-testid={`icon-muted-${peerId}`} />
            ) : (
              <Mic className="w-4 h-4 text-white" data-testid={`icon-unmuted-${peerId}`} />
            )}
          </div>
        </div>
      </div>

      {isCameraOff && (
        <div className="absolute top-2 right-2">
          <VideoOff className="w-4 h-4 text-muted-foreground" />
        </div>
      )}

      {onMuteToggle && isHovered && (
        <div className="absolute top-2 right-2">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={onMuteToggle}
            data-testid={`button-mute-${peerId}`}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
        </div>
      )}
    </div>
  );
}
