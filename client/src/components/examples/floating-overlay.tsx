import { useState } from "react";
import { FloatingOverlay } from "../floating-overlay";
import type { Peer } from "@shared/schema";

const mockPeers: Peer[] = [
  {
    id: "peer1",
    displayName: "Alex Johnson",
    isMuted: false,
    isCameraOff: false,
    isAudioMuted: false,
  },
  {
    id: "peer2",
    displayName: "Priya Sharma",
    isMuted: true,
    isCameraOff: false,
    isAudioMuted: true,
  },
  {
    id: "peer3",
    displayName: "John Smith",
    isMuted: false,
    isCameraOff: true,
    isAudioMuted: false,
  },
];

export default function FloatingOverlayExample() {
  const [isOwnMicMuted, setIsOwnMicMuted] = useState(false);
  const [isOwnCameraOff, setIsOwnCameraOff] = useState(false);

  return (
    <div className="relative h-screen bg-background">
      <FloatingOverlay
        peers={mockPeers}
        isOwnMicMuted={isOwnMicMuted}
        isOwnCameraOff={isOwnCameraOff}
        onToggleMic={() => setIsOwnMicMuted(!isOwnMicMuted)}
        onToggleCamera={() => setIsOwnCameraOff(!isOwnCameraOff)}
        onClose={() => console.log("Overlay closed")}
        onLeave={() => console.log("Left session")}
      />
    </div>
  );
}
