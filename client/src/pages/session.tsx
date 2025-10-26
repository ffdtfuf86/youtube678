import { useState, useEffect, useRef } from "react";
import { FloatingOverlay } from "@/components/floating-overlay";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import type { Peer } from "@shared/schema";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useWebSocket } from "@/hooks/use-websocket";
import { useWebRTC } from "@/hooks/use-webrtc";
import { useMediaStream } from "@/hooks/use-media-stream";

export default function Session() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [peers, setPeers] = useState<Peer[]>([]);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isMatching, setIsMatching] = useState(true);
  const peerStreams = useRef<Map<string, MediaStream>>(new Map());

  // Get URL parameters
  const params = new URLSearchParams(window.location.search);
  const subject = params.get('subject') || '';
  const mood = params.get('mood') as 'focus' | 'chill' || 'focus';
  const partnerType = params.get('partner') as 'boy' | 'girl' | 'both' || 'both';

  // Media stream hook
  const { localStream, startStream, stopStream } = useMediaStream();

  // WebSocket connection
  const ws = useWebSocket(user?.id || '', user?.displayName || '');

  // WebRTC connections
  const webrtc = useWebRTC({
    localStream,
    onPeerStream: (peerId: string, stream: MediaStream) => {
      peerStreams.current.set(peerId, stream);
      setPeers(prev => prev.map(p => 
        p.id === peerId ? { ...p, isCameraOff: false } : p
      ));
    },
    onSignal: (to: string, signal: any) => {
      ws.sendSignal(to, signal);
    },
  });

  // Start media stream on mount
  useEffect(() => {
    startStream();
    return () => {
      stopStream();
      webrtc.cleanup();
    };
  }, []);

  // Handle WebSocket signal messages
  useEffect(() => {
    ws.on('signal', (data: any) => {
      webrtc.handleSignal(data.from, data.signal);
    });

    return () => {
      ws.off('signal');
    };
  }, [ws, webrtc]);

  // When room is joined, connect to peers
  useEffect(() => {
    if (ws.roomId && ws.peers.length > 0) {
      setIsMatching(false);
      
      // Create peer objects
      const newPeers: Peer[] = ws.peers.map(p => ({
        id: p.id,
        displayName: p.displayName,
        isMuted: false,
        isCameraOff: true,
        isAudioMuted: false,
      }));
      setPeers(newPeers);

      // Connect to each peer via WebRTC
      ws.peers.forEach((peer, index) => {
        // First peer initiates connections
        webrtc.connectToPeer(peer.id, index === 0);
      });
    }
  }, [ws.roomId, ws.peers]);

  // Find match on mount
  useEffect(() => {
    if (ws.isConnected && subject) {
      const preferences = { subject, mood, partnerType };
      ws.findMatch(preferences);
    }
  }, [ws.isConnected, subject, mood, partnerType]);

  const handleLeave = () => {
    ws.leaveRoom();
    setLocation("/");
  };

  const handleClose = () => {
    setShowOverlay(false);
  };

  if (!user) {
    return null;
  }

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

        {isMatching ? (
          <Card>
            <CardContent className="p-12">
              <div className="flex flex-col items-center justify-center text-center">
                <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                <h3 className="text-2xl font-semibold mb-2">Finding study partners...</h3>
                <p className="text-muted-foreground mb-4">
                  Looking for students studying {subject} in {mood} mode
                </p>
                <p className="text-sm text-muted-foreground">
                  This may take a moment. We're matching you with peers who share your preferences.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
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
        )}
      </div>

      {showOverlay && !isMatching && (
        <FloatingOverlay
          peers={peers}
          isOwnMicMuted={!webrtc.audioEnabled}
          isOwnCameraOff={!webrtc.videoEnabled}
          onToggleMic={webrtc.toggleAudio}
          onToggleCamera={webrtc.toggleVideo}
          onClose={handleClose}
          onLeave={handleLeave}
        />
      )}
    </div>
  );
}
