# Priority Pulse - Project Implementation Plan

## Overview
This plan breaks down the development of Priority Pulse into phases, following the repository pattern architecture and MVP scope defined in CLAUDE.md.

---

## Phase 1: Project Setup & Foundation

### 1.1 Initialize Expo Project
- [ ] Create new Expo managed workflow project
- [ ] Configure TypeScript
- [ ] Set up project structure (src, components, screens, stores, repositories, types)
- [ ] Install core dependencies:
  - `zustand` - State management
  - `expo-sqlite` - Local storage
  - `expo-notifications` - Push notifications
  - `react-native-draggable-flatlist` - Drag-and-drop
- [ ] Configure ESLint and Prettier
- [ ] Set up testing framework (Jest + React Native Testing Library)

### 1.2 Define TypeScript Types
- [ ] Create `src/types/index.ts` with core type definitions:
  - `HorizonType` enum (day, week, month, quarter, year)
  - `Priority` interface
  - `Horizon` interface
  - `UserSettings` interface
  - `Reflection` interface
  - `ReminderCadence` interface
- [ ] Export all types from centralized location

---

## Phase 2: Data Layer (Repository Pattern)

### 2.1 Database Schema & Initialization
- [ ] Create `src/database/schema.ts` with SQLite schema definitions:
  - `priorities` table
  - `horizons` table
  - `reflections` table
  - `settings` table
- [ ] Create `src/database/init.ts` with database initialization logic
- [ ] Implement database migration system for future schema changes
- [ ] Add seed data for development/testing

### 2.2 Repository Interfaces
- [ ] Create `src/repositories/interfaces/IPriorityRepository.ts`
  - Define CRUD methods (create, read, update, delete, reorder)
  - Methods for getting priorities by horizon
  - Methods for toggling completion status
- [ ] Create `src/repositories/interfaces/IReflectionRepository.ts`
  - Methods for creating/reading reflections
  - Methods for getting completion history
- [ ] Create `src/repositories/interfaces/ISettingsRepository.ts`
  - Methods for getting/updating user settings
  - Methods for managing reminder cadences

### 2.3 SQLite Repository Implementations
- [ ] Implement `src/repositories/sqlite/PriorityRepository.ts`
  - All CRUD operations
  - Proper error handling
  - Transaction support for reordering
- [ ] Implement `src/repositories/sqlite/ReflectionRepository.ts`
  - Create reflection with priority snapshot
  - Query historical reflections
- [ ] Implement `src/repositories/sqlite/SettingsRepository.ts`
  - Get/set settings with defaults
  - Validate quiet hours and reflection time
- [ ] Create repository factory for dependency injection

### 2.4 Repository Unit Tests
- [ ] Test PriorityRepository CRUD operations
- [ ] Test ReflectionRepository data integrity
- [ ] Test SettingsRepository validation logic
- [ ] Mock database for isolated testing

---

## Phase 3: State Management (Zustand)

### 3.1 Priority Store
- [ ] Create `src/stores/usePriorityStore.ts`
  - State: priorities grouped by horizon
  - Actions: add, update, delete, reorder, toggleComplete
  - Connect to PriorityRepository
  - Handle optimistic updates
- [ ] Implement undo functionality for completions (5-second window)

### 3.2 Reflection Store
- [ ] Create `src/stores/useReflectionStore.ts`
  - State: current reflection, history
  - Actions: createReflection, getHistory, getCompletionStats
  - Connect to ReflectionRepository

### 3.3 Settings Store
- [ ] Create `src/stores/useSettingsStore.ts`
  - State: theme, quiet hours, reflection time, reminder cadences
  - Actions: updateSettings, updateCadence
  - Connect to SettingsRepository
  - Persist changes immediately

### 3.4 Notification Store
- [ ] Create `src/stores/useNotificationStore.ts`
  - State: permission status, scheduled notifications
  - Actions: requestPermissions, scheduleNotification, cancelNotification
  - Integration with expo-notifications
  - Respect quiet hours from settings

---

## Phase 4: Core UI Components

