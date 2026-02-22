# Priority Pulse

A React Native mobile app for managing priorities across five time horizons (Day, Week, Month, Quarter, Year).

## Project Status

**Phase 1: Project Setup & Foundation** ✅ COMPLETED

- [x] Expo managed workflow initialized with TypeScript
- [x] Project structure created (src, components, screens, stores, repositories, types)
- [x] Core dependencies installed (zustand, expo-sqlite, expo-notifications, react-native-draggable-flatlist)
- [x] ESLint and Prettier configured
- [x] Testing framework set up (Jest + React Native Testing Library)
- [x] TypeScript types defined

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Installation

```bash
npm install
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on specific platforms
npm run ios
npm run android
npm run web
```

### Development

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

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

## Architecture

### Repository Pattern
All data access is abstracted behind repository interfaces, enabling future cloud sync migration:
- `PriorityRepository` - CRUD operations for priorities
- `ReflectionRepository` - Daily reflection data
- `SettingsRepository` - User preferences

### State Management
Using Zustand for lightweight state management:
- `usePriorityStore` - Manages priorities for all horizons
- `useReflectionStore` - Handles reflections and completion history
- `useSettingsStore` - User preferences and settings
- `useNotificationStore` - Notification scheduling

## Tech Stack

- **Framework:** React Native (Expo managed workflow)
- **Language:** TypeScript
- **State Management:** Zustand
- **Local Storage:** expo-sqlite
- **Notifications:** expo-notifications
- **Drag & Drop:** react-native-draggable-flatlist
- **Testing:** Jest + React Native Testing Library
- **Linting:** ESLint + Prettier

## Next Steps

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for the full implementation roadmap.

**Next Phase:** Phase 2 - Data Layer (Repository Pattern)

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Development guidelines and architecture
- [PROJECT_PLAN.md](./PROJECT_PLAN.md) - Detailed implementation plan

## License

Private project - All rights reserved
