/**
 * QuizQuestion Component
 *
 * Renders a single quiz question with answer options.
 * Supports multiple question types including multiple choice,
 * true/false, and multiple select questions.
 *
 * @module components/learning/QuizQuestion
 * @description Interactive quiz question with answer selection
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Question, AnswerOption } from '../../types';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, SHADOWS } from '../../constants/theme';
import { getDifficultyColor, getDifficultyLabel } from '../../utils/helpers';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * State of an answer option after submission.
 */
type AnswerState = 'default' | 'selected' | 'correct' | 'incorrect' | 'missed';

/**
 * Props interface for the QuizQuestion component.
 */
interface QuizQuestionProps {
  /** Question data to display */
  question: Question;
  /** Current question number */
  questionNumber: number;
  /** Total number of questions */
  totalQuestions: number;
  /** Currently selected option IDs */
  selectedOptionIds: string[];
  /** Whether the question has been submitted */
  isSubmitted: boolean;
  /** Whether to show hint */
  showHint?: boolean;
  /** Handler for option selection */
  onSelectOption: (optionId: string) => void;
  /** Handler for showing hint */
  onShowHint?: () => void;
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * QuizQuestion Component
 *
 * Displays a quiz question with interactive answer options.
 * Provides visual feedback for correct/incorrect answers after submission.
 *
 * @param props - QuizQuestion configuration props
 * @returns Rendered quiz question element
 *
 * @example
 * <QuizQuestion
 *   question={currentQuestion}
 *   questionNumber={1}
 *   totalQuestions={10}
 *   selectedOptionIds={['option-1']}
 *   isSubmitted={false}
 *   onSelectOption={handleSelect}
 * />
 */
export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  questionNumber,
  totalQuestions,
  selectedOptionIds,
  isSubmitted,
  showHint = false,
  onSelectOption,
  onShowHint,
}) => {
  const [isHintVisible, setIsHintVisible] = useState(false);

  /**
   * Determines the visual state of an answer option.
   *
   * @param optionId - The option ID to check
   * @returns The visual state for styling
   */
  const getOptionState = useCallback((optionId: string): AnswerState => {
    if (!isSubmitted) {
      return selectedOptionIds.includes(optionId) ? 'selected' : 'default';
    }

    const isCorrect = question.correctAnswerIds.includes(optionId);
    const isSelected = selectedOptionIds.includes(optionId);

    if (isCorrect && isSelected) return 'correct';
    if (isCorrect && !isSelected) return 'missed';
    if (!isCorrect && isSelected) return 'incorrect';
    return 'default';
  }, [isSubmitted, selectedOptionIds, question.correctAnswerIds]);

  /**
   * Gets the style for an option based on its state.
   */
  const getOptionStyle = (state: AnswerState) => {
    switch (state) {
      case 'selected':
        return styles.optionSelected;
      case 'correct':
        return styles.optionCorrect;
      case 'incorrect':
        return styles.optionIncorrect;
      case 'missed':
        return styles.optionMissed;
      default:
        return null;
    }
  };

  /**
   * Gets the icon for an option based on its state.
   */
  const getOptionIcon = (state: AnswerState) => {
    switch (state) {
      case 'correct':
        return <Icon name="check-circle" size={20} color={COLORS.success.main} solid />;
      case 'incorrect':
        return <Icon name="times-circle" size={20} color={COLORS.error.main} solid />;
      case 'missed':
        return <Icon name="check-circle" size={20} color={COLORS.warning.main} />;
      case 'selected':
        return <Icon name="circle" size={20} color={COLORS.primary[500]} solid />;
      default:
        return <Icon name="circle" size={20} color={COLORS.neutral[300]} />;
    }
  };

  /**
   * Handles option press for selection.
   */
  const handleOptionPress = (optionId: string) => {
    if (!isSubmitted) {
      onSelectOption(optionId);
    }
  };

  /**
   * Toggles hint visibility.
   */
  const handleShowHint = () => {
    setIsHintVisible(true);
    onShowHint?.();
  };

  // Determine if multiple selection is allowed
  const isMultiSelect = question.type === 'multiple_select';

  return (
    <View style={styles.container}>
      {/* Question header */}
      <View style={styles.header}>
        <View style={styles.questionMeta}>
          <Text style={styles.questionNumber}>
            Question {questionNumber} of {totalQuestions}
          </Text>
          <View style={[
            styles.difficultyBadge,
            { backgroundColor: `${getDifficultyColor(question.difficulty)}20` }
          ]}>
            <Text style={[
              styles.difficultyText,
              { color: getDifficultyColor(question.difficulty) }
            ]}>
              {getDifficultyLabel(question.difficulty)}
            </Text>
          </View>
        </View>
        <Text style={styles.points}>{question.points} pts</Text>
      </View>

      {/* Question text */}
      <Text style={styles.questionText}>{question.text}</Text>

      {/* Question image (if present) */}
      {question.imageUrl && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: question.imageUrl }}
            style={styles.questionImage}
            resizeMode="contain"
          />
        </View>
      )}

      {/* Instruction for multi-select */}
      {isMultiSelect && (
        <Text style={styles.instruction}>
          Select all that apply
        </Text>
      )}

      {/* Answer options */}
      <View style={styles.optionsContainer}>
        {question.options.map((option, index) => {
          const state = getOptionState(option.id);
          const optionLabel = String.fromCharCode(65 + index); // A, B, C, D...

          return (
            <TouchableOpacity
              key={option.id}
              style={[styles.option, getOptionStyle(state)]}
              onPress={() => handleOptionPress(option.id)}
              disabled={isSubmitted}
              activeOpacity={0.7}
              accessibilityRole="radio"
              accessibilityState={{
                checked: selectedOptionIds.includes(option.id),
                disabled: isSubmitted,
              }}
              accessibilityLabel={`Option ${optionLabel}: ${option.text}`}
            >
              <View style={styles.optionContent}>
                <View style={styles.optionLabelContainer}>
                  <Text style={styles.optionLabel}>{optionLabel}</Text>
                </View>
                <Text style={styles.optionText}>{option.text}</Text>
              </View>
              <View style={styles.optionIcon}>
                {getOptionIcon(state)}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Hint section */}
      {question.hint && !isSubmitted && (
        <View style={styles.hintSection}>
          {!isHintVisible ? (
            <TouchableOpacity
              style={styles.hintButton}
              onPress={handleShowHint}
            >
              <Icon name="lightbulb" size={14} color={COLORS.warning.main} />
              <Text style={styles.hintButtonText}>Show Hint</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.hintContainer}>
              <Icon name="lightbulb" size={14} color={COLORS.warning.main} />
              <Text style={styles.hintText}>{question.hint}</Text>
            </View>
          )}
        </View>
      )}

      {/* Explanation section (shown after submission) */}
      {isSubmitted && (
        <View style={styles.explanationContainer}>
          <View style={styles.explanationHeader}>
            <Icon name="info-circle" size={16} color={COLORS.info.main} />
            <Text style={styles.explanationTitle}>Explanation</Text>
          </View>
          <Text style={styles.explanationText}>{question.explanation}</Text>
        </View>
      )}
    </View>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.neutral[0],
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  questionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questionNumber: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
    marginRight: SPACING.sm,
  },
  difficultyBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '600',
  },
  points: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.primary[500],
  },
  questionText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
    color: COLORS.neutral[900],
    lineHeight: 24,
    marginBottom: SPACING.md,
  },
  imageContainer: {
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  questionImage: {
    width: '100%',
    height: 200,
  },
  instruction: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
    fontStyle: 'italic',
    marginBottom: SPACING.sm,
  },
  optionsContainer: {
    marginBottom: SPACING.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.neutral[200],
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.neutral[0],
  },
  optionSelected: {
    borderColor: COLORS.primary[500],
    backgroundColor: COLORS.primary[50],
  },
  optionCorrect: {
    borderColor: COLORS.success.main,
    backgroundColor: COLORS.success.light,
  },
  optionIncorrect: {
    borderColor: COLORS.error.main,
    backgroundColor: COLORS.error.light,
  },
  optionMissed: {
    borderColor: COLORS.warning.main,
    backgroundColor: COLORS.warning.light,
  },
  optionContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionLabelContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  optionLabel: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.neutral[700],
  },
  optionText: {
    flex: 1,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[800],
  },
  optionIcon: {
    marginLeft: SPACING.sm,
  },
  hintSection: {
    marginBottom: SPACING.md,
  },
  hintButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hintButtonText: {
    marginLeft: SPACING.xs,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.warning.dark,
    fontWeight: '500',
  },
  hintContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.warning.light,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  hintText: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.warning.dark,
  },
  explanationContainer: {
    backgroundColor: COLORS.info.light,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  explanationTitle: {
    marginLeft: SPACING.xs,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.info.dark,
  },
  explanationText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.neutral[800],
    lineHeight: 20,
  },
});

export default QuizQuestion;
