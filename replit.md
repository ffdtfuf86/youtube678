# StudyConnect - Peer-to-Peer Study Session Overlay

## Overview

StudyConnect is a web application that enables students to connect with 2-3 study partners during live online classes through a floating video overlay. The application uses peer-to-peer WebRTC connections to provide private, real-time video and audio communication without disrupting the main class lecture. Students can match with peers based on subject preferences, study mood, and partner type preferences, creating an unobtrusive collaborative learning experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: shadcn/ui built on Radix UI primitives with Tailwind CSS for styling
- Design follows a "new-york" style configuration with custom color tokens
- Emphasizes an unobtrusive, Discord-overlay-inspired floating window interface
- Dark theme as default with light theme support via context provider

**Routing**: wouter for lightweight client-side routing
- Landing page (`/`) for user onboarding and preference selection
- Session page (`/session`) for active peer connections

**State Management**:
- React hooks for local component state
- TanStack Query (React Query) for server state management
- Custom hooks for WebRTC (`use-webrtc`), WebSocket (`use-websocket`), media streams (`use-media-stream`), and authentication (`use-auth`)

**Key Design Patterns**:
- Component composition using Radix UI slot pattern
- Context providers for theme, authentication, and toast notifications
- Custom hook pattern for encapsulating complex logic (WebRTC, WebSocket, media device access)

### Backend Architecture

**Runtime**: Node.js with Express.js server

**Development Mode**: Vite middleware integration for HMR (Hot Module Replacement)

**Production Mode**: Static file serving of built client assets

**Real-Time Communication**:
- WebSocket server (ws library) for signaling and matchmaking
- Path: `/ws` for WebSocket connections
- Handles peer discovery, room creation, and WebRTC signal relay

**Session Management**:
- In-memory storage using Map data structures for users and rooms
- Simple session-based authentication using localStorage on client
- No persistent database in current implementation (designed for stateless operation)

**API Design**:
- RESTful endpoints minimal (primarily WebSocket-driven)
- Express middleware for logging, JSON parsing, and error handling

### WebRTC Peer-to-Peer Architecture

**Connection Strategy**: Direct peer-to-peer using SimplePeer library wrapper around native WebRTC

**STUN Servers**: Google's public STUN servers for NAT traversal
- `stun:stun.l.google.com:19302`
- `stun:stun1.l.google.com:19302`

**Signaling Flow**:
1. Client connects to WebSocket server with user ID and display name
2. Client sends preferences (subject, mood, partner type) to initiate matchmaking
3. Server matches users into rooms of 2-4 participants
4. Server facilitates ICE candidate and SDP offer/answer exchange between peers
5. Direct peer connections established for media streams

**Media Handling**:
- User media accessed via `navigator.mediaDevices.getUserMedia()`
- Tracks can be toggled (mute/unmute audio, enable/disable video)
- Multiple peer streams managed in client-side Map structure

### Data Schema and Storage

**User Model**:
```typescript
{
  id: string (UUID)
  username: string
  email: string
  displayName: string
  photoUrl: string (optional)
}
```

**Preference Model**:
```typescript
{
  subject: string
  mood: "focus" | "chill"
  partnerType: "boy" | "girl" | "both"
}
```

**Peer Model**:
```typescript
{
  id: string
  displayName: string
  photoUrl: string (optional)
  isMuted: boolean
  isCameraOff: boolean
  isAudioMuted: boolean
}
```

**Database Configuration**: 
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts` using drizzle-orm pg-core
- Migration output directory: `./migrations`
- Currently using in-memory storage, database integration prepared for future scaling

**Storage Rationale**: In-memory storage chosen for MVP to minimize infrastructure dependencies and latency. For production scale, the Drizzle schema is ready to persist users, sessions, and connection logs to PostgreSQL (likely Neon serverless).

### Authentication System

**Approach**: Simplified username-based authentication without third-party providers

**Flow**:
1. User prompted to enter display name on first visit via modal dialog
2. User object created with random UUID and stored in localStorage
3. No password or email verification (optimized for quick onboarding)
4. Session persists across page reloads via localStorage

**Future Considerations**: Authentication system designed to be easily upgradeable to Firebase, Auth0, or similar providers when user persistence and security requirements increase.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives (accordion, dialog, dropdown, popover, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **shadcn/ui**: Pre-built component patterns combining Radix UI and Tailwind
- **Lucide React**: Icon library for consistent iconography

### WebRTC and Real-Time Communication
- **simple-peer**: WebRTC wrapper simplifying peer connection setup
- **ws (WebSocket)**: WebSocket library for Node.js signaling server
- **Google STUN servers**: Public STUN servers for NAT traversal (no TURN servers currently configured)

### Form and Data Management
- **React Hook Form**: Form state management and validation
- **@hookform/resolvers**: Integration with Zod schema validation
- **Zod**: TypeScript-first schema validation
- **drizzle-zod**: Automatic Zod schema generation from Drizzle ORM schemas

### Database and ORM
- **Drizzle ORM**: Lightweight TypeScript ORM for SQL databases
- **@neondatabase/serverless**: Neon serverless Postgres driver
- **drizzle-kit**: CLI tool for schema migrations

### Build and Development Tools
- **Vite**: Fast build tool and development server
- **esbuild**: JavaScript bundler for production builds
- **tsx**: TypeScript execution for Node.js
- **TypeScript**: Static type checking

### Routing and State
- **wouter**: Minimalist routing library (3KB alternative to React Router)
- **TanStack Query**: Powerful async state management for data fetching

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code navigation enhancement
- **@replit/vite-plugin-dev-banner**: Development environment indicator

### Session Storage
- **connect-pg-simple**: PostgreSQL session store for Express (prepared for future use)