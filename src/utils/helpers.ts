/**
 * Utility Helper Functions
 *
 * This module provides utility functions used throughout the application
 * for common operations like formatting, calculations, and data manipulation.
 *
 * @module utils/helpers
 * @description General utility functions for the Animal Genetics app
 */

import { format, formatDistanceToNow, isToday, isYesterday, differenceInDays } from 'date-fns';
import { DifficultyLevel, DailyProgress } from '../types';

// ============================================================================
// DATE & TIME UTILITIES
// ============================================================================

/**
 * Formats a date for display in the app.
 * Shows relative time for recent dates and absolute date for older ones.
 *
 * @param date - The date to format
 * @returns Formatted date string (e.g., "Today", "Yesterday", "Dec 15, 2024")
 *
 * @example
 * formatDisplayDate(new Date()) // "Today"
 * formatDisplayDate(new Date('2024-12-01')) // "Dec 1, 2024"
 */
export const formatDisplayDate = (date: Date): string => {
  if (isToday(date)) {
    return 'Today';
  }
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  return format(date, 'MMM d, yyyy');
};

/**
 * Formats a date to show relative time from now.
 *
 * @param date - The date to format
 * @returns Relative time string (e.g., "5 minutes ago", "2 hours ago")
 *
 * @example
 * formatRelativeTime(new Date(Date.now() - 300000)) // "5 minutes ago"
 */
export const formatRelativeTime = (date: Date): string => {
  return formatDistanceToNow(date, { addSuffix: true });
};

/**
 * Formats duration in minutes to a human-readable string.
 *
 * @param minutes - Duration in minutes
 * @returns Formatted duration string (e.g., "1h 30m", "45m")
 *
 * @example
 * formatDuration(90) // "1h 30m"
 * formatDuration(45) // "45m"
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}m`;
};

/**
 * Formats seconds to MM:SS or HH:MM:SS format.
 *
 * @param seconds - Duration in seconds
 * @returns Formatted time string (e.g., "05:30", "1:30:00")
 *
 * @example
 * formatTimeFromSeconds(330) // "05:30"
 * formatTimeFromSeconds(5400) // "1:30:00"
 */
