import { useEffect, useRef, useState, useCallback } from "react";
import SimplePeer from "simple-peer";

interface UseWebRTCProps {
  localStream: MediaStream | null;
  onPeerStream: (peerId: string, stream: MediaStream) => void;
  onSignal: (to: string, signal: any) => void;
}

export function useWebRTC({ localStream, onPeerStream, onSignal }: UseWebRTCProps) {
  const peers = useRef<Map<string, SimplePeer.Instance>>(new Map());
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);

  const createPeer = useCallback((peerId: string, initiator: boolean) => {
    if (peers.current.has(peerId)) {
      return peers.current.get(peerId)!;
    }

    const peer = new SimplePeer({
      initiator,
      stream: localStream || undefined,
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
        ],
      },
    });

    peer.on('signal', (signal: SimplePeer.SignalData) => {
      onSignal(peerId, signal);
    });

    peer.on('stream', (stream: MediaStream) => {
      console.log('Received stream from peer:', peerId);
      onPeerStream(peerId, stream);
    });

    peer.on('error', (err: Error) => {
      console.error('Peer error:', peerId, err);
    });

    peer.on('close', () => {
      console.log('Peer connection closed:', peerId);
      peers.current.delete(peerId);
    });

    peers.current.set(peerId, peer);
    return peer;
  }, [localStream, onPeerStream, onSignal]);

  const connectToPeer = useCallback((peerId: string, initiator: boolean = true) => {
    createPeer(peerId, initiator);
  }, [createPeer]);

  const handleSignal = useCallback((peerId: string, signal: any) => {
    let peer = peers.current.get(peerId);
    
    if (!peer) {
      peer = createPeer(peerId, false);
    }
    
    try {
      peer.signal(signal);
    } catch (error) {
      console.error('Error handling signal:', error);
    }
  }, [createPeer]);

  const toggleAudio = useCallback(() => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !audioEnabled;
      });
      setAudioEnabled(!audioEnabled);
    }
  }, [localStream, audioEnabled]);

  const toggleVideo = useCallback(() => {
    if (localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = !videoEnabled;
      });
      setVideoEnabled(!videoEnabled);
    }
  }, [localStream, videoEnabled]);

  const cleanup = useCallback(() => {
    peers.current.forEach(peer => {
      peer.destroy();
    });
    peers.current.clear();
  }, []);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    connectToPeer,
    handleSignal,
    toggleAudio,
    toggleVideo,
    audioEnabled,
    videoEnabled,
    cleanup,
  };
}
