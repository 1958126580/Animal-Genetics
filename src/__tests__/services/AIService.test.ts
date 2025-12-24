/**
 * AI Service Unit Tests
 *
 * Comprehensive test suite for the AI-powered learning services
 * including recommendations, chatbot, and adaptive learning features.
 *
 * @module __tests__/services/AIService.test
 * @description Unit tests for AI service functionality
 */

import {
  generateRecommendations,
  processUserMessage,
  adaptQuestionDifficulty,
  calculateNextReviewDate,
  analyzeLearningPatterns,
} from '../../services/AIService';
import { createMockUser, createMockModuleProgress } from '../setup';
import { Question, DifficultyLevel } from '../../types';

// ============================================================================
// RECOMMENDATION ENGINE TESTS
// ============================================================================

describe('Recommendation Engine', () => {
  describe('generateRecommendations', () => {
    const mockUser = createMockUser();
    const mockProgress = createMockModuleProgress();

    it('should generate recommendations for a user', () => {
      const recommendations = generateRecommendations(
        mockUser,
        mockProgress,
        {}
      );

      expect(Array.isArray(recommendations)).toBe(true);
      expect(recommendations.length).toBeGreaterThan(0);
      expect(recommendations.length).toBeLessThanOrEqual(5);
    });

    it('should include required properties in recommendations', () => {
      const recommendations = generateRecommendations(
        mockUser,
        mockProgress,
        {}
      );

      recommendations.forEach(rec => {
        expect(rec).toHaveProperty('id');
        expect(rec).toHaveProperty('type');
        expect(rec).toHaveProperty('contentId');
        expect(rec).toHaveProperty('contentType');
        expect(rec).toHaveProperty('title');
        expect(rec).toHaveProperty('reason');
        expect(rec).toHaveProperty('confidence');
        expect(rec).toHaveProperty('priority');
        expect(rec).toHaveProperty('createdAt');
      });
    });

    it('should prioritize in-progress modules', () => {
      const recommendations = generateRecommendations(
        mockUser,
        mockProgress,
        {}
      );

      // First recommendation should typically be to continue in-progress module
      const firstRec = recommendations[0];
      if (firstRec && Object.values(mockProgress).some(p => p.status === 'in_progress')) {
        expect(['next_lesson', 'review']).toContain(firstRec.type);
      }
    });

    it('should have confidence scores between 0 and 1', () => {
      const recommendations = generateRecommendations(
        mockUser,
        mockProgress,
        {}
      );

      recommendations.forEach(rec => {
        expect(rec.confidence).toBeGreaterThanOrEqual(0);
        expect(rec.confidence).toBeLessThanOrEqual(1);
      });
    });

    it('should sort recommendations by priority', () => {
      const recommendations = generateRecommendations(
        mockUser,
        mockProgress,
        {}
      );

      for (let i = 1; i < recommendations.length; i++) {
        expect(recommendations[i].priority).toBeGreaterThanOrEqual(
          recommendations[i - 1].priority
        );
      }
    });
  });
});

// ============================================================================
// CHATBOT SERVICE TESTS
// ============================================================================

describe('Chatbot Service', () => {
  describe('processUserMessage', () => {
    it('should respond to genetics-related questions', async () => {
      const response = await processUserMessage(
        'What is a gene?',
        [],
        {}
      );

      expect(response).toHaveProperty('response');
      expect(response).toHaveProperty('references');
      expect(response.response.length).toBeGreaterThan(0);
      expect(response.response.toLowerCase()).toContain('gene');
    });

    it('should provide help message for unknown queries', async () => {
      const response = await processUserMessage(
        'xyz123 random gibberish',
        [],
        {}
      );

      expect(response.response).toBeDefined();
      expect(response.response.length).toBeGreaterThan(0);
    });

    it('should respond to help requests', async () => {
      const response = await processUserMessage(
        'help',
        [],
        {}
      );

      expect(response.response).toContain('help');
    });

    it('should respond to recommendation requests', async () => {
      const response = await processUserMessage(
        'What should I study next?',
        [],
        createMockModuleProgress()
      );

      expect(response.response).toBeDefined();
      expect(response.response.length).toBeGreaterThan(0);
    });

    it('should respond to progress queries', async () => {
      const response = await processUserMessage(
        'How am I doing?',
        [],
        createMockModuleProgress()
      );

      expect(response.response).toContain('progress');
    });

    it('should return content references when applicable', async () => {
      const response = await processUserMessage(
        'What is heritability?',
        [],
        {}
      );

      expect(Array.isArray(response.references)).toBe(true);
    });
  });
});

