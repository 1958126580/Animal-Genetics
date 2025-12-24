/**
 * Jest Test Setup Configuration
 *
 * This file configures the testing environment for the Animal Genetics app.
 * Sets up mocks, global configurations, and testing utilities.
 *
 * @module __tests__/setup
 * @description Jest configuration and mock setup
 */

import '@testing-library/jest-native/extend-expect';

// ============================================================================
// MOCK: React Native Modules
// ============================================================================

/**
 * Mock AsyncStorage for testing persistence.
 */
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
  getAllKeys: jest.fn(() => Promise.resolve([])),
  multiGet: jest.fn(() => Promise.resolve([])),
  multiSet: jest.fn(() => Promise.resolve()),
}));

/**
 * Mock React Native Reanimated for animations.
 */
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

/**
 * Mock React Native Gesture Handler.
 */
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
  PanGestureHandler: 'PanGestureHandler',
  TapGestureHandler: 'TapGestureHandler',
  State: {},
  Directions: {},
}));

/**
 * Mock React Native Safe Area Context.
 */
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

/**
 * Mock React Native Vector Icons.
 */
jest.mock('react-native-vector-icons/FontAwesome5', () => 'Icon');

/**
 * Mock React Navigation.
 */
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: { children: React.ReactNode }) => children,
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
  }),
}));

jest.mock('@react-navigation/native-stack', () => ({
  createNativeStackNavigator: () => ({
    Navigator: ({ children }: { children: React.ReactNode }) => children,
    Screen: () => null,
  }),
}));

jest.mock('@react-navigation/bottom-tabs', () => ({
  createBottomTabNavigator: () => ({
    Navigator: ({ children }: { children: React.ReactNode }) => children,
    Screen: () => null,
  }),
}));

// ============================================================================
// GLOBAL MOCKS
// ============================================================================

/**
 * Mock console methods to reduce test noise.
 */
const originalConsoleError = console.error;
console.error = (...args: any[]) => {
  // Suppress specific React Native warnings in tests
  if (
    args[0]?.includes?.('Warning:') ||
    args[0]?.includes?.('VirtualizedLists')
  ) {
    return;
  }
  originalConsoleError(...args);
};

/**
 * Mock Date for consistent testing.
 */
const mockDate = new Date('2024-12-24T10:00:00.000Z');
jest.spyOn(global, 'Date').mockImplementation(() => mockDate as any);
(global.Date as any).now = () => mockDate.getTime();

// ============================================================================
// TEST UTILITIES
// ============================================================================

/**
 * Creates a mock user for testing.
 */
export const createMockUser = () => ({
  id: 'test-user-id',
  email: 'test@example.com',
  displayName: 'Test User',
  institution: 'Test University',
  academicYear: 2,
  preferredDifficulty: 'intermediate' as const,
  createdAt: new Date('2024-01-01'),
  lastActiveAt: new Date(),
  preferences: {
    dailyReminders: true,
    preferredStudyTime: '09:00',
    dailyGoalMinutes: 30,
    soundEnabled: true,
    hapticEnabled: true,
    darkMode: false,
    fontScale: 1.0,
    topicsOfInterest: ['topic-mendelian'],
  },
  stats: {
    totalXP: 1500,
    level: 4,
    currentStreak: 5,
    longestStreak: 10,
    lessonsCompleted: 15,
    quizzesCompleted: 5,
    averageQuizScore: 85,
    totalStudyTime: 300,
    achievements: ['ach-first-lesson', 'ach-ten-lessons'],
    weeklyProgress: [
      { date: '2024-12-24', minutesStudied: 25, lessonsCompleted: 2, xpEarned: 100 },
      { date: '2024-12-23', minutesStudied: 30, lessonsCompleted: 3, xpEarned: 150 },
    ],
  },
});

/**
 * Creates mock module progress for testing.
 */
export const createMockModuleProgress = () => ({
  'mod-mendel-basics': {
    moduleId: 'mod-mendel-basics',
    status: 'completed' as const,
    completionPercentage: 100,
    completedLessons: ['les-mendel-history', 'les-segregation', 'les-independent', 'les-monohybrid'],
    quizScore: 90,
    timeSpentMinutes: 45,
    quizAttempts: 1,
    startedAt: new Date('2024-12-20'),
    completedAt: new Date('2024-12-21'),
  },
  'mod-mendel-advanced': {
    moduleId: 'mod-mendel-advanced',
    status: 'in_progress' as const,
    completionPercentage: 50,
    completedLessons: ['les-incomplete-dom', 'les-codominance'],
    quizScore: null,
    timeSpentMinutes: 30,
    quizAttempts: 0,
    startedAt: new Date('2024-12-22'),
  },
});

/**
 * Waits for async operations to complete in tests.
 */
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));

/**
 * Flushes all pending promises.
 */
export const flushPromises = () => new Promise(setImmediate);

// ============================================================================
// GLOBAL TEST HOOKS
// ============================================================================

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  jest.restoreAllMocks();
});
