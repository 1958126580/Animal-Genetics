/**
 * TopicCard Component
 *
 * Displays a learning topic with its progress, icon, and description.
 * Used in the topic listing screen to show available curriculum areas.
 *
 * @module components/learning/TopicCard
 * @description Topic display card with progress visualization
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Topic, ModuleProgress } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, SHADOWS } from '../../constants/theme';
import { getModulesByTopic } from '../../constants/curriculum';
import { formatDuration } from '../../utils/helpers';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Props interface for the TopicCard component.
 */
interface TopicCardProps {
  /** Topic data to display */
  topic: Topic;
  /** Progress data for modules in this topic */
  moduleProgress: Record<string, ModuleProgress>;
  /** Whether the topic is locked (prerequisites not met) */
  isLocked?: boolean;
  /** Press handler for topic selection */
  onPress: () => void;
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * TopicCard Component
 *
 * A visually rich card that displays topic information including:
 * - Topic icon and title
 * - Progress bar showing completion
 * - Module count and estimated time
 * - Lock state for prerequisite enforcement
 *
 * @param props - TopicCard configuration props
 * @returns Rendered topic card element
 *
 * @example
 * <TopicCard
 *   topic={mendelianGenetics}
 *   moduleProgress={userProgress}
 *   onPress={() => navigateToTopic(topic.id)}
 * />
 */
export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  moduleProgress,
  isLocked = false,
  onPress,
}) => {
  // Calculate topic progress
  const modules = getModulesByTopic(topic.id);
  const completedModules = modules.filter(
    m => moduleProgress[m.id]?.status === 'completed'
  ).length;
  const progressPercentage = modules.length > 0
    ? Math.round((completedModules / modules.length) * 100)
    : 0;

  // Determine card state
  const isCompleted = progressPercentage === 100;
  const isInProgress = progressPercentage > 0 && !isCompleted;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isLocked && styles.lockedContainer,
      ]}
      onPress={onPress}
      disabled={isLocked}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`${topic.title}${isLocked ? ', locked' : ''}`}
      accessibilityHint={isLocked ? 'Complete prerequisites to unlock' : 'Tap to view topic'}
    >
      {/* Color accent bar */}
      <View style={[styles.accentBar, { backgroundColor: topic.color }]} />

      {/* Card content */}
      <View style={styles.content}>
        {/* Header with icon and status */}
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: `${topic.color}20` }]}>
            {isLocked ? (
              <Icon name="lock" size={24} color={COLORS.neutral[400]} />
            ) : (
              <Icon name={topic.icon} size={24} color={topic.color} />
            )}
          </View>

          {/* Status badge */}
          {isCompleted && (
            <View style={styles.completedBadge}>
              <Icon name="check" size={10} color={COLORS.neutral[0]} />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}
          {isInProgress && (
            <View style={styles.inProgressBadge}>
              <Text style={styles.inProgressText}>In Progress</Text>
            </View>
          )}
        </View>

        {/* Title and description */}
        <Text style={[styles.title, isLocked && styles.lockedText]}>
          {topic.title}
        </Text>
        <Text
          style={[styles.description, isLocked && styles.lockedText]}
          numberOfLines={2}
        >
          {topic.description}
        </Text>

        {/* Progress bar (hidden when locked) */}
        {!isLocked && (
          <View style={styles.progressContainer}>
            <ProgressBar
              progress={progressPercentage}
              color={topic.color}
              size="small"
            />
          </View>
        )}

        {/* Footer with metadata */}
        <View style={styles.footer}>
          <View style={styles.metaItem}>
            <Icon name="book" size={12} color={COLORS.neutral[500]} />
            <Text style={styles.metaText}>
              {completedModules}/{modules.length} modules
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Icon name="clock" size={12} color={COLORS.neutral[500]} />
            <Text style={styles.metaText}>
              {formatDuration(topic.estimatedHours * 60)}
            </Text>
          </View>
        </View>

        {/* Lock overlay message */}
        {isLocked && (
          <View style={styles.lockMessage}>
            <Icon name="info-circle" size={12} color={COLORS.neutral[500]} />
            <Text style={styles.lockText}>
              Complete prerequisites to unlock
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.neutral[0],
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    flexDirection: 'row',
    ...SHADOWS.md,
  },
  lockedContainer: {
    opacity: 0.7,
  },
  accentBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success.main,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  completedText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.neutral[0],
    marginLeft: 4,
  },
  inProgressBadge: {
    backgroundColor: COLORS.primary[100],
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  inProgressText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary[600],
  },
  title: {
    fontSize: TYPOGRAPHY.h3.fontSize,
    fontWeight: TYPOGRAPHY.h3.fontWeight,
    color: COLORS.neutral[900],
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.neutral[600],
    lineHeight: 20,
  },
  lockedText: {
    color: COLORS.neutral[400],
  },
  progressContainer: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  metaText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[500],
    marginLeft: SPACING.xs,
  },
  lockMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral[200],
  },
  lockText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[500],
    marginLeft: SPACING.xs,
    fontStyle: 'italic',
  },
});

export default TopicCard;
