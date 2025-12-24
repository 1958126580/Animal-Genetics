/**
 * Helper Utilities Unit Tests
 *
 * Comprehensive test suite for utility functions used throughout
 * the Animal Genetics learning application.
 *
 * @module __tests__/utils/helpers.test
 * @description Unit tests for helper utility functions
 */

import {
  formatDisplayDate,
  formatDuration,
  formatTimeFromSeconds,
  formatNumber,
  formatPercentage,
  clamp,
  calculatePercentage,
  getXPForLevel,
  getLevelFromXP,
  getXPProgress,
  formatXP,
  calculateStreak,
  isStreakActive,
  getDifficultyColor,
  getDifficultyLabel,
  isValidEmail,
  validatePassword,
  truncateText,
  getInitials,
  slugify,
  shuffleArray,
  groupBy,
  generateUUID,
} from '../../utils/helpers';
import { DailyProgress } from '../../types';

// ============================================================================
// DATE & TIME UTILITIES TESTS
// ============================================================================

describe('Date & Time Utilities', () => {
  describe('formatDisplayDate', () => {
    it('should return "Today" for current date', () => {
      const today = new Date();
      expect(formatDisplayDate(today)).toBe('Today');
    });

    it('should return "Yesterday" for previous day', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(formatDisplayDate(yesterday)).toBe('Yesterday');
    });

    it('should return formatted date for older dates', () => {
      const oldDate = new Date('2024-01-15');
      expect(formatDisplayDate(oldDate)).toBe('Jan 15, 2024');
    });
  });

  describe('formatDuration', () => {
    it('should format minutes only for values under 60', () => {
      expect(formatDuration(45)).toBe('45m');
      expect(formatDuration(30)).toBe('30m');
    });

    it('should format hours only for exact hours', () => {
      expect(formatDuration(60)).toBe('1h');
      expect(formatDuration(120)).toBe('2h');
    });

    it('should format hours and minutes for mixed values', () => {
      expect(formatDuration(90)).toBe('1h 30m');
      expect(formatDuration(150)).toBe('2h 30m');
    });
  });

  describe('formatTimeFromSeconds', () => {
    it('should format MM:SS for values under an hour', () => {
      expect(formatTimeFromSeconds(330)).toBe('05:30');
      expect(formatTimeFromSeconds(65)).toBe('01:05');
    });

    it('should format H:MM:SS for values over an hour', () => {
      expect(formatTimeFromSeconds(3661)).toBe('1:01:01');
      expect(formatTimeFromSeconds(7200)).toBe('2:00:00');
    });
  });
});

// ============================================================================
// NUMBER & PERCENTAGE UTILITIES TESTS
// ============================================================================

describe('Number & Percentage Utilities', () => {
  describe('formatNumber', () => {
    it('should add thousand separators', () => {
      expect(formatNumber(1234567)).toBe('1,234,567');
      expect(formatNumber(1000)).toBe('1,000');
    });

    it('should handle small numbers without separators', () => {
      expect(formatNumber(999)).toBe('999');
      expect(formatNumber(0)).toBe('0');
    });
  });

  describe('formatPercentage', () => {
    it('should format decimal as percentage', () => {
      expect(formatPercentage(0.85)).toBe('85%');
      expect(formatPercentage(0.5)).toBe('50%');
    });

    it('should support decimal places', () => {
      expect(formatPercentage(0.854, 1)).toBe('85.4%');
      expect(formatPercentage(0.8543, 2)).toBe('85.43%');
    });
  });

  describe('clamp', () => {
    it('should clamp values above maximum', () => {
      expect(clamp(150, 0, 100)).toBe(100);
    });

    it('should clamp values below minimum', () => {
      expect(clamp(-10, 0, 100)).toBe(0);
    });

    it('should return value within range unchanged', () => {
      expect(clamp(50, 0, 100)).toBe(50);
    });
  });

  describe('calculatePercentage', () => {
    it('should calculate correct percentage', () => {
      expect(calculatePercentage(25, 100)).toBe(25);
      expect(calculatePercentage(3, 4)).toBe(75);
    });

    it('should handle zero total', () => {
      expect(calculatePercentage(5, 0)).toBe(0);
    });
  });
});

