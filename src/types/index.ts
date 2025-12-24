/**
 * Animal Genetics Learning App - Type Definitions
 *
 * This module contains all TypeScript type definitions and interfaces
 * used throughout the application. These types ensure type safety and
 * provide excellent IDE support for development.
 *
 * @module types
 * @description Central type definitions for the Animal Genetics Learning App
 */

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

/**
 * Represents the difficulty level for learning content and quizzes.
 * Used to personalize the learning experience based on student progress.
 */
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

/**
 * Represents the current status of a learning module.
 * Tracks student progress through the curriculum.
 */
export type ModuleStatus = 'locked' | 'available' | 'in_progress' | 'completed';

/**
 * Represents the type of learning content available.
 * Different content types require different rendering approaches.
 */
export type ContentType = 'lesson' | 'video' | 'interactive' | 'quiz' | 'article' | 'simulation';

/**
 * User profile information stored locally and synced with backend.
 * Contains all data needed for personalized learning experience.
 */
export interface User {
  /** Unique identifier for the user */
  id: string;
  /** User's email address */
  email: string;
  /** User's display name */
  displayName: string;
  /** URL to user's avatar image */
  avatarUrl?: string;
  /** University or institution name */
  institution?: string;
  /** Current academic year (1-4 for undergraduate) */
  academicYear?: number;
  /** User's current difficulty level preference */
  preferredDifficulty: DifficultyLevel;
  /** Timestamp of account creation */
  createdAt: Date;
  /** Timestamp of last activity */
  lastActiveAt: Date;
  /** User's learning preferences */
  preferences: UserPreferences;
  /** User's gamification statistics */
  stats: UserStats;
}

/**
 * User preferences for customizing the learning experience.
 * These settings affect content delivery and notifications.
 */
export interface UserPreferences {
  /** Enable daily study reminders */
  dailyReminders: boolean;
  /** Preferred study time in HH:MM format */
  preferredStudyTime: string;
  /** Daily study goal in minutes */
  dailyGoalMinutes: number;
  /** Enable sound effects for gamification */
  soundEnabled: boolean;
  /** Enable haptic feedback on interactions */
  hapticEnabled: boolean;
  /** Dark mode preference */
  darkMode: boolean;
  /** Font size preference (0.8 - 1.4) */
  fontScale: number;
  /** Topics of special interest for recommendations */
  topicsOfInterest: string[];
}

/**
 * User statistics for gamification and progress tracking.
 * These stats power the achievement system and leaderboards.
 */
export interface UserStats {
  /** Total experience points earned */
  totalXP: number;
  /** Current user level (calculated from XP) */
  level: number;
  /** Current daily streak count */
  currentStreak: number;
  /** Longest streak ever achieved */
  longestStreak: number;
  /** Total lessons completed */
  lessonsCompleted: number;
  /** Total quizzes completed */
  quizzesCompleted: number;
  /** Average quiz score (0-100) */
  averageQuizScore: number;
  /** Total study time in minutes */
  totalStudyTime: number;
  /** Array of earned achievement IDs */
  achievements: string[];
  /** Weekly study data for the last 7 days */
  weeklyProgress: DailyProgress[];
}

/**
 * Daily progress data for tracking study habits.
 * Used for progress visualization and streak calculation.
 */
export interface DailyProgress {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Minutes studied on this day */
  minutesStudied: number;
  /** Lessons completed on this day */
  lessonsCompleted: number;
  /** XP earned on this day */
  xpEarned: number;
}

// ============================================================================
// CURRICULUM & CONTENT TYPES
// ============================================================================

/**
 * Represents a major topic area in the Animal Genetics curriculum.
 * Topics contain multiple learning modules organized hierarchically.
 */
export interface Topic {
  /** Unique identifier for the topic */
  id: string;
  /** Display title of the topic */
  title: string;
  /** Brief description of what this topic covers */
  description: string;
  /** Icon name from the icon library */
  icon: string;
  /** Hex color code for visual distinction */
  color: string;
  /** Array of module IDs belonging to this topic */
  moduleIds: string[];
  /** Estimated total hours to complete this topic */
  estimatedHours: number;
  /** Prerequisite topic IDs that should be completed first */
  prerequisites: string[];
  /** Order in the curriculum (lower = earlier) */
  order: number;
}

