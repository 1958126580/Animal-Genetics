/**
 * Button Component
 *
 * A versatile button component with multiple variants, sizes, and states.
 * Supports loading states, icons, and full customization.
 *
 * @module components/common/Button
 * @description Reusable button component with consistent styling
 */

import React, { useCallback } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, LAYOUT } from '../../constants/theme';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Visual variant of the button.
 * - primary: Main action button with solid background
 * - secondary: Secondary action with outline style
 * - ghost: Text-only button without background
 * - danger: Destructive action button (red)
 * - success: Positive action button (green)
 */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';

/**
 * Size presets for the button.
 * - small: Compact button for tight spaces
 * - medium: Default size for most use cases
 * - large: Prominent button for primary actions
 */
type ButtonSize = 'small' | 'medium' | 'large';

/**
 * Props interface for the Button component.
 */
interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  /** Button text content */
  title: string;
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Size preset */
  size?: ButtonSize;
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state shows spinner and disables interaction */
  loading?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Icon name (FontAwesome5) to show before text */
  leftIcon?: string;
  /** Icon name (FontAwesome5) to show after text */
  rightIcon?: string;
  /** Custom container style */
  style?: ViewStyle;
  /** Custom text style */
  textStyle?: TextStyle;
  /** Press handler */
  onPress?: () => void;
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * Button Component
 *
 * A flexible button component that adapts to various use cases throughout
 * the application. Provides visual feedback and accessibility features.
 *
 * @param props - Button configuration props
 * @returns Rendered button element
 *
 * @example
 * // Primary action button
 * <Button title="Start Learning" onPress={handleStart} />
 *
 * @example
 * // Loading button
 * <Button title="Saving..." loading={true} />
 *
 * @example
 * // Button with icon
 * <Button title="Next" rightIcon="arrow-right" />
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  onPress,
  ...rest
}) => {
  // Determine if button should be interactive
  const isDisabled = disabled || loading;

  // Get styles based on variant and size
  const containerStyles = [
    styles.base,
    styles[variant],
    styles[`${size}Size`],
    fullWidth && styles.fullWidth,
    isDisabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    isDisabled && styles.disabledText,
    textStyle,
  ];

  // Icon size based on button size
  const iconSize = size === 'small' ? 12 : size === 'large' ? 18 : 14;

  // Icon color based on variant
  const getIconColor = useCallback(() => {
    if (isDisabled) return COLORS.neutral[500];
    if (variant === 'secondary' || variant === 'ghost') return COLORS.primary[500];
    return COLORS.neutral[0];
  }, [variant, isDisabled]);

  return (
    <TouchableOpacity
      style={containerStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      accessibilityLabel={title}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? COLORS.neutral[0] : COLORS.primary[500]}
        />
      ) : (
        <View style={styles.content}>
          {leftIcon && (
            <Icon
              name={leftIcon}
              size={iconSize}
              color={getIconColor()}
              style={styles.leftIcon}
            />
          )}
          <Text style={textStyles}>{title}</Text>
          {rightIcon && (
            <Icon
              name={rightIcon}
              size={iconSize}
              color={getIconColor()}
              style={styles.rightIcon}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  // Base styles
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  // Content container
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Variant styles
  primary: {
    backgroundColor: COLORS.primary[500],
    borderColor: COLORS.primary[500],
  },
  secondary: {
    backgroundColor: 'transparent',
    borderColor: COLORS.primary[500],
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  danger: {
    backgroundColor: COLORS.error.main,
    borderColor: COLORS.error.main,
  },
  success: {
    backgroundColor: COLORS.success.main,
    borderColor: COLORS.success.main,
  },

  // Size styles
  smallSize: {
    height: 32,
    paddingHorizontal: SPACING.sm,
  },
  mediumSize: {
    height: LAYOUT.buttonHeight,
    paddingHorizontal: SPACING.lg,
  },
  largeSize: {
    height: 56,
    paddingHorizontal: SPACING.xl,
  },

  // Full width
  fullWidth: {
    width: '100%',
  },

  // Disabled state
  disabled: {
    backgroundColor: COLORS.neutral[200],
    borderColor: COLORS.neutral[200],
    opacity: 0.7,
  },

  // Text base style
  text: {
    fontWeight: TYPOGRAPHY.button.fontWeight,
    textAlign: 'center',
  },

  // Text variant styles
  primaryText: {
    color: COLORS.neutral[0],
  },
  secondaryText: {
    color: COLORS.primary[500],
  },
  ghostText: {
    color: COLORS.primary[500],
  },
  dangerText: {
    color: COLORS.neutral[0],
  },
  successText: {
    color: COLORS.neutral[0],
  },

  // Text size styles
  smallText: {
    fontSize: 12,
  },
  mediumText: {
    fontSize: TYPOGRAPHY.button.fontSize,
  },
  largeText: {
    fontSize: 18,
  },

  // Disabled text
  disabledText: {
    color: COLORS.neutral[500],
  },

  // Icon spacing
  leftIcon: {
    marginRight: SPACING.xs,
  },
  rightIcon: {
    marginLeft: SPACING.xs,
  },
});

export default Button;