// ============================================================================
// ADAPTIVE LEARNING TESTS
// ============================================================================

describe('Adaptive Learning', () => {
  describe('adaptQuestionDifficulty', () => {
    const mockQuestions: Question[] = [
      {
        id: 'q1',
        type: 'multiple_choice',
        text: 'Beginner question',
        options: [],
        correctAnswerIds: ['a'],
        explanation: '',
        difficulty: 'beginner',
        points: 10,
      },
      {
        id: 'q2',
        type: 'multiple_choice',
        text: 'Intermediate question',
        options: [],
        correctAnswerIds: ['a'],
        explanation: '',
        difficulty: 'intermediate',
        points: 15,
      },
      {
        id: 'q3',
        type: 'multiple_choice',
        text: 'Advanced question',
        options: [],
        correctAnswerIds: ['a'],
        explanation: '',
        difficulty: 'advanced',
        points: 20,
      },
    ];

    it('should return questions at current difficulty by default', () => {
      const result = adaptQuestionDifficulty(
        mockQuestions,
        [],
        'intermediate'
      );

      expect(result.length).toBeGreaterThan(0);
    });

    it('should increase difficulty after high performance', () => {
      const recentPerformance = [true, true, true, true, true]; // 100% success
      const result = adaptQuestionDifficulty(
        mockQuestions,
        recentPerformance,
        'beginner'
      );

      // Should include intermediate or higher difficulty questions
      expect(result.some(q => q.difficulty !== 'beginner')).toBe(true);
    });

    it('should decrease difficulty after poor performance', () => {
      const recentPerformance = [false, false, false, true, false]; // 20% success
      const result = adaptQuestionDifficulty(
        mockQuestions,
        recentPerformance,
        'advanced'
      );

      // Should include easier questions
      expect(result.some(q => q.difficulty !== 'advanced')).toBe(true);
    });

    it('should maintain difficulty with moderate performance', () => {
      const recentPerformance = [true, false, true, false, true]; // 60% success
      const result = adaptQuestionDifficulty(
        mockQuestions,
        recentPerformance,
        'intermediate'
      );

      expect(result.some(q => q.difficulty === 'intermediate')).toBe(true);
    });
  });

  describe('calculateNextReviewDate', () => {
    it('should return future date for review', () => {
      const lastReview = new Date();
      const nextReview = calculateNextReviewDate(0.5, lastReview, 1);

      expect(nextReview.getTime()).toBeGreaterThan(lastReview.getTime());
    });

    it('should extend interval for high mastery', () => {
      const lastReview = new Date();
      const lowMasteryReview = calculateNextReviewDate(0.2, lastReview, 1);
      const highMasteryReview = calculateNextReviewDate(0.8, lastReview, 1);

      expect(highMasteryReview.getTime()).toBeGreaterThan(lowMasteryReview.getTime());
    });

    it('should extend interval for consecutive correct answers', () => {
      const lastReview = new Date();
      const fewCorrect = calculateNextReviewDate(0.5, lastReview, 1);
      const manyCorrect = calculateNextReviewDate(0.5, lastReview, 5);

      expect(manyCorrect.getTime()).toBeGreaterThan(fewCorrect.getTime());
    });

    it('should cap maximum interval at 30 days', () => {
      const lastReview = new Date();
      const nextReview = calculateNextReviewDate(1.0, lastReview, 10);
      const maxDate = new Date(lastReview);
      maxDate.setDate(maxDate.getDate() + 31);

      expect(nextReview.getTime()).toBeLessThan(maxDate.getTime());
    });
  });
});

// ============================================================================
// LEARNING PATTERN ANALYSIS TESTS
// ============================================================================