/**
 * Represents a learning module within a topic.
 * Modules contain the actual learning content and assessments.
 */
export interface LearningModule {
  /** Unique identifier for the module */
  id: string;
  /** ID of the parent topic */
  topicId: string;
  /** Display title of the module */
  title: string;
  /** Detailed description of module content */
  description: string;
  /** Difficulty level of this module */
  difficulty: DifficultyLevel;
  /** Estimated completion time in minutes */
  estimatedMinutes: number;
  /** XP awarded for completing this module */
  xpReward: number;
  /** Array of lesson IDs in this module */
  lessonIds: string[];
  /** Optional quiz ID for module assessment */
  quizId?: string;
  /** Prerequisite module IDs */
  prerequisites: string[];
  /** Keywords for search and AI recommendations */
  keywords: string[];
  /** Order within the parent topic */
  order: number;
}

/**
 * Represents an individual lesson within a module.
 * Lessons are the atomic unit of learning content.
 */
export interface Lesson {
  /** Unique identifier for the lesson */
  id: string;
  /** ID of the parent module */
  moduleId: string;
  /** Display title of the lesson */
  title: string;
  /** Type of content in this lesson */
  contentType: ContentType;
  /** Markdown content for text-based lessons */
  content: string;
  /** Optional video URL for video lessons */
  videoUrl?: string;
  /** Optional interactive component identifier */
  interactiveId?: string;
  /** Estimated reading/viewing time in minutes */
  estimatedMinutes: number;
  /** XP awarded for completing this lesson */
  xpReward: number;
  /** Key learning objectives for this lesson */
  learningObjectives: string[];
  /** Summary points for quick review */
  keyConcepts: string[];
  /** Order within the parent module */
  order: number;
}

/**
 * User's progress on a specific module.
 * Tracks completion status and performance metrics.
 */
export interface ModuleProgress {
  /** ID of the module this progress belongs to */
  moduleId: string;
  /** Current status of the module */
  status: ModuleStatus;
  /** Percentage of module completed (0-100) */
  completionPercentage: number;
  /** Array of completed lesson IDs */
  completedLessons: string[];
  /** Best quiz score achieved (0-100), null if not attempted */
  quizScore: number | null;
  /** Total time spent on this module in minutes */
  timeSpentMinutes: number;
  /** Timestamp when module was started */
  startedAt?: Date;
  /** Timestamp when module was completed */
  completedAt?: Date;
  /** Number of quiz attempts */
  quizAttempts: number;
}

// ============================================================================
// QUIZ & ASSESSMENT TYPES
// ============================================================================

/**
 * Represents the type of quiz question.
 * Different question types require different answer handling.
 */
export type QuestionType =
  | 'multiple_choice'
  | 'multiple_select'
  | 'true_false'
  | 'fill_blank'
  | 'matching'
  | 'ordering';

/**
 * Represents a complete quiz assessment.
 * Quizzes test student understanding of module content.
 */
export interface Quiz {
  /** Unique identifier for the quiz */
  id: string;
  /** ID of the associated module */
  moduleId: string;
  /** Display title of the quiz */
  title: string;
  /** Brief description or instructions */
  description: string;
  /** Array of questions in this quiz */
  questions: Question[];
  /** Time limit in minutes (0 = no limit) */
  timeLimitMinutes: number;
  /** Minimum score required to pass (0-100) */
  passingScore: number;
  /** Maximum number of attempts allowed (0 = unlimited) */
  maxAttempts: number;
  /** Whether to show correct answers after submission */
  showCorrectAnswers: boolean;
  /** Whether to randomize question order */
  randomizeQuestions: boolean;
  /** XP awarded for passing */
  xpReward: number;
}

/**
 * Represents a single quiz question.
 * Contains all data needed to render and evaluate the question.
 */
export interface Question {
  /** Unique identifier for the question */
  id: string;
  /** Type of question */
  type: QuestionType;
  /** The question text (supports markdown) */
  text: string;
  /** Optional image URL for visual questions */
  imageUrl?: string;
  /** Available answer options */
  options: AnswerOption[];
  /** ID(s) of the correct answer option(s) */
  correctAnswerIds: string[];
  /** Explanation shown after answering */
  explanation: string;
  /** Difficulty of this specific question */
  difficulty: DifficultyLevel;
  /** Points awarded for correct answer */
  points: number;
  /** Hint available before answering (optional) */
  hint?: string;
}

