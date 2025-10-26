import { useEffect, useRef, useState, useCallback } from "react";
import type { Preference } from "@shared/schema";

interface PeerInfo {
  id: string;
  displayName: string;
}

interface WebSocketMessage {
  type: string;
  [key: string]: any;
}

export function useWebSocket(userId: string, displayName: string) {
  const ws = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [peers, setPeers] = useState<PeerInfo[]>([]);
  const messageHandlers = useRef<Map<string, (data: any) => void>>(new Map());

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      
      // Send join message
      socket.send(JSON.stringify({
        type: 'join',
        userId,
        displayName,
      }));
    };

    socket.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        
        // Handle built-in message types
        if (message.type === 'room-joined') {
          setRoomId(message.roomId);
          setPeers(message.peers);
        } else if (message.type === 'peer-left') {
          setPeers(prev => prev.filter(p => p.id !== message.peerId));
        } else if (message.type === 'no-match') {
          console.log(message.message);
        }
        
        // Call registered handlers
        const handler = messageHandlers.current.get(message.type);
        if (handler) {
          handler(message);
        }
      } catch (error) {
        console.error('WebSocket message parse error:', error);
      }
    };

    socket.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
      setRoomId(null);
      setPeers([]);
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.current = socket;

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
    };
  }, [userId, displayName]);

  const send = useCallback((message: WebSocketMessage) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
    }
  }, []);

  const findMatch = useCallback((preferences: Preference) => {
    send({
      type: 'find-match',
      preferences,
    });
  }, [send]);

  const sendSignal = useCallback((to: string, signal: any) => {
    send({
      type: 'signal',
      to,
      signal,
    });
  }, [send]);

  const leaveRoom = useCallback(() => {
    send({ type: 'leave' });
    setRoomId(null);
    setPeers([]);
  }, [send]);

  const on = useCallback((type: string, handler: (data: any) => void) => {
    messageHandlers.current.set(type, handler);
  }, []);

  const off = useCallback((type: string) => {
    messageHandlers.current.delete(type);
  }, []);

  return {
    isConnected,
    roomId,
    peers,
    findMatch,
    sendSignal,
    leaveRoom,
    on,
    off,
  };
}
