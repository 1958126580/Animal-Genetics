/**
 * ProgressBar Component
 *
 * A visual progress indicator that displays completion percentage.
 * Supports animated transitions and custom colors for various contexts.
 *
 * @module components/common/ProgressBar
 * @description Animated progress bar with customizable styling
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ViewStyle,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/theme';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Size presets for the progress bar.
 */
type ProgressBarSize = 'small' | 'medium' | 'large';

/**
 * Props interface for the ProgressBar component.
 */
interface ProgressBarProps {
  /** Progress value (0-100) */
  progress: number;
  /** Size preset */
  size?: ProgressBarSize;
  /** Fill color for the progress portion */
  color?: string;
  /** Background color for the track */
  backgroundColor?: string;
  /** Whether to show percentage label */
  showLabel?: boolean;
  /** Custom label text (overrides percentage) */
  label?: string;
  /** Whether to animate progress changes */
  animated?: boolean;
  /** Animation duration in milliseconds */
  animationDuration?: number;
  /** Custom container style */
  style?: ViewStyle;
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * ProgressBar Component
 *
 * Displays a horizontal progress bar with optional animation and labeling.
 * Commonly used for showing learning progress, quiz completion, and XP tracking.
 *
 * @param props - ProgressBar configuration props
 * @returns Rendered progress bar element
 *
 * @example
 * // Basic progress bar
 * <ProgressBar progress={75} />
 *
 * @example
 * // Custom styled progress bar
 * <ProgressBar
 *   progress={45}
 *   color={COLORS.success.main}
 *   showLabel
 *   size="large"
 * />
 *
 * @example
 * // Animated progress bar
 * <ProgressBar
 *   progress={newProgress}
 *   animated
 *   animationDuration={500}
 * />
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  size = 'medium',
  color = COLORS.primary[500],
  backgroundColor = COLORS.neutral[200],
  showLabel = false,
  label,
  animated = true,
  animationDuration = 300,
  style,
}) => {
  // Clamp progress value between 0 and 100
  const clampedProgress = Math.min(100, Math.max(0, progress));

  // Animation value reference
  const animatedWidth = useRef(new Animated.Value(0)).current;

  // Animate progress changes
  useEffect(() => {
    if (animated) {
      Animated.timing(animatedWidth, {
        toValue: clampedProgress,
        duration: animationDuration,
        useNativeDriver: false,
      }).start();
    } else {
      animatedWidth.setValue(clampedProgress);
    }
  }, [clampedProgress, animated, animationDuration, animatedWidth]);

  // Get height based on size
  const getHeight = (): number => {
    switch (size) {
      case 'small':
        return 4;
      case 'large':
        return 12;
      default:
        return 8;
    }
  };

  // Interpolate animated width to percentage string
  const animatedWidthStyle = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, style]}>
      {/* Progress track */}
      <View
        style={[
          styles.track,
          {
            height: getHeight(),
            backgroundColor,
          },
        ]}
      >
        {/* Progress fill */}
        <Animated.View
          style={[
            styles.fill,
            {
              width: animatedWidthStyle,
              backgroundColor: color,
            },
          ]}
        />
      </View>

      {/* Optional label */}
      {showLabel && (
        <Text style={styles.label}>
          {label ?? `${Math.round(clampedProgress)}%`}
        </Text>
      )}
    </View>
  );
};

// ============================================================================
// CIRCULAR PROGRESS VARIANT
// ============================================================================

/**
 * Props interface for the CircularProgress component.
 */
interface CircularProgressProps {
  /** Progress value (0-100) */
  progress: number;
  /** Size of the circular progress in pixels */
  size?: number;
  /** Stroke width of the progress ring */
  strokeWidth?: number;
  /** Progress ring color */
  color?: string;
  /** Background ring color */
  backgroundColor?: string;
  /** Whether to show percentage in center */
  showLabel?: boolean;
  /** Custom center content */
  children?: React.ReactNode;
}

/**
 * CircularProgress Component
 *
 * A circular progress indicator using SVG-like rendering.
 * Useful for compact progress displays and achievements.
 *
 * @param props - CircularProgress configuration props
 * @returns Rendered circular progress element
 *
 * @example
 * <CircularProgress progress={65} size={80} showLabel />
 */
export const CircularProgress: React.FC<CircularProgressProps> = ({
  progress,
  size = 60,
  strokeWidth = 6,
  color = COLORS.primary[500],
  backgroundColor = COLORS.neutral[200],
  showLabel = false,
  children,
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;

  return (
    <View style={[circularStyles.container, { width: size, height: size }]}>
      {/* Background circle */}
      <View
        style={[
          circularStyles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: backgroundColor,
          },
        ]}
      />

      {/* Progress arc - simulated with border */}
      <View
        style={[
          circularStyles.progressContainer,
          { width: size, height: size },
        ]}
      >
        <View
          style={[
            circularStyles.progress,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: strokeWidth,
              borderColor: color,
              borderRightColor: 'transparent',
              borderBottomColor: clampedProgress > 50 ? color : 'transparent',
              transform: [{ rotate: `${(clampedProgress / 100) * 360 - 90}deg` }],
            },
          ]}
        />
      </View>

      {/* Center content */}
      <View style={circularStyles.centerContent}>
        {children || (showLabel && (
          <Text style={[circularStyles.label, { fontSize: size * 0.25 }]}>
            {Math.round(clampedProgress)}%
          </Text>
        ))}
      </View>
    </View>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    width: '100%',
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.full,
  },
  label: {
    marginTop: SPACING.xs,
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
    textAlign: 'right',
  },
});

const circularStyles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
  },
  progressContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progress: {
    position: 'absolute',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontWeight: '600',
    color: COLORS.neutral[800],
  },
});

export default ProgressBar;