### 4.1 Priority Card Component
- [ ] Create `src/components/PriorityCard.tsx`
  - Display: rank number, text, completion checkbox, note indicator, drag handle
  - Handle: tap to expand note, checkbox toggle, drag gestures
  - Visual states: default, completed (strikethrough + muted), dragging
  - Animations: completion slide, undo toast

### 4.2 Horizon Tab Component
- [ ] Create `src/components/HorizonTab.tsx`
  - Vertical scrollable list of PriorityCards
  - Drag-and-drop reordering with react-native-draggable-flatlist
  - Empty state: "Add your first [horizon] priority"
  - Completion stats header: "X of Y completed"
  - Add priority button (max 10 per horizon)

### 4.3 Completed Tab Component
- [ ] Create `src/components/CompletedTab.tsx`
  - Historical view of completed priorities
  - Group by completion date
  - Show completion timestamp
  - Read-only (no drag/edit)

### 4.4 Common UI Components
- [ ] `Button.tsx` - Reusable button with variants
- [ ] `Input.tsx` - Text input with validation states
- [ ] `Toast.tsx` - Undo notification component
- [ ] `IconButton.tsx` - Icon-based action buttons
- [ ] `Card.tsx` - Base card component with elevation/shadow

---

## Phase 5: Main Screens

### 5.1 Home Screen
- [ ] Create `src/screens/HomeScreen.tsx`
  - Horizontal tab navigation (Day, Week, Month, Quarter, Year)
  - Tab persistence (remember last viewed horizon)
  - Header with settings icon
  - Floating "Add Priority" button
- [ ] Implement tab state management
- [ ] Handle deep linking from notifications

### 5.2 Settings Screen
- [ ] Create `src/screens/SettingsScreen.tsx`
  - Theme toggle (light/dark)
  - Reflection time picker (default 8 PM)
  - Quiet hours range picker
  - Reminder cadence controls per horizon:
    - Enable/disable toggle
    - Frequency picker (e.g., daily, 2x/day, 3x/day)
  - Data export button (JSON format)
  - App version and credits

### 5.3 Reflection Screen
- [ ] Create `src/screens/ReflectionScreen.tsx`
  - Triggered at configured reflection time (default 8 PM)
  - Display Day priorities with completion states
  - Prompt: "Which priorities did you act on today?"
  - Allow toggling completion for any priority
  - Free-text reflection note input
  - "Review Tomorrow's Priorities" flow
  - Save reflection with priority snapshot

### 5.4 Onboarding Screen
- [ ] Create `src/screens/OnboardingScreen.tsx`
  - 3-screen carousel:
    1. Welcome + app concept
    2. Explain 5 time horizons
    3. Demo drag-to-rank and completion
  - "Get Started" CTA on final screen
  - Skip option
  - Show only on first launch (use AsyncStorage flag)

---

## Phase 6: Critical Flows

### 6.1 Rollover Flow (Midnight Day Transition)
- [ ] Create `src/services/rolloverService.ts`
  - Detect day boundary (use timezone-aware logic)
  - Get incomplete Day priorities
  - Show modal: "Carry forward or drop?"
  - Options per priority: Keep, Drop, Move to Week
  - Update priorities based on user selection
- [ ] Schedule background task to check for rollover
- [ ] Handle edge cases: app closed, no user action

### 6.2 Notification Deep Linking
- [ ] Configure custom URL scheme: `prioritypulse://`
  - Routes: `/horizon/day`, `/horizon/week`, etc.
- [ ] Create `src/navigation/linking.ts` with Expo Linking config
- [ ] Implement deep link handler in HomeScreen
- [ ] Test notification tap → correct horizon tab

### 6.3 Completion Undo Toast
- [ ] Implement 5-second undo window in PriorityCard
- [ ] Show toast with "Undo" button on completion
- [ ] If tapped: revert completion state
- [ ] If timeout: commit completion (slide card to bottom)
- [ ] Ensure only one undo toast visible at a time

### 6.4 Notification Scheduling
- [ ] Create `src/services/notificationService.ts`
  - Schedule recurring notifications per horizon cadence
  - Cancel/reschedule on settings change
  - Respect quiet hours (suppress notifications in range)
  - Include deep link in notification data
  - Handle permission denied state
- [ ] Test notification behavior on iOS and Android

---