// ============================================================================
// XP & LEVEL UTILITIES TESTS
// ============================================================================

describe('XP & Level Utilities', () => {
  describe('getXPForLevel', () => {
    it('should calculate XP requirement using quadratic formula', () => {
      expect(getXPForLevel(1)).toBe(100);
      expect(getXPForLevel(5)).toBe(2500);
      expect(getXPForLevel(10)).toBe(10000);
    });
  });

  describe('getLevelFromXP', () => {
    it('should calculate level from XP', () => {
      expect(getLevelFromXP(100)).toBe(1);
      expect(getLevelFromXP(2500)).toBe(5);
      expect(getLevelFromXP(10000)).toBe(10);
    });

    it('should handle XP between levels', () => {
      expect(getLevelFromXP(150)).toBe(1);
      expect(getLevelFromXP(2600)).toBe(5);
    });
  });

  describe('getXPProgress', () => {
    it('should return progress within current level', () => {
      const progress = getXPProgress(2700);
      expect(progress.current).toBeGreaterThan(0);
      expect(progress.required).toBeGreaterThan(0);
      expect(progress.percentage).toBeGreaterThan(0);
      expect(progress.percentage).toBeLessThanOrEqual(100);
    });
  });

  describe('formatXP', () => {
    it('should format thousands with k suffix', () => {
      expect(formatXP(1500)).toBe('1.5k');
      expect(formatXP(2000)).toBe('2k');
    });

    it('should return raw number for values under 1000', () => {
      expect(formatXP(750)).toBe('750');
      expect(formatXP(0)).toBe('0');
    });
  });
});

// ============================================================================
// STREAK UTILITIES TESTS
// ============================================================================

describe('Streak Utilities', () => {
  describe('calculateStreak', () => {
    it('should return 0 for empty progress', () => {
      expect(calculateStreak([])).toBe(0);
    });

    it('should calculate streak from consecutive days', () => {
      const progress: DailyProgress[] = [
        { date: '2024-12-24', minutesStudied: 30, lessonsCompleted: 2, xpEarned: 100 },
        { date: '2024-12-23', minutesStudied: 25, lessonsCompleted: 1, xpEarned: 50 },
        { date: '2024-12-22', minutesStudied: 20, lessonsCompleted: 1, xpEarned: 50 },
      ];
      expect(calculateStreak(progress)).toBeGreaterThan(0);
    });

    it('should break streak when day is missed', () => {
      const progress: DailyProgress[] = [
        { date: '2024-12-24', minutesStudied: 30, lessonsCompleted: 2, xpEarned: 100 },
        // Dec 23 missing (gap)
        { date: '2024-12-22', minutesStudied: 20, lessonsCompleted: 1, xpEarned: 50 },
      ];
      const streak = calculateStreak(progress);
      expect(streak).toBeLessThanOrEqual(1);
    });
  });

  describe('isStreakActive', () => {
    it('should return true for today', () => {
      expect(isStreakActive(new Date())).toBe(true);
    });

    it('should return true for yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isStreakActive(yesterday)).toBe(true);
    });

    it('should return false for older dates', () => {
      const oldDate = new Date();
      oldDate.setDate(oldDate.getDate() - 3);
      expect(isStreakActive(oldDate)).toBe(false);
    });
  });
});

// ============================================================================
// DIFFICULTY UTILITIES TESTS
// ============================================================================