export const formatTimeFromSeconds = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const pad = (num: number): string => num.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(remainingSeconds)}`;
  }
  return `${pad(minutes)}:${pad(remainingSeconds)}`;
};

/**
 * Gets the current date in YYYY-MM-DD format.
 *
 * @returns Current date string
 *
 * @example
 * getCurrentDateString() // "2024-12-24"
 */
export const getCurrentDateString = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

// ============================================================================
// NUMBER & PERCENTAGE UTILITIES
// ============================================================================

/**
 * Formats a number with thousands separators.
 *
 * @param value - The number to format
 * @returns Formatted number string (e.g., "1,234,567")
 *
 * @example
 * formatNumber(1234567) // "1,234,567"
 */
export const formatNumber = (value: number): string => {
  return value.toLocaleString('en-US');
};

/**
 * Formats a decimal as a percentage string.
 *
 * @param value - The decimal value (0-1)
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted percentage string (e.g., "85%")
 *
 * @example
 * formatPercentage(0.854) // "85%"
 * formatPercentage(0.854, 1) // "85.4%"
 */
export const formatPercentage = (value: number, decimals: number = 0): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * Clamps a number between a minimum and maximum value.
 *
 * @param value - The number to clamp
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns Clamped number
 *
 * @example
 * clamp(150, 0, 100) // 100
 * clamp(-10, 0, 100) // 0
 * clamp(50, 0, 100) // 50
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Calculates percentage of a value relative to a total.
 *
 * @param value - Current value
 * @param total - Total value
 * @returns Percentage (0-100)
 *
 * @example
 * calculatePercentage(25, 100) // 25
 * calculatePercentage(3, 4) // 75
 */
export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
};

// ============================================================================
// XP & LEVEL UTILITIES
// ============================================================================

/**
 * XP required for each level using a quadratic progression.
 * Level N requires N² × 100 total XP.
 *
 * @param level - The target level
 * @returns Total XP required to reach that level
 *
 * @example
 * getXPForLevel(5) // 2500
 * getXPForLevel(10) // 10000
 */
export const getXPForLevel = (level: number): number => {
  return level * level * 100;
};

/**
 * Calculates the user's level based on their total XP.
 *
 * @param totalXP - User's total experience points
 * @returns Current level number
 *
 * @example
 * getLevelFromXP(2500) // 5
 * getLevelFromXP(10000) // 10
 */
export const getLevelFromXP = (totalXP: number): number => {
  return Math.floor(Math.sqrt(totalXP / 100));
};

/**
 * Calculates the XP progress within the current level.
 *
 * @param totalXP - User's total experience points
 * @returns Object with current, required, and percentage progress
 *
 * @example
 * getXPProgress(2700) // { current: 200, required: 600, percentage: 33.33 }
 */
export const getXPProgress = (totalXP: number): {
  current: number;
  required: number;
  percentage: number;
} => {
  const currentLevel = getLevelFromXP(totalXP);
  const currentLevelXP = getXPForLevel(currentLevel);
  const nextLevelXP = getXPForLevel(currentLevel + 1);
  const xpInCurrentLevel = totalXP - currentLevelXP;
  const xpRequiredForNextLevel = nextLevelXP - currentLevelXP;

  return {
    current: xpInCurrentLevel,
    required: xpRequiredForNextLevel,
    percentage: (xpInCurrentLevel / xpRequiredForNextLevel) * 100,
  };
};

/**
 * Formats XP for display with 'k' suffix for thousands.
 *
 * @param xp - XP amount
 * @returns Formatted XP string (e.g., "1.5k", "750")
 *
 * @example
 * formatXP(1500) // "1.5k"
 * formatXP(750) // "750"
 */
export const formatXP = (xp: number): string => {
  if (xp >= 1000) {
    return `${(xp / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return xp.toString();
};

// ============================================================================
// STREAK UTILITIES
// ============================================================================

/**
 * Calculates the current streak based on daily progress data.
 *
 * @param dailyProgress - Array of daily progress records
 * @returns Current streak count in days
 *
 * @example
 * calculateStreak([{ date: '2024-12-24', minutesStudied: 30, ... }]) // 1
 */
export const calculateStreak = (dailyProgress: DailyProgress[]): number => {
  if (dailyProgress.length === 0) return 0;

  // Sort by date descending
  const sorted = [...dailyProgress].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  let expectedDate = new Date();
  expectedDate.setHours(0, 0, 0, 0);

  for (const progress of sorted) {
    const progressDate = new Date(progress.date);
    progressDate.setHours(0, 0, 0, 0);

    const daysDiff = differenceInDays(expectedDate, progressDate);

    if (daysDiff === 0 && progress.minutesStudied > 0) {
      streak++;
      expectedDate.setDate(expectedDate.getDate() - 1);
    } else if (daysDiff === 1 && progress.minutesStudied > 0) {
      // Allow for yesterday if today hasn't been recorded yet
      streak++;
      expectedDate = progressDate;
      expectedDate.setDate(expectedDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Checks if the streak is still active (studied today or yesterday).
 *
 * @param lastStudyDate - Date of last study session
 * @returns Whether the streak is still active
 *
 * @example
 * isStreakActive(new Date()) // true
 * isStreakActive(new Date('2024-12-23')) // depends on current date
 */
export const isStreakActive = (lastStudyDate: Date): boolean => {
  return isToday(lastStudyDate) || isYesterday(lastStudyDate);
};

// ============================================================================
// DIFFICULTY UTILITIES
// ============================================================================

/**
 * Gets the display color for a difficulty level.
 *
 * @param difficulty - The difficulty level
 * @returns Hex color code
 *
 * @example
 * getDifficultyColor('beginner') // "#28A745"
 */
export const getDifficultyColor = (difficulty: DifficultyLevel): string => {
  const colors: Record<DifficultyLevel, string> = {
    beginner: '#28A745',    // Green
    intermediate: '#FFC107', // Yellow
    advanced: '#FD7E14',    // Orange
    expert: '#DC3545',      // Red
  };
  return colors[difficulty];
};

/**
 * Gets the display label for a difficulty level.
 *
 * @param difficulty - The difficulty level
 * @returns Capitalized label string
 *
 * @example
 * getDifficultyLabel('beginner') // "Beginner"
 */
export const getDifficultyLabel = (difficulty: DifficultyLevel): string => {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
};

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

/**
 * Validates an email address format.
 *
 * @param email - Email string to validate
 * @returns Whether the email format is valid
 *
 * @example
 * isValidEmail('user@example.com') // true
 * isValidEmail('invalid-email') // false
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates a password meets minimum requirements.
 * Requirements: At least 8 characters, one uppercase, one lowercase, one number.
 *
 * @param password - Password string to validate
 * @returns Object with isValid flag and any error messages
 *
 * @example
 * validatePassword('Secure123') // { isValid: true, errors: [] }
 * validatePassword('weak') // { isValid: false, errors: ['...'] }
 */
export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// ============================================================================
// STRING UTILITIES
// ============================================================================

/**
 * Truncates text to a maximum length with ellipsis.
 *
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis if needed
 *
 * @example
 * truncateText('Long text here', 10) // "Long te..."
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
};

/**
 * Generates initials from a name.
 *
 * @param name - Full name
 * @param maxInitials - Maximum number of initials (default: 2)
 * @returns Uppercase initials
 *
 * @example
 * getInitials('John Doe') // "JD"
 * getInitials('John') // "JO"
 */
export const getInitials = (name: string, maxInitials: number = 2): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, maxInitials).toUpperCase();
  }
  return parts
    .slice(0, maxInitials)
    .map(part => part[0])
    .join('')
    .toUpperCase();
};

/**
 * Generates a URL-friendly slug from text.
 *
 * @param text - Text to convert to slug
 * @returns Lowercase slugified string
 *
 * @example
 * slugify('Hello World!') // "hello-world"
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

// ============================================================================
// ARRAY UTILITIES
// ============================================================================

/**
 * Shuffles an array using Fisher-Yates algorithm.
 *
 * @param array - Array to shuffle
 * @returns New shuffled array (original unchanged)
 *
 * @example
 * shuffleArray([1, 2, 3, 4, 5]) // [3, 1, 5, 2, 4] (random)
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Groups an array by a key function.
 *
 * @param array - Array to group
 * @param keyFn - Function to extract group key
 * @returns Object with grouped items
 *
 * @example
 * groupBy([{type: 'a'}, {type: 'b'}], item => item.type)
 * // { a: [{type: 'a'}], b: [{type: 'b'}] }
 */
export const groupBy = <T, K extends string | number>(
  array: T[],
  keyFn: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((result, item) => {
    const key = keyFn(item);
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(item);
    return result;
  }, {} as Record<K, T[]>);
};

// ============================================================================
// DEBOUNCE & THROTTLE
// ============================================================================

/**
 * Creates a debounced function that delays invoking func.
 *
 * @param func - Function to debounce
 * @param wait - Milliseconds to delay
 * @returns Debounced function
 *
 * @example
 * const debouncedSearch = debounce(search, 300);
 */
export const debounce = <T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, wait);
  };
};

/**
 * Creates a throttled function that only invokes func at most once per wait period.
 *
 * @param func - Function to throttle
 * @param wait - Minimum milliseconds between invocations
 * @returns Throttled function
 *
 * @example
 * const throttledScroll = throttle(onScroll, 100);
 */
export const throttle = <T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= wait) {
      lastCall = now;
      func(...args);
    }
  };
};

// ============================================================================
// UUID GENERATION
// ============================================================================

/**
 * Generates a simple UUID v4.
 *
 * @returns UUID string
 *
 * @example
 * generateUUID() // "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 */
export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};
