# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Priority Pulse** is a single-screen React Native mobile app for managing priorities across five time horizons (Day, Week, Month, Quarter, Year). Users rank up to 10 priorities per horizon via drag-and-drop, track completions, receive recurring push notifications, and reflect on daily accomplishments.

## Development Commands

This is an Expo managed workflow React Native project.

### Setup
```bash
npm install
# or
yarn install
```

### Running the App
```bash
# Start Expo development server
npx expo start

# Run on specific platforms
npx expo start --ios
npx expo start --android
npx expo start --web
```

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run a specific test file
npm test -- path/to/test-file.test.ts
```

### Code Quality
```bash
# Lint
npm run lint

# Format with Prettier (if configured)
npm run format
```

## Architecture

### Data Layer: Repository Pattern

All data access is abstracted behind repository interfaces, not direct SQLite calls. This is critical for future cloud sync migration.

**Structure:**
```
Components → Zustand stores → Repository interface → SQLite (current)
                                                   → Supabase (future)
```

**Repositories:**
- `PriorityRepository` - CRUD operations for priorities across all horizons
- `ReflectionRepository` - Daily reflection data and completion history
- `SettingsRepository` - User preferences, reminder cadences, quiet hours

**Why:** When adding cloud sync (Supabase/Firebase), only repository internals change. No component or store code needs modification. Repositories can also be mocked for testing.

### State Management: Zustand

Lightweight state management with minimal boilerplate. Each major domain has its own store:

- `usePriorityStore` - Manages priorities for all horizons (Day/Week/Month/Quarter/Year)
- `useReflectionStore` - Handles end-of-day reflections and completion history
- `useSettingsStore` - User preferences, notification settings, theme
- `useNotificationStore` - Manages notification scheduling and permissions

### Data Model

**User Settings:**
- `quiet_hours` - When notifications are suppressed
- `reflection_time` - When daily reflection prompt triggers (default: 8 PM)
- `theme` - Light/dark mode

**Horizons** (5 types: day | week | month | quarter | year):
- `horizon_type` - Which time horizon
- `reminder_cadence` - Notification frequency, enabled state, last sent timestamp
- `priorities[]` - Array of up to 10 priority items (ordered by rank)

**Priority:**
- `rank` - Position in list (1–N)
- `text` - Priority description
- `note` - Optional expandable free-text note
- `completed` - Boolean completion state
- `completed_at` - Timestamp when marked complete (null if incomplete)
- `created_at`, `updated_at` - Audit timestamps

**Reflection:**
- `date` - Reflection date
- `completion_rate` - Percentage of day priorities completed
- `reflection_text` - Optional free-text user note
- `priorities_snapshot[]` - Copy of day's priorities + completion states

### Key Dependencies

- **Drag-and-drop:** `react-native-draggable-flatlist` - Purpose-built for reorderable lists
- **Local storage:** `expo-sqlite` - Relational queries for completion history, reflections, analytics
- **Notifications:** `expo-notifications` - Local scheduled notifications (no backend needed for MVP)
- **State:** `zustand` - Lightweight state management

### UI Structure

**Single-screen app** with horizontal tab navigation:
- 5 tabs: Day · Week · Month · Quarter · Year
- Each tab shows a vertical list of priority cards
- Priority card components: checkbox, rank number, text, note indicator, drag handle
- Per-horizon "Completed" tab shows historical completions with timestamps

**Key Screens:**
- `HomeScreen` - Main priority list view with tabs
- `ReflectionScreen` - End-of-day reflection prompt
- `SettingsScreen` - Notification cadences, reflection time, quiet hours, theme, data export
- `OnboardingScreen` - 3-screen walkthrough for first launch

### Critical Flows

**Rollover Flow (Day priorities at midnight):**
When the day transitions, incomplete Day priorities trigger a prompt: "Carry forward or drop?" This must be handled gracefully with proper timezone handling.

**Notification Deep Linking:**
Tapping a notification must open directly to the correct time horizon tab. Implement using Expo's Linking API with custom URL schemes (e.g., `prioritypulse://horizon/day`).

**Reflection Prompt:**
Triggers at user-configured time (default 8 PM). Shows Day list with completion states, asks "Which priorities did you act on today?", captures optional free-text note, then prompts to review tomorrow's priorities.

**Completion Undo:**
When a priority is checked, show an "Undo" toast for 5 seconds. If tapped, revert completion state. Otherwise, card slides to bottom of list with strikethrough + muted color.

## MVP Scope Boundaries

**In scope:**
- Local-only storage (no user accounts or cloud sync)
- Up to 10 priorities per time horizon
- Drag-to-rank ordering
- Completion tracking with undo
- Recurring push notifications with configurable cadences
- End-of-day reflection prompts
- Basic completion stats (X of Y completed)

**Out of scope for MVP:**
- User accounts or authentication
- Cloud sync / cross-device access
- Collaboration or sharing features
- AI-generated priority suggestions
- Calendar or task manager integrations
- Analytics dashboard beyond simple stats
- Sub-tasks within priorities
- Home screen / lock screen widgets (requires native modules, not supported in Expo managed workflow)

## Known Limitations

**Home Screen Widgets:**
The roadmap includes displaying #1 priority as a persistent home/lock screen widget. This requires native code (iOS WidgetKit in Swift, Android widget APIs) and is NOT supported in Expo managed workflow. This feature requires either:
1. Ejecting to bare React Native workflow
2. Using `expo-dev-client` with custom native modules

Plan this as a separate effort post-MVP.

## Post-MVP Roadmap

1. **Cloud sync + accounts** - Repository pattern enables clean migration to Supabase/Firebase
2. **Weekly review ritual** - Guided reflection cascading Year → Quarter → Month → Week → Day
3. **Completion analytics** - Historical trends, streaks, heatmaps (SQLite already captures necessary data)
4. **Focus mode** - Lock screen widget showing #1 priority (requires native modules)
5. **AI coach** - Suggest alignment between priorities across horizons
6. **Integrations** - Google Calendar, Apple Reminders, Todoist, Notion

## Data Migration Strategy

When implementing cloud sync, SQLite will remain as local cache with bidirectional sync to Supabase:

1. Repository implementations switch from direct SQLite to Supabase client
2. Add sync conflict resolution (last-write-wins for MVP, operational transforms later)
3. Offline-first: local writes always succeed, sync in background
4. Migration script to upload existing local data on first cloud login
