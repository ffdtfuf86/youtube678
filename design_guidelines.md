# Student Live Connect Overlay App - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Discord's overlay system, Zoom's video grid layouts, and Linear's clean interface patterns. The design prioritizes minimal distraction while maintaining presence and connection.

## Core Design Principles

1. **Unobtrusive Presence**: Overlay should feel lightweight and non-intrusive to the main class experience
2. **Instant Recognition**: Video thumbnails and controls must be immediately understandable
3. **Smooth Interactions**: All transitions and movements should feel natural and fluid
4. **Privacy-First Visual Language**: Design communicates security and discretion

## Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono for room codes

**Hierarchy**:
- Headings: 600 weight, sizes 2xl to 4xl
- Body text: 400 weight, base to lg sizes
- UI labels: 500 weight, sm to base sizes
- Overlay text: 600 weight for visibility over video

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4, p-6
- Section spacing: gap-4, gap-6
- Overlay margins: m-2, m-4
- Icon spacing: space-x-2, space-y-2

**Grid Systems**:
- Video thumbnails: 2-3 column grid (grid-cols-2 lg:grid-cols-3)
- Settings panels: Single column with max-w-md
- Landing page: Traditional hero + 3-column features

## Component Library

### Navigation & Header
- Sticky header with frosted glass effect (backdrop-blur)
- Logo left, auth/profile right
- Compact height (h-16) to maximize content space
- Icons from Heroicons (outline style)

### Floating Overlay Window
**Structure**:
- Draggable handle bar at top (h-8) with grab cursor
- Close/minimize controls in top-right
- Video grid container with rounded corners (rounded-lg)
- Control bar at bottom (h-12) with essential toggles
- Total overlay size: w-80 to w-96, height auto-adjusts to content

**Video Thumbnails**:
- Aspect ratio: 4:3 for consistency
- Rounded corners (rounded-md)
- Each thumbnail includes:
  - Name label overlay at bottom
  - Mute indicator (top-right corner)
  - Border highlight for active speaker
  - Placeholder state with initials for camera-off

### Authentication & Onboarding
**Landing Page Structure**:
1. Hero section (h-screen with centered content)
   - Large headline (text-5xl to text-6xl)
   - Subheading explaining concept (text-xl)
   - Primary CTA button (h-12, px-8)
   - Secondary "How it works" link
   
2. Features section (3 columns on desktop)
   - Icon-first cards (icon size w-12 h-12)
   - Feature title (text-xl, font-600)
   - Description text (text-base)
   - Generous padding (p-8)

3. Privacy & Trust section (2 columns)
   - P2P diagram/illustration on left
   - Trust points as checklist on right

4. CTA section
   - Full-width with centered content
   - Large button with supporting text

**Preference Selection Screen**:
- Card-based interface (max-w-2xl centered)
- Three selection groups vertically stacked:
  - Subject tags (badge style with rounded-full)
  - Mood selector (large buttons with icons)
  - Partner preference (icon + label buttons)
- Each section has clear label (text-sm uppercase tracking-wide)
- "Start Connecting" button fixed at bottom

### Video Grid & Controls
**Active Session Layout**:
- Compact header showing session info
- Video grid with equal-sized thumbnails
- Each video card includes:
  - User name tag (bottom overlay)
  - Audio level indicator (subtle wave animation)
  - Mute button (appears on hover)
  - Camera status icon
- Control bar below grid:
  - Mic toggle (left)
  - Camera toggle (center-left)
  - Settings (center-right)
  - Leave/End session (right, destructive styling)

### Settings Panel
- Slide-out drawer from right (w-80)
- Sections with dividers:
  - Audio/Video device selection
  - Notification preferences
  - Privacy controls
  - Keyboard shortcuts reference
- Toggle switches for binary options
- Dropdowns for device selection

## Animations

**Essential Only**:
- Overlay drag: Smooth position updates (no spring physics)
- Video grid: Subtle fade-in when peers join
- Button states: Simple opacity changes
- Panel transitions: Slide animations (duration-300)

**Prohibited**:
- Distracting video effects
- Auto-playing animations
- Parallax scrolling
- Complex hover effects on video elements

## Accessibility

- All controls keyboard accessible
- Focus indicators on all interactive elements
- ARIA labels for icon-only buttons
- Screen reader announcements for peer join/leave
- High contrast mode support for overlay
- Minimum touch target size: 44x44px
- Skip navigation link in header

## Images

**Landing Page**:
- Hero background: Abstract gradient mesh or subtle pattern (full-width, fixed position)
- Feature section: 3 custom illustrations showing overlay in action, matchmaking process, and privacy features (w-64 h-64 per illustration)
- Trust section: Simple diagram showing P2P connection flow (max-w-md)

**In-App**:
- Empty state illustrations for no active session
- User avatars generated from initials when camera off
- Icon set from Heroicons for all UI controls

## Responsive Behavior

**Desktop (lg and up)**:
- Full overlay functionality
- Multi-column layouts for settings
- Expanded video grid

**Tablet (md)**:
- 2-column video grid
- Simplified control bar
- Condensed preference selection

**Mobile (base)**:
- Overlay becomes full-screen modal
- Single column everywhere
- Bottom sheet for settings
- Larger touch targets (h-12 minimum)

## Z-Index Strategy

- Base content: z-0
- Sticky header: z-10
- Settings drawer: z-20
- Floating overlay: z-30
- Modals/alerts: z-40
- Tooltips: z-50

This design creates a professional, distraction-free study tool that feels modern and trustworthy while maintaining focus on the primary class experience.