describe('Difficulty Utilities', () => {
  describe('getDifficultyColor', () => {
    it('should return correct colors for each difficulty', () => {
      expect(getDifficultyColor('beginner')).toBe('#28A745');
      expect(getDifficultyColor('intermediate')).toBe('#FFC107');
      expect(getDifficultyColor('advanced')).toBe('#FD7E14');
      expect(getDifficultyColor('expert')).toBe('#DC3545');
    });
  });

  describe('getDifficultyLabel', () => {
    it('should capitalize difficulty labels', () => {
      expect(getDifficultyLabel('beginner')).toBe('Beginner');
      expect(getDifficultyLabel('intermediate')).toBe('Intermediate');
    });
  });
});

// ============================================================================
// VALIDATION UTILITIES TESTS
// ============================================================================

describe('Validation Utilities', () => {
  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      expect(isValidEmail('user@example.com')).toBe(true);
      expect(isValidEmail('test.user@university.edu')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('no@domain')).toBe(false);
      expect(isValidEmail('@nodomain.com')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate strong passwords', () => {
      const result = validatePassword('Secure123');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject weak passwords', () => {
      const result = validatePassword('weak');
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should check for uppercase letters', () => {
      const result = validatePassword('lowercase123');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one uppercase letter');
    });

    it('should check for lowercase letters', () => {
      const result = validatePassword('UPPERCASE123');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one lowercase letter');
    });

    it('should check for numbers', () => {
      const result = validatePassword('NoNumbers');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one number');
    });
  });
});

// ============================================================================
// STRING UTILITIES TESTS
// ============================================================================

describe('String Utilities', () => {
  describe('truncateText', () => {
    it('should truncate long text with ellipsis', () => {
      expect(truncateText('Long text here', 10)).toBe('Long te...');
    });

    it('should return short text unchanged', () => {
      expect(truncateText('Short', 10)).toBe('Short');
    });
  });

  describe('getInitials', () => {
    it('should extract initials from full name', () => {
      expect(getInitials('John Doe')).toBe('JD');
      expect(getInitials('Alice Bob Charlie')).toBe('AB');
    });

    it('should handle single names', () => {
      expect(getInitials('John')).toBe('JO');
    });
  });

  describe('slugify', () => {
    it('should convert text to URL-friendly slug', () => {
      expect(slugify('Hello World!')).toBe('hello-world');
      expect(slugify('Test  Multiple   Spaces')).toBe('test-multiple-spaces');
    });

    it('should remove special characters', () => {
      expect(slugify('Special @#$% Characters')).toBe('special-characters');
    });
  });
});

// ============================================================================
// ARRAY UTILITIES TESTS
// ============================================================================

describe('Array Utilities', () => {
  describe('shuffleArray', () => {
    it('should return array with same elements', () => {
      const original = [1, 2, 3, 4, 5];
      const shuffled = shuffleArray(original);
      expect(shuffled).toHaveLength(original.length);
      expect(shuffled.sort()).toEqual(original.sort());
    });

    it('should not modify original array', () => {
      const original = [1, 2, 3, 4, 5];
      const copy = [...original];
      shuffleArray(original);
      expect(original).toEqual(copy);
    });
  });

  describe('groupBy', () => {
    it('should group items by key function', () => {
      const items = [
        { type: 'a', value: 1 },
        { type: 'b', value: 2 },
        { type: 'a', value: 3 },
      ];
      const grouped = groupBy(items, item => item.type);
      expect(grouped['a']).toHaveLength(2);
      expect(grouped['b']).toHaveLength(1);
    });
  });
});

// ============================================================================
// UUID GENERATION TESTS
// ============================================================================

describe('UUID Generation', () => {
  describe('generateUUID', () => {
    it('should generate valid UUID v4 format', () => {
      const uuid = generateUUID();
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(uuid).toMatch(uuidRegex);
    });

    it('should generate unique UUIDs', () => {
      const uuid1 = generateUUID();
      const uuid2 = generateUUID();
      expect(uuid1).not.toBe(uuid2);
    });
  });
});
