/**
 * Core TypeScript type definitions for Priority Pulse
 * Following the data model defined in CLAUDE.md
 */

// ============================================================================
// Enums and Constants
// ============================================================================

/**
 * Time horizon types for priority organization
 */
export enum HorizonType {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  QUARTER = 'quarter',
  YEAR = 'year',
}

/**
 * Theme options
 */
export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

/**
 * Notification frequency options
 */
export enum NotificationFrequency {
  ONCE_DAILY = 'once_daily',
  TWICE_DAILY = 'twice_daily',
  THREE_TIMES_DAILY = 'three_times_daily',
  CUSTOM = 'custom',
}

// ============================================================================
// Priority Types
// ============================================================================

/**
 * Individual priority item
 */
export interface Priority {
  id: string;
  horizonType: HorizonType;
  rank: number; // Position in list (1-based)
  text: string; // Priority description
  note?: string; // Optional expandable free-text note
  completed: boolean; // Completion state
  completedAt: Date | null; // Timestamp when marked complete
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Input for creating a new priority
 */
export interface CreatePriorityInput {
  horizonType: HorizonType;
  text: string;
  note?: string;
  rank?: number; // If not provided, will be added to end
}

/**
 * Input for updating an existing priority
 */
export interface UpdatePriorityInput {
  text?: string;
  note?: string;
  rank?: number;
  completed?: boolean;
}

// ============================================================================
// Horizon Types
// ============================================================================

/**
 * Reminder cadence configuration for a horizon
 */
export interface ReminderCadence {
  enabled: boolean;
  frequency: NotificationFrequency;
  customTimes?: string[]; // HH:MM format for custom frequencies
  lastSentAt: Date | null;
}

/**
 * Horizon containing priorities and configuration
 */
export interface Horizon {
  type: HorizonType;
  reminderCadence: ReminderCadence;
  priorities: Priority[];
}

// ============================================================================
// Reflection Types
// ============================================================================

/**
 * Snapshot of a priority at reflection time
 */
export interface PrioritySnapshot {
  id: string;
  text: string;
  note?: string;
  completed: boolean;
  completedAt: Date | null;
}

/**
 * Daily reflection record
 */
export interface Reflection {
  id: string;
  date: Date; // Date of reflection (YYYY-MM-DD)
  completionRate: number; // Percentage of day priorities completed (0-100)
  reflectionText?: string; // Optional free-text user note
  prioritiesSnapshot: PrioritySnapshot[]; // Copy of day's priorities
  createdAt: Date;
}

/**
 * Input for creating a reflection
 */
export interface CreateReflectionInput {
  date: Date;
  reflectionText?: string;
  prioritiesSnapshot: PrioritySnapshot[];
}

// ============================================================================
// Settings Types
// ============================================================================

/**
 * Quiet hours configuration (when notifications are suppressed)
 */
export interface QuietHours {
  enabled: boolean;
  startTime: string; // HH:MM format (24-hour)
  endTime: string; // HH:MM format (24-hour)
}

/**
 * User settings and preferences
 */
export interface UserSettings {
  theme: Theme;
  quietHours: QuietHours;
  reflectionTime: string; // HH:MM format (default: "20:00" for 8 PM)
  hasCompletedOnboarding: boolean;
}

/**
 * Input for updating user settings
 */
export interface UpdateSettingsInput {
  theme?: Theme;
  quietHours?: QuietHours;
  reflectionTime?: string;
  hasCompletedOnboarding?: boolean;
}

// ============================================================================
// Notification Types
// ============================================================================

/**
 * Scheduled notification record
 */
export interface ScheduledNotification {
  id: string;
  horizonType: HorizonType;
  scheduledTime: Date;
  title: string;
  body: string;
  data?: Record<string, unknown>;
}

/**
 * Notification permission status
 */
export enum NotificationPermissionStatus {
  GRANTED = 'granted',
  DENIED = 'denied',
  UNDETERMINED = 'undetermined',
}

// ============================================================================
// Navigation Types
// ============================================================================

/**
 * Deep link routes for notification navigation
 */
export type DeepLinkRoute =
  | { type: 'horizon'; horizonType: HorizonType }
  | { type: 'reflection' }
  | { type: 'settings' };

// ============================================================================
// Repository Types
// ============================================================================

/**
 * Result wrapper for repository operations
 */
export interface Result<T, E = Error> {
  success: boolean;
  data?: T;
  error?: E;
}

/**
 * Query options for filtering and pagination
 */
export interface QueryOptions {
  limit?: number;
  offset?: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Completion statistics for a horizon
 */
export interface CompletionStats {
  total: number;
  completed: number;
  completionRate: number; // Percentage (0-100)
}

/**
 * Undo action state
 */
export interface UndoState {
  active: boolean;
  priorityId: string;
  previousState: boolean; // Previous completion state
  timeoutId?: NodeJS.Timeout;
}
