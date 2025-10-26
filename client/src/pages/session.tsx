import { useState } from "react";
import { FloatingOverlay } from "@/components/floating-overlay";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import type { Peer } from "@shared/schema";
import { useLocation } from "wouter";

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

export default function Session() {
  const [, setLocation] = useLocation();
  const [isOwnMicMuted, setIsOwnMicMuted] = useState(false);
  const [isOwnCameraOff, setIsOwnCameraOff] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  const handleLeave = () => {
    console.log("Leaving session");
    setLocation("/");
  };

  const handleClose = () => {
    console.log("Closing overlay");
    setShowOverlay(false);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleLeave}
            data-testid="button-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          {!showOverlay && (
            <Button onClick={() => setShowOverlay(true)} data-testid="button-show-overlay">
              Show Overlay
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Live Class Simulation</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-4">
              <div className="text-center">
                <p className="text-2xl font-semibold mb-2">Physics Class - Chapter 5</p>
                <p className="text-muted-foreground">
                  Your live class would be playing here
                </p>
                <p className="text-sm text-muted-foreground mt-4">
                  The floating overlay appears on top of this content
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              In production, this would be your actual online class (YouTube, PW, Unacademy, etc.)
            </p>
          </CardContent>
        </Card>
      </div>

      {showOverlay && (
        <FloatingOverlay
          peers={mockPeers}
          isOwnMicMuted={isOwnMicMuted}
          isOwnCameraOff={isOwnCameraOff}
          onToggleMic={() => setIsOwnMicMuted(!isOwnMicMuted)}
          onToggleCamera={() => setIsOwnCameraOff(!isOwnCameraOff)}
          onClose={handleClose}
          onLeave={handleLeave}
        />
      )}
    </div>
  );
}
