/**
 * Global State Management Store
 *
 * This module implements the application's state management using Zustand.
 * It provides a centralized store for user data, progress tracking,
 * and application state with persistence support.
 *
 * @module store/useStore
 * @description Zustand store for global application state
 */

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  User,
  UserStats,
  UserPreferences,
  ModuleProgress,
  QuizAttempt,
  ChatMessage,
  LearningRecommendation,
  DailyProgress,
  KnowledgeState,
  DifficultyLevel,
} from '../types';
import { generateUUID, getCurrentDateString, calculateStreak, getLevelFromXP } from '../utils/helpers';

// ============================================================================
// STORAGE KEYS
// ============================================================================

/**
 * AsyncStorage keys for persisting different data types.
 */
const STORAGE_KEYS = {
  USER: '@animal_genetics_user',
  PROGRESS: '@animal_genetics_progress',
  QUIZ_ATTEMPTS: '@animal_genetics_quiz_attempts',
  CHAT_HISTORY: '@animal_genetics_chat_history',
  KNOWLEDGE_STATE: '@animal_genetics_knowledge_state',
  DAILY_PROGRESS: '@animal_genetics_daily_progress',
} as const;

// ============================================================================
// DEFAULT VALUES
// ============================================================================

/**
 * Default user preferences for new users.
 */
const DEFAULT_PREFERENCES: UserPreferences = {
  dailyReminders: true,
  preferredStudyTime: '09:00',
  dailyGoalMinutes: 30,
  soundEnabled: true,
  hapticEnabled: true,
  darkMode: false,
  fontScale: 1.0,
  topicsOfInterest: [],
};

/**
 * Default statistics for new users.
 */
const DEFAULT_STATS: UserStats = {
  totalXP: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
  lessonsCompleted: 0,
  quizzesCompleted: 0,
  averageQuizScore: 0,
  totalStudyTime: 0,
  achievements: [],
  weeklyProgress: [],
};

// ============================================================================
// STATE INTERFACE
// ============================================================================

/**
 * Complete application state interface.
 * Defines all state values and actions available in the store.
 */
interface AppState {
  // User State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Progress State
  moduleProgress: Record<string, ModuleProgress>;
  quizAttempts: QuizAttempt[];
  dailyProgress: DailyProgress[];
  knowledgeState: Record<string, KnowledgeState>;

  // Chat State
  chatMessages: ChatMessage[];
  isChatLoading: boolean;

  // Recommendations State
  recommendations: LearningRecommendation[];

  // UI State
  isDarkMode: boolean;
  currentSessionStartTime: Date | null;

  // User Actions
  initializeUser: (userData: Partial<User>) => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>;
  logout: () => Promise<void>;

  // Progress Actions
  updateModuleProgress: (moduleId: string, progress: Partial<ModuleProgress>) => Promise<void>;
  completeLesson: (lessonId: string, moduleId: string, xpReward: number) => Promise<void>;
  submitQuizAttempt: (attempt: QuizAttempt) => Promise<void>;
  updateKnowledgeState: (conceptId: string, isCorrect: boolean) => Promise<void>;

  // XP Actions
  addXP: (amount: number) => Promise<void>;
  checkAchievements: () => Promise<string[]>;

  // Chat Actions
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChatHistory: () => Promise<void>;
  setChatLoading: (isLoading: boolean) => void;

  // Study Session Actions
  startStudySession: () => void;
  endStudySession: () => Promise<void>;
  recordStudyTime: (minutes: number) => Promise<void>;

  // Recommendation Actions
  updateRecommendations: (recommendations: LearningRecommendation[]) => void;

  // UI Actions
  setDarkMode: (isDark: boolean) => Promise<void>;

  // Persistence Actions
  loadPersistedData: () => Promise<void>;
  persistData: () => Promise<void>;
}

// ============================================================================
// STORE IMPLEMENTATION
// ============================================================================

/**
 * Main application store using Zustand.
 * Provides centralized state management with persistence.
 */
