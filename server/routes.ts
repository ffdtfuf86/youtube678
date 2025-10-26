import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import type { Preference } from "@shared/schema";

interface ConnectedClient {
  ws: WebSocket;
  userId: string;
  displayName: string;
  preferences?: Preference;
  roomId?: string;
}

const clients = new Map<string, ConnectedClient>();
const rooms = new Map<string, Set<string>>();

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // WebSocket server for WebRTC signaling
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    let clientId: string | null = null;

    ws.on('message', (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());

        switch (message.type) {
          case 'join':
            // User joining with their info
            clientId = message.userId;
            clients.set(clientId, {
              ws,
              userId: message.userId,
              displayName: message.displayName,
              preferences: message.preferences,
            });
            console.log(`User ${message.displayName} (${clientId}) connected`);
            break;

          case 'find-match':
            // Find matching peers
            if (clientId) {
              const client = clients.get(clientId);
              if (client) {
                // Update client preferences
                client.preferences = message.preferences;
                
                const matches = findMatches(client);
                if (matches.length >= 1) {
                  // Create room with matched users
                  const roomId = crypto.randomUUID();
                  const roomMembers = [clientId, ...matches.slice(0, 2)]; // Max 3 total
                  
                  rooms.set(roomId, new Set(roomMembers));
                  
                  // Notify all room members
                  roomMembers.forEach(memberId => {
                    const member = clients.get(memberId);
                    if (member && member.ws.readyState === WebSocket.OPEN) {
                      member.roomId = roomId;
                      const peers = roomMembers
                        .filter(id => id !== memberId)
                        .map(id => {
                          const peer = clients.get(id);
                          return {
                            id: peer!.userId,
                            displayName: peer!.displayName,
                          };
                        });
                      
                      member.ws.send(JSON.stringify({
                        type: 'room-joined',
                        roomId,
                        peers,
                      }));
                    }
                  });
                } else {
                  // No matches found
                  if (client.ws.readyState === WebSocket.OPEN) {
                    client.ws.send(JSON.stringify({
                      type: 'no-match',
                      message: 'No matching peers found. Waiting for more users...',
                    }));
                  }
                }
              }
            }
            break;

          case 'signal':
            // WebRTC signaling between peers
            if (clientId) {
              const targetClient = clients.get(message.to);
              if (targetClient && targetClient.ws.readyState === WebSocket.OPEN) {
                targetClient.ws.send(JSON.stringify({
                  type: 'signal',
                  from: clientId,
                  signal: message.signal,
                }));
              }
            }
            break;

          case 'leave':
            // Leave room
            if (clientId) {
              const client = clients.get(clientId);
              if (client?.roomId) {
                const room = rooms.get(client.roomId);
                if (room) {
                  room.delete(clientId);
                  
                  // Notify other members
                  room.forEach(memberId => {
                    const member = clients.get(memberId);
                    if (member && member.ws.readyState === WebSocket.OPEN) {
                      member.ws.send(JSON.stringify({
                        type: 'peer-left',
                        peerId: clientId,
                      }));
                    }
                  });
                  
                  if (room.size === 0) {
                    rooms.delete(client.roomId);
                  }
                }
                client.roomId = undefined;
              }
            }
            break;
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      if (clientId) {
        const client = clients.get(clientId);
        if (client?.roomId) {
          const room = rooms.get(client.roomId);
          if (room) {
            room.delete(clientId);
            
            // Notify other members
            room.forEach(memberId => {
              const member = clients.get(memberId);
              if (member && member.ws.readyState === WebSocket.OPEN) {
                member.ws.send(JSON.stringify({
                  type: 'peer-left',
                  peerId: clientId,
                }));
              }
            });
            
            if (room.size === 0) {
              rooms.delete(client.roomId);
            }
          }
        }
        clients.delete(clientId);
        console.log(`User ${clientId} disconnected`);
      }
    });
  });

  return httpServer;
}

function findMatches(client: ConnectedClient): string[] {
  const matches: string[] = [];
  
  if (!client.preferences) return matches;
  
  // Find users with matching preferences who are not in a room
  for (const [userId, other] of Array.from(clients.entries())) {
    if (userId === client.userId || other.roomId) continue;
    if (!other.preferences) continue;
    
    // Match on subject
    if (other.preferences.subject === client.preferences.subject) {
      // Match on mood
      if (other.preferences.mood === client.preferences.mood) {
        // Check partner type preference
        const partnerMatch = 
          client.preferences.partnerType === 'both' ||
          other.preferences.partnerType === 'both';
        
        if (partnerMatch) {
          matches.push(userId);
        }
      }
    }
  }
  
  return matches;
}