## Phase 7: Theme & Polish

### 7.1 Theme System
- [ ] Create `src/theme/colors.ts` with light/dark palettes
- [ ] Create `src/theme/spacing.ts` with consistent spacing scale
- [ ] Create `src/theme/typography.ts` with text styles
- [ ] Implement theme context or use Zustand for theme state
- [ ] Apply theme to all components

### 7.2 Animations & Transitions
- [ ] Smooth tab transitions
- [ ] Priority card completion animation (slide + fade)
- [ ] Drag-and-drop visual feedback
- [ ] Modal enter/exit animations
- [ ] Loading states and skeletons

### 7.3 Accessibility
- [ ] Add accessibility labels to all interactive elements
- [ ] Test with screen readers (iOS VoiceOver, Android TalkBack)
- [ ] Ensure sufficient color contrast
- [ ] Support dynamic text sizing
- [ ] Keyboard navigation (web platform)

---

## Phase 8: Testing & Quality Assurance

### 8.1 Unit Tests
- [ ] Test all repository implementations
- [ ] Test Zustand store actions and state updates
- [ ] Test utility functions (date handling, validation)
- [ ] Aim for >80% code coverage on business logic

### 8.2 Component Tests
- [ ] Test PriorityCard interaction states
- [ ] Test HorizonTab drag-and-drop
- [ ] Test form inputs and validation
- [ ] Test navigation flows

### 8.3 Integration Tests
- [ ] Test complete user flows:
  - Add priority → drag to reorder → complete → undo
  - Configure settings → verify notifications scheduled
  - Complete Day priorities → trigger reflection
  - Midnight rollover → carry forward flow

### 8.4 Manual Testing
- [ ] Test on iOS device/simulator
- [ ] Test on Android device/emulator
- [ ] Test notification delivery and deep linking
- [ ] Test offline behavior (airplane mode)
- [ ] Test app backgrounding and foregrounding
- [ ] Test edge cases (max priorities, empty states, etc.)

---

## Phase 9: Data Export & Backup

### 9.1 Export Functionality
- [ ] Implement JSON export in SettingsScreen
  - Export all priorities (all horizons)
  - Export all reflections
  - Export settings
- [ ] Format: structured JSON with schema version
- [ ] Save to device storage with share sheet
- [ ] Include timestamp in filename

### 9.2 Import Functionality (Optional for MVP)
- [ ] Parse and validate import JSON
- [ ] Merge or replace existing data (user choice)
- [ ] Handle schema version mismatches
- [ ] Show import success/error feedback

---

## Phase 10: Pre-Launch Preparation

### 10.1 App Store Assets
- [ ] Design app icon (1024x1024 iOS, adaptive Android)
- [ ] Create splash screen
- [ ] Write app description and keywords
- [ ] Take screenshots for App Store/Play Store (5.5", 6.5" iOS; phone/tablet Android)
- [ ] Create promo video (optional)

### 10.2 App Configuration
- [ ] Configure `app.json`:
  - App name, slug, version
  - iOS bundle ID and build number
  - Android package name and version code
  - Permissions (notifications)
  - Splash screen and icon paths
- [ ] Set up privacy policy URL (required for notifications)
- [ ] Configure build profiles (development, preview, production)

### 10.3 Build & Deploy
- [ ] Test production build with EAS Build (`eas build --platform all`)
- [ ] Submit iOS build to TestFlight
- [ ] Submit Android build to Google Play Internal Testing
- [ ] Recruit beta testers
- [ ] Collect and address feedback
- [ ] Submit for App Store/Play Store review

---

## Phase 11: Post-Launch Monitoring

### 11.1 Analytics (Privacy-Focused)
- [ ] Add basic analytics (consider Expo Analytics or privacy-first alternative)
  - Track screen views
  - Track priority actions (add, complete, reorder)
  - Track reflection completion rate
  - NO personal data or priority text content
- [ ] Monitor crash reports
- [ ] Track app version adoption

### 11.2 User Feedback
- [ ] Set up feedback channel (email, in-app form, or GitHub issues)
- [ ] Monitor app store reviews
- [ ] Create public roadmap
- [ ] Prioritize bug fixes and feature requests

---

