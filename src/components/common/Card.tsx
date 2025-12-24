/**
 * Card Component
 *
 * A versatile card component for displaying content in a contained,
 * elevated surface. Supports various configurations for different
 * content types throughout the application.
 *
 * @module components/common/Card
 * @description Reusable card container with consistent styling
 */

import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TouchableOpacityProps,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Elevation level for the card shadow.
 * Higher elevation creates more prominent shadow.
 */
type CardElevation = 'none' | 'low' | 'medium' | 'high';

/**
 * Props interface for the Card component.
 */
interface CardProps {
  /** Child elements to render inside the card */
  children: React.ReactNode;
  /** Optional press handler (makes card touchable) */
  onPress?: () => void;
  /** Custom container style */
  style?: ViewStyle;
  /** Padding inside the card */
  padding?: 'none' | 'small' | 'medium' | 'large';
  /** Shadow elevation level */
  elevation?: CardElevation;
  /** Border color (optional) */
  borderColor?: string;
  /** Background color override */
  backgroundColor?: string;
  /** Additional TouchableOpacity props when onPress is provided */
  touchableProps?: Omit<TouchableOpacityProps, 'onPress' | 'style'>;
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * Card Component
 *
 * A flexible container component that provides consistent styling for
 * grouped content. Automatically becomes touchable when onPress is provided.
 *
 * @param props - Card configuration props
 * @returns Rendered card element
 *
 * @example
 * // Basic card
 * <Card>
 *   <Text>Card content</Text>
 * </Card>
 *
 * @example
 * // Touchable card
 * <Card onPress={handlePress} elevation="medium">
 *   <Text>Tap me!</Text>
 * </Card>
 *
 * @example
 * // Custom styled card
 * <Card
 *   padding="large"
 *   borderColor={COLORS.primary[500]}
 *   style={{ marginBottom: 16 }}
 * >
 *   <Text>Featured content</Text>
 * </Card>
 */
export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  style,
  padding = 'medium',
  elevation = 'low',
  borderColor,
  backgroundColor,
  touchableProps,
}) => {
  // Build style array based on props
  const cardStyles = [
    styles.base,
    styles[`padding_${padding}`],
    elevation !== 'none' && styles[`elevation_${elevation}`],
    borderColor && { borderWidth: 1, borderColor },
    backgroundColor && { backgroundColor },
    style,
  ];

  // Render as TouchableOpacity if onPress is provided
  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyles}
        onPress={onPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        {...touchableProps}
      >
        {children}
      </TouchableOpacity>
    );
  }

  // Render as View if not interactive
  return <View style={cardStyles}>{children}</View>;
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  // Base card styles
  base: {
    backgroundColor: COLORS.neutral[0],
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },

  // Padding variations
  padding_none: {
    padding: 0,
  },
  padding_small: {
    padding: SPACING.sm,
  },
  padding_medium: {
    padding: SPACING.md,
  },
  padding_large: {
    padding: SPACING.lg,
  },

  // Elevation variations (shadow)
  elevation_low: {
    ...SHADOWS.sm,
  },
  elevation_medium: {
    ...SHADOWS.md,
  },
  elevation_high: {
    ...SHADOWS.lg,
  },
});

export default Card;