export const useStore = create<AppState>((set, get) => ({
  // ============================================================================
  // INITIAL STATE
  // ============================================================================

  user: null,
  isAuthenticated: false,
  isLoading: true,
  moduleProgress: {},
  quizAttempts: [],
  dailyProgress: [],
  knowledgeState: {},
  chatMessages: [],
  isChatLoading: false,
  recommendations: [],
  isDarkMode: false,
  currentSessionStartTime: null,

  // ============================================================================
  // USER ACTIONS
  // ============================================================================

  /**
   * Initializes a new user with provided data and defaults.
   * Creates a unique user ID and sets up initial stats.
   *
   * @param userData - Partial user data to initialize with
   */
  initializeUser: async (userData: Partial<User>) => {
    const now = new Date();
    const user: User = {
      id: generateUUID(),
      email: userData.email || '',
      displayName: userData.displayName || 'Student',
      avatarUrl: userData.avatarUrl,
      institution: userData.institution,
      academicYear: userData.academicYear,
      preferredDifficulty: userData.preferredDifficulty || 'beginner',
      createdAt: now,
      lastActiveAt: now,
      preferences: { ...DEFAULT_PREFERENCES, ...userData.preferences },
      stats: { ...DEFAULT_STATS, ...userData.stats },
    };

    set({
      user,
      isAuthenticated: true,
      isLoading: false,
      isDarkMode: user.preferences.darkMode,
    });

    await get().persistData();
  },

  /**
   * Updates user profile information.
   *
   * @param updates - Partial user data to update
   */
  updateUser: async (updates: Partial<User>) => {
    const { user } = get();
    if (!user) return;

    const updatedUser = {
      ...user,
      ...updates,
      lastActiveAt: new Date(),
    };

    set({ user: updatedUser });
    await get().persistData();
  },

  /**
   * Updates user preferences.
   *
   * @param preferences - Partial preferences to update
   */
  updatePreferences: async (preferences: Partial<UserPreferences>) => {
    const { user } = get();
    if (!user) return;

    const updatedUser = {
      ...user,
      preferences: { ...user.preferences, ...preferences },
      lastActiveAt: new Date(),
    };

    set({
      user: updatedUser,
      isDarkMode: updatedUser.preferences.darkMode,
    });
    await get().persistData();
  },

  /**
   * Logs out the current user and clears all data.
   */
  logout: async () => {
    set({
      user: null,
      isAuthenticated: false,
      moduleProgress: {},
      quizAttempts: [],
      dailyProgress: [],
      knowledgeState: {},
      chatMessages: [],
      recommendations: [],
      currentSessionStartTime: null,
    });

    // Clear all persisted data
    await Promise.all(
      Object.values(STORAGE_KEYS).map(key => AsyncStorage.removeItem(key))
    );
  },

  // ============================================================================
  // PROGRESS ACTIONS
  // ============================================================================

  /**
   * Updates progress for a specific module.
   *
   * @param moduleId - The module to update
   * @param progress - Progress data to update
   */
  updateModuleProgress: async (moduleId: string, progress: Partial<ModuleProgress>) => {
    const { moduleProgress } = get();

    const existingProgress = moduleProgress[moduleId] || {
      moduleId,
      status: 'available',
      completionPercentage: 0,
      completedLessons: [],
      quizScore: null,
      timeSpentMinutes: 0,
      quizAttempts: 0,
    };

    const updatedProgress = {
      ...existingProgress,
      ...progress,
    };

    set({
      moduleProgress: {
        ...moduleProgress,
        [moduleId]: updatedProgress,
      },
    });

    await get().persistData();
  },

  /**
   * Records completion of a lesson.
   * Updates module progress and awards XP.
   *
   * @param lessonId - The completed lesson ID
   * @param moduleId - The parent module ID
   * @param xpReward - XP to award for completion
   */
  completeLesson: async (lessonId: string, moduleId: string, xpReward: number) => {
    const { moduleProgress } = get();
    const progress = moduleProgress[moduleId];

    // Don't award XP if lesson already completed
    if (progress?.completedLessons?.includes(lessonId)) {
      return;
    }

    const completedLessons = [...(progress?.completedLessons || []), lessonId];

    await get().updateModuleProgress(moduleId, {
      status: 'in_progress',
      completedLessons,
      startedAt: progress?.startedAt || new Date(),
    });

    await get().addXP(xpReward);
    await get().recordStudyTime(5); // Estimate 5 minutes per lesson
  },

  /**
   * Submits a quiz attempt and updates statistics.
   *
   * @param attempt - The quiz attempt to record
   */
  submitQuizAttempt: async (attempt: QuizAttempt) => {
    const { quizAttempts, user } = get();

    // Add attempt to history
    const updatedAttempts = [...quizAttempts, attempt];

    set({ quizAttempts: updatedAttempts });

    // Update user stats
    if (user) {
      const allQuizScores = updatedAttempts.map(a => a.score);
      const averageScore = allQuizScores.reduce((a, b) => a + b, 0) / allQuizScores.length;

      await get().updateUser({
        stats: {
          ...user.stats,
          quizzesCompleted: user.stats.quizzesCompleted + 1,
          averageQuizScore: Math.round(averageScore),
        },
      });
    }

    // Award XP if passed
    if (attempt.passed) {
      await get().addXP(attempt.xpEarned);
    }

    await get().persistData();
  },

  /**
   * Updates knowledge state for a concept based on recall success.
   * Uses a simple spaced repetition algorithm.
   *
   * @param conceptId - The concept ID
   * @param isCorrect - Whether the recall was successful
   */
  updateKnowledgeState: async (conceptId: string, isCorrect: boolean) => {
    const { knowledgeState } = get();
    const existing = knowledgeState[conceptId];
    const now = new Date();

    // Calculate new mastery level
    let newMastery: number;
    let newConfidence: number;

    if (existing) {
      if (isCorrect) {
        newMastery = Math.min(1, existing.mastery + 0.1);
        newConfidence = Math.min(1, existing.confidence + 0.05);
      } else {
        newMastery = Math.max(0, existing.mastery - 0.2);
        newConfidence = Math.max(0.1, existing.confidence - 0.1);
      }
    } else {
      newMastery = isCorrect ? 0.3 : 0.1;
      newConfidence = 0.2;
    }

    // Calculate next review date based on mastery
    const daysUntilReview = Math.ceil(newMastery * 7) + 1;
    const nextReviewDate = new Date(now);
    nextReviewDate.setDate(nextReviewDate.getDate() + daysUntilReview);

    const updatedState: KnowledgeState = {
      conceptId,
      mastery: newMastery,
      confidence: newConfidence,
      lastPracticed: now,
      nextReviewDate,
      successCount: (existing?.successCount || 0) + (isCorrect ? 1 : 0),
      failureCount: (existing?.failureCount || 0) + (isCorrect ? 0 : 1),
    };

    set({
      knowledgeState: {
        ...knowledgeState,
        [conceptId]: updatedState,
      },
    });

    await get().persistData();
  },

  // ============================================================================
  // XP ACTIONS
  // ============================================================================

  /**
   * Adds XP to the user's total and updates level.
   *
   * @param amount - Amount of XP to add
   */
  addXP: async (amount: number) => {
    const { user, dailyProgress } = get();
    if (!user || amount <= 0) return;

    const newTotalXP = user.stats.totalXP + amount;
    const newLevel = getLevelFromXP(newTotalXP);

    // Update daily progress
    const today = getCurrentDateString();
    const todayProgress = dailyProgress.find(p => p.date === today);
    const updatedDailyProgress = todayProgress
      ? dailyProgress.map(p =>
          p.date === today
            ? { ...p, xpEarned: p.xpEarned + amount }
            : p
        )
      : [
          ...dailyProgress,
          {
            date: today,
            minutesStudied: 0,
            lessonsCompleted: 0,
            xpEarned: amount,
          },
        ];

    await get().updateUser({
      stats: {
        ...user.stats,
        totalXP: newTotalXP,
        level: newLevel,
      },
    });

    set({ dailyProgress: updatedDailyProgress });
    await get().persistData();
  },

  /**
   * Checks and awards any newly earned achievements.
   *
   * @returns Array of newly earned achievement IDs
   */
  checkAchievements: async (): Promise<string[]> => {
    const { user } = get();
    if (!user) return [];

    // This would be implemented with the full achievement checking logic
    // For now, return empty array - achievement service handles this
    return [];
  },

  // ============================================================================
  // CHAT ACTIONS
  // ============================================================================

  /**
   * Adds a new message to the chat history.
   *
   * @param message - Message to add (without id and timestamp)
   */
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const { chatMessages } = get();

    const newMessage: ChatMessage = {
      ...message,
      id: generateUUID(),
      timestamp: new Date(),
    };

    set({
      chatMessages: [...chatMessages, newMessage],
    });
  },

  /**
   * Clears all chat history.
   */
  clearChatHistory: async () => {
    set({ chatMessages: [] });
    await AsyncStorage.removeItem(STORAGE_KEYS.CHAT_HISTORY);
  },

  /**
   * Sets the chat loading state.
   *
   * @param isLoading - Whether chat is currently loading
   */
  setChatLoading: (isLoading: boolean) => {
    set({ isChatLoading: isLoading });
  },

  // ============================================================================
  // STUDY SESSION ACTIONS
  // ============================================================================

  /**
   * Starts a new study session by recording the start time.
   */
  startStudySession: () => {
    set({ currentSessionStartTime: new Date() });
  },

  /**
   * Ends the current study session and records time spent.
   */
  endStudySession: async () => {
    const { currentSessionStartTime } = get();
    if (!currentSessionStartTime) return;

    const sessionDuration = Math.round(
      (Date.now() - currentSessionStartTime.getTime()) / 60000
    );

    if (sessionDuration > 0) {
      await get().recordStudyTime(sessionDuration);
    }

    set({ currentSessionStartTime: null });
  },

  /**
   * Records study time and updates streaks.
   *
   * @param minutes - Minutes studied
   */
  recordStudyTime: async (minutes: number) => {
    const { user, dailyProgress } = get();
    if (!user || minutes <= 0) return;

    const today = getCurrentDateString();

    // Update or create today's progress
    const todayProgress = dailyProgress.find(p => p.date === today);
    const updatedDailyProgress = todayProgress
      ? dailyProgress.map(p =>
          p.date === today
            ? { ...p, minutesStudied: p.minutesStudied + minutes }
            : p
        )
      : [
          ...dailyProgress,
          {
            date: today,
            minutesStudied: minutes,
            lessonsCompleted: 0,
            xpEarned: 0,
          },
        ];

    // Keep only last 90 days of progress
    const recentProgress = updatedDailyProgress
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 90);

    // Calculate current streak
    const currentStreak = calculateStreak(recentProgress);
    const longestStreak = Math.max(currentStreak, user.stats.longestStreak);

    set({ dailyProgress: recentProgress });

    await get().updateUser({
      stats: {
        ...user.stats,
        totalStudyTime: user.stats.totalStudyTime + minutes,
        currentStreak,
        longestStreak,
        weeklyProgress: recentProgress.slice(0, 7),
      },
    });

    await get().persistData();
  },

  // ============================================================================
  // RECOMMENDATION ACTIONS
  // ============================================================================

  /**
   * Updates the learning recommendations list.
   *
   * @param recommendations - New recommendations to set
   */
  updateRecommendations: (recommendations: LearningRecommendation[]) => {
    set({ recommendations });
  },

  // ============================================================================
  // UI ACTIONS
  // ============================================================================

  /**
   * Sets the dark mode preference.
   *
   * @param isDark - Whether to enable dark mode
   */
  setDarkMode: async (isDark: boolean) => {
    set({ isDarkMode: isDark });
    await get().updatePreferences({ darkMode: isDark });
  },

  // ============================================================================
  // PERSISTENCE ACTIONS
  // ============================================================================

  /**
   * Loads all persisted data from AsyncStorage.
   * Called on app startup to restore user session.
   */
  loadPersistedData: async () => {
    try {
      set({ isLoading: true });

      const [
        userData,
        progressData,
        quizData,
        chatData,
        knowledgeData,
        dailyData,
      ] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.USER),
        AsyncStorage.getItem(STORAGE_KEYS.PROGRESS),
        AsyncStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS),
        AsyncStorage.getItem(STORAGE_KEYS.CHAT_HISTORY),
        AsyncStorage.getItem(STORAGE_KEYS.KNOWLEDGE_STATE),
        AsyncStorage.getItem(STORAGE_KEYS.DAILY_PROGRESS),
      ]);

      if (userData) {
        const user = JSON.parse(userData);
        // Convert date strings back to Date objects
        user.createdAt = new Date(user.createdAt);
        user.lastActiveAt = new Date(user.lastActiveAt);

        set({
          user,
          isAuthenticated: true,
          isDarkMode: user.preferences?.darkMode || false,
        });
      }

      if (progressData) {
        set({ moduleProgress: JSON.parse(progressData) });
      }

      if (quizData) {
        const attempts = JSON.parse(quizData);
        // Convert date strings back to Date objects
        attempts.forEach((attempt: QuizAttempt) => {
          attempt.startedAt = new Date(attempt.startedAt);
          attempt.submittedAt = new Date(attempt.submittedAt);
        });
        set({ quizAttempts: attempts });
      }

      if (chatData) {
        const messages = JSON.parse(chatData);
        // Convert date strings back to Date objects
        messages.forEach((msg: ChatMessage) => {
          msg.timestamp = new Date(msg.timestamp);
        });
        set({ chatMessages: messages });
      }

      if (knowledgeData) {
        const state = JSON.parse(knowledgeData);
        // Convert date strings back to Date objects
        Object.values(state).forEach((s: any) => {
          s.lastPracticed = new Date(s.lastPracticed);
          s.nextReviewDate = new Date(s.nextReviewDate);
        });
        set({ knowledgeState: state });
      }

      if (dailyData) {
        set({ dailyProgress: JSON.parse(dailyData) });
      }
    } catch (error) {
      console.error('Error loading persisted data:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Persists all current state to AsyncStorage.
   * Called after state changes to ensure data durability.
   */
  persistData: async () => {
    try {
      const {
        user,
        moduleProgress,
        quizAttempts,
        chatMessages,
        knowledgeState,
        dailyProgress,
      } = get();

      await Promise.all([
        user && AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user)),
        AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(moduleProgress)),
        AsyncStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, JSON.stringify(quizAttempts)),
        AsyncStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(chatMessages)),
        AsyncStorage.setItem(STORAGE_KEYS.KNOWLEDGE_STATE, JSON.stringify(knowledgeState)),
        AsyncStorage.setItem(STORAGE_KEYS.DAILY_PROGRESS, JSON.stringify(dailyProgress)),
      ].filter(Boolean));
    } catch (error) {
      console.error('Error persisting data:', error);
    }
  },
}));

// ============================================================================
// SELECTOR HOOKS
// ============================================================================

/**
 * Selector hook for getting user data.
 */
export const useUser = () => useStore(state => state.user);

/**
 * Selector hook for getting authentication status.
 */
export const useIsAuthenticated = () => useStore(state => state.isAuthenticated);

/**
 * Selector hook for getting module progress.
 */
export const useModuleProgress = (moduleId: string) =>
  useStore(state => state.moduleProgress[moduleId]);

/**
 * Selector hook for getting user stats.
 */
export const useUserStats = () => useStore(state => state.user?.stats);

/**
 * Selector hook for getting dark mode state.
 */
export const useIsDarkMode = () => useStore(state => state.isDarkMode);

/**
 * Selector hook for getting chat messages.
 */
export const useChatMessages = () => useStore(state => state.chatMessages);

/**
 * Selector hook for getting recommendations.
 */
export const useRecommendations = () => useStore(state => state.recommendations);