## Post-MVP Roadmap (Future Phases)

### Phase 12: Cloud Sync + Accounts
- Repository pattern enables clean migration
- Implement Supabase/Firebase authentication
- Sync SQLite data to cloud
- Offline-first with background sync
- Conflict resolution (last-write-wins for MVP)

### Phase 13: Weekly Review Ritual
- Guided reflection flow: Year → Quarter → Month → Week → Day
- Review completion trends
- Adjust priorities based on progress

### Phase 14: Completion Analytics
- Historical trends and charts
- Streak tracking
- Heatmap visualization
- Time-of-day completion patterns

### Phase 15: Focus Mode Widget
- **Requires ejecting to bare workflow or expo-dev-client**
- iOS WidgetKit integration (Swift)
- Android widget APIs (Kotlin/Java)
- Display #1 priority on home/lock screen
- Tap to open app

### Phase 16: AI Coach
- Suggest priority alignment across horizons
- Identify conflicts or misalignments
- Recommend priority adjustments
- Privacy-preserving (local LLM or opt-in cloud)

### Phase 17: Third-Party Integrations
- Google Calendar sync
- Apple Reminders integration
- Todoist import/export
- Notion database sync

---

## Development Best Practices

### Code Organization
```
src/
├── components/       # Reusable UI components
├── screens/          # Screen components
├── stores/           # Zustand state stores
├── repositories/     # Data access layer
│   ├── interfaces/   # Repository interfaces
│   └── sqlite/       # SQLite implementations
├── database/         # Schema and initialization
├── services/         # Business logic (notifications, rollover)
├── navigation/       # Navigation and deep linking
├── theme/            # Colors, typography, spacing
├── types/            # TypeScript type definitions
├── utils/            # Helper functions
└── __tests__/        # Test files
```

### Commit Strategy
- Commit after each completed task in this plan
- Use conventional commits (feat:, fix:, refactor:, test:, docs:)
- Keep commits focused and atomic

### Testing Philosophy
- Write tests alongside implementation (TDD encouraged)
- Prioritize testing business logic and data layer
- Use snapshot tests sparingly (prefer explicit assertions)
- Test user flows, not implementation details

### Performance Considerations
- Optimize FlatList rendering (use `keyExtractor`, `getItemLayout`)
- Debounce text input (priority text, reflection notes)
- Lazy load Completed tab data (pagination if needed)
- Profile React Native performance with Flipper

### Security & Privacy
- Never log or transmit priority text content
- Validate all user input
- Sanitize data before SQLite queries (use parameterized queries)
- Request minimum necessary permissions
- Include privacy policy for notification permission

---

## Estimated Complexity

**Simple Tasks:** Phase 1, 2.1, 2.2, 4.4, 7.1, 10.2
**Moderate Tasks:** Phase 2.3, 3.1-3.4, 4.1-4.3, 5.1-5.2, 6.2, 7.2, 9.1
**Complex Tasks:** Phase 6.1 (rollover), 6.3 (undo), 6.4 (notifications), 5.3 (reflection), 8.3 (integration tests)

---

## Success Criteria

MVP is complete when:
- [ ] All 5 horizons support add/edit/delete/reorder/complete priorities (max 10 each)
- [ ] Drag-to-rank reordering works smoothly on iOS and Android
- [ ] Completion tracking with 5-second undo functions correctly
- [ ] Recurring notifications fire at configured cadences and respect quiet hours
- [ ] Notification deep linking opens correct horizon tab
- [ ] Daily reflection prompt triggers at configured time
- [ ] Rollover flow handles incomplete Day priorities at midnight
- [ ] Settings persist across app restarts
- [ ] Theme toggle (light/dark) applies correctly
- [ ] Data export produces valid JSON
- [ ] App passes iOS and Android app store review
- [ ] No critical bugs or crashes in production

---

## Notes

- This plan follows the repository pattern strictly to enable future cloud sync
- All features respect MVP scope boundaries (no user accounts, cloud sync, or widgets)
- Notification and rollover flows are the highest-risk features (test thoroughly)
- Defer home screen widgets to post-MVP (requires native modules)
- Prioritize iOS and Android native app experience (web is secondary)