/**
 * Represents an answer option for a quiz question.
 * Used in multiple choice and similar question types.
 */
export interface AnswerOption {
  /** Unique identifier for this option */
  id: string;
  /** The option text */
  text: string;
  /** Optional image URL for visual options */
  imageUrl?: string;
}

/**
 * Records a user's attempt at a quiz.
 * Stores all answers and scoring information.
 */
export interface QuizAttempt {
  /** Unique identifier for this attempt */
  id: string;
  /** ID of the quiz attempted */
  quizId: string;
  /** ID of the user who attempted */
  userId: string;
  /** Array of answers given */
  answers: QuizAnswer[];
  /** Final score achieved (0-100) */
  score: number;
  /** Whether the attempt passed */
  passed: boolean;
  /** Time taken in seconds */
  timeTakenSeconds: number;
  /** Timestamp when attempt started */
  startedAt: Date;
  /** Timestamp when attempt was submitted */
  submittedAt: Date;
  /** XP earned from this attempt */
  xpEarned: number;
}

/**
 * Records a user's answer to a single question.
 * Part of a QuizAttempt record.
 */
export interface QuizAnswer {
  /** ID of the question answered */
  questionId: string;
  /** ID(s) of the selected answer option(s) */
  selectedOptionIds: string[];
  /** Whether the answer was correct */
  isCorrect: boolean;
  /** Time spent on this question in seconds */
  timeSpentSeconds: number;
}

// ============================================================================
// AI & RECOMMENDATION TYPES
// ============================================================================

/**
 * AI-generated learning recommendation.
 * Suggests content based on user's progress and performance.
 */
export interface LearningRecommendation {
  /** Unique identifier for this recommendation */
  id: string;
  /** Type of recommendation */
  type: 'next_lesson' | 'review' | 'challenge' | 'related_topic' | 'weak_area';
  /** ID of the recommended content (module, lesson, or quiz) */
  contentId: string;
  /** Type of content being recommended */
  contentType: 'module' | 'lesson' | 'quiz';
  /** Title of the recommended content */
  title: string;
  /** Explanation of why this was recommended */
  reason: string;
  /** Confidence score (0-1) for this recommendation */
  confidence: number;
  /** Priority ranking (lower = higher priority) */
  priority: number;
  /** Timestamp when recommendation was generated */
  createdAt: Date;
}

/**
 * User's knowledge state for a specific concept.
 * Used by the AI to track mastery and identify weak areas.
 */
export interface KnowledgeState {
  /** ID of the concept/topic */
  conceptId: string;
  /** Mastery level (0-1) */
  mastery: number;
  /** Confidence in the mastery estimate (0-1) */
  confidence: number;
  /** Timestamp of last practice */
  lastPracticed: Date;
  /** Optimal time for next review (spaced repetition) */
  nextReviewDate: Date;
  /** Number of successful recalls */
  successCount: number;
  /** Number of failed recalls */
  failureCount: number;
}

/**
 * Chat message in AI assistant conversation.
 * Used for the Q&A chatbot feature.
 */
export interface ChatMessage {
  /** Unique identifier for this message */
  id: string;
  /** Role of the message sender */
  role: 'user' | 'assistant' | 'system';
  /** Message content (supports markdown) */
  content: string;
  /** Timestamp when message was sent */
  timestamp: Date;
  /** Optional references to related content */
  references?: ContentReference[];
  /** Whether the message is still being generated */
  isStreaming?: boolean;
}

/**
 * Reference to related learning content.
 * Used by AI assistant to cite sources.
 */
export interface ContentReference {
  /** Type of content being referenced */
  type: 'lesson' | 'module' | 'topic' | 'external';
  /** ID of the referenced content */
  id: string;
  /** Title of the referenced content */
  title: string;
  /** Optional URL for external references */
  url?: string;
}

// ============================================================================
// GAMIFICATION TYPES
// ============================================================================