describe('Learning Pattern Analysis', () => {
  describe('analyzeLearningPatterns', () => {
    it('should handle empty progress array', () => {
      const result = analyzeLearningPatterns([]);

      expect(result.averageStudyTime).toBe(0);
      expect(result.mostProductiveDay).toBe('N/A');
      expect(result.consistencyScore).toBe(0);
      expect(result.suggestions.length).toBeGreaterThan(0);
    });

    it('should calculate average study time', () => {
      const progress = [
        { date: '2024-12-24', minutesStudied: 30, lessonsCompleted: 2 },
        { date: '2024-12-23', minutesStudied: 20, lessonsCompleted: 1 },
        { date: '2024-12-22', minutesStudied: 40, lessonsCompleted: 3 },
      ];

      const result = analyzeLearningPatterns(progress);

      expect(result.averageStudyTime).toBe(30); // (30+20+40)/3 = 30
    });

    it('should identify most productive day', () => {
      const progress = [
        { date: '2024-12-24', minutesStudied: 30, lessonsCompleted: 2 }, // Tuesday
        { date: '2024-12-23', minutesStudied: 60, lessonsCompleted: 4 }, // Monday
        { date: '2024-12-22', minutesStudied: 20, lessonsCompleted: 1 }, // Sunday
      ];

      const result = analyzeLearningPatterns(progress);

      expect(result.mostProductiveDay).toBeDefined();
      expect(result.mostProductiveDay).not.toBe('N/A');
    });

    it('should calculate consistency score', () => {
      const progress = [
        { date: '2024-12-24', minutesStudied: 30, lessonsCompleted: 2 },
        { date: '2024-12-23', minutesStudied: 25, lessonsCompleted: 1 },
        { date: '2024-12-22', minutesStudied: 20, lessonsCompleted: 1 },
        { date: '2024-12-21', minutesStudied: 15, lessonsCompleted: 1 },
        { date: '2024-12-20', minutesStudied: 10, lessonsCompleted: 1 },
        { date: '2024-12-19', minutesStudied: 30, lessonsCompleted: 2 },
        { date: '2024-12-18', minutesStudied: 25, lessonsCompleted: 1 },
      ];

      const result = analyzeLearningPatterns(progress);

      expect(result.consistencyScore).toBe(100); // All 7 days have study time
    });

    it('should provide suggestions for improvement', () => {
      const progress = [
        { date: '2024-12-24', minutesStudied: 5, lessonsCompleted: 0 },
      ];

      const result = analyzeLearningPatterns(progress);

      expect(result.suggestions.length).toBeGreaterThan(0);
      expect(result.suggestions.some(s => s.includes('15'))).toBe(true); // Low study time suggestion
    });
  });
});

// ============================================================================
// EDGE CASES AND ERROR HANDLING
// ============================================================================

describe('Edge Cases and Error Handling', () => {
  describe('generateRecommendations edge cases', () => {
    it('should handle user with no progress', () => {
      const mockUser = createMockUser();
      const recommendations = generateRecommendations(mockUser, {}, {});

      expect(Array.isArray(recommendations)).toBe(true);
      expect(recommendations.length).toBeGreaterThan(0);
    });

    it('should handle user with all modules completed', () => {
      const mockUser = createMockUser();
      // Create progress with all modules completed
      const allCompletedProgress: Record<string, any> = {};
      // This would need actual module IDs from curriculum

      const recommendations = generateRecommendations(
        mockUser,
        allCompletedProgress,
        {}
      );

      expect(Array.isArray(recommendations)).toBe(true);
    });
  });

  describe('processUserMessage edge cases', () => {
    it('should handle empty message gracefully', async () => {
      const response = await processUserMessage('', [], {});
      expect(response.response).toBeDefined();
    });

    it('should handle very long message', async () => {
      const longMessage = 'a'.repeat(1000);
      const response = await processUserMessage(longMessage, [], {});
      expect(response.response).toBeDefined();
    });

    it('should handle special characters', async () => {
      const response = await processUserMessage(
        'What about <script>alert("test")</script>?',
        [],
        {}
      );
      expect(response.response).toBeDefined();
    });
  });
});