/**
 * Represents an achievement badge that can be earned.
 * Achievements motivate continued engagement with the app.
 */
export interface Achievement {
  /** Unique identifier for the achievement */
  id: string;
  /** Display title of the achievement */
  title: string;
  /** Description of how to earn this achievement */
  description: string;
  /** Icon name from the icon library */
  icon: string;
  /** Category of achievement */
  category: 'progress' | 'mastery' | 'streak' | 'social' | 'special';
  /** XP awarded when achievement is earned */
  xpReward: number;
  /** Rarity level affects visual appearance */
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  /** Criteria for earning (used by achievement engine) */
  criteria: AchievementCriteria;
  /** Whether this achievement is hidden until earned */
  isSecret: boolean;
}

/**
 * Criteria for earning an achievement.
 * Evaluated by the achievement engine after each action.
 */
export interface AchievementCriteria {
  /** Type of metric to evaluate */
  metric: 'lessons_completed' | 'quizzes_passed' | 'streak_days' | 'total_xp' | 'perfect_scores' | 'study_time';
  /** Target value to achieve */
  target: number;
  /** Optional time constraint in days */
  timeframe?: number;
  /** Optional topic/module restriction */
  restriction?: string;
}

/**
 * Entry in the global leaderboard.
 * Shows top performers across the platform.
 */
export interface LeaderboardEntry {
  /** Rank position (1 = first place) */
  rank: number;
  /** User ID */
  userId: string;
  /** User's display name */
  displayName: string;
  /** User's avatar URL */
  avatarUrl?: string;
  /** Total XP for the leaderboard period */
  totalXP: number;
  /** User's current level */
  level: number;
  /** Current streak days */
  streak: number;
  /** Institution name (optional) */
  institution?: string;
}

// ============================================================================
// NAVIGATION TYPES
// ============================================================================

/**
 * Type definitions for React Navigation.
 * Ensures type-safe navigation throughout the app.
 */
export type RootStackParamList = {
  Main: undefined;
  Onboarding: undefined;
  Auth: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Learn: undefined;
  Progress: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type LearnStackParamList = {
  TopicList: undefined;
  TopicDetail: { topicId: string };
  ModuleDetail: { moduleId: string };
  LessonView: { lessonId: string };
  QuizView: { quizId: string };
  QuizResult: { attemptId: string };
};

export type HomeStackParamList = {
  Dashboard: undefined;
  Achievements: undefined;
  Leaderboard: undefined;
  DailyChallenge: undefined;
};

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * Standard API response wrapper.
 * All API calls return data in this format.
 */
export interface ApiResponse<T> {
  /** Whether the request was successful */
  success: boolean;
  /** The response data (present on success) */
  data?: T;
  /** Error message (present on failure) */
  error?: string;
  /** HTTP status code */
  statusCode: number;
  /** Timestamp of the response */
  timestamp: Date;
}

/**
 * Paginated response for list endpoints.
 * Used when returning large collections of items.
 */
export interface PaginatedResponse<T> {
  /** Array of items for the current page */
  items: T[];
  /** Total number of items across all pages */
  total: number;
  /** Current page number (0-indexed) */
  page: number;
  /** Number of items per page */
  pageSize: number;
  /** Whether there are more pages */
  hasMore: boolean;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Loading state for async operations.
 * Used to manage UI loading states.
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Generic async operation state.
 * Combines loading state with data and error.
 */
export interface AsyncState<T> {
  /** Current loading state */
  status: LoadingState;
  /** The data (present on success) */
  data: T | null;
  /** Error message (present on error) */
  error: string | null;
}

/**
 * Theme configuration for the app.
 * Supports both light and dark modes.
 */
export interface Theme {
  /** Whether dark mode is active */
  isDark: boolean;
  /** Color palette */
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
    info: string;
  };
  /** Spacing scale */
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  /** Border radius scale */
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    full: number;
  };
  /** Typography scale */
  typography: {
    h1: { fontSize: number; fontWeight: string };
    h2: { fontSize: number; fontWeight: string };
    h3: { fontSize: number; fontWeight: string };
    body: { fontSize: number; fontWeight: string };
    caption: { fontSize: number; fontWeight: string };
  };
}
