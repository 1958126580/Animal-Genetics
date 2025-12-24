/**
 * Theme Constants for Animal Genetics Learning App
 *
 * This module defines the visual design system including colors, spacing,
 * typography, and other design tokens. It supports both light and dark themes
 * to ensure comfortable viewing in any environment.
 *
 * @module constants/theme
 * @description Design system tokens and theme configuration
 */

import { Theme } from '../types';

// ============================================================================
// COLOR PALETTE
// ============================================================================

/**
 * Core brand colors used throughout the application.
 * These colors are carefully selected for accessibility and visual harmony.
 */
export const COLORS = {
  // Primary brand colors (DNA helix inspired blue-green)
  primary: {
    50: '#E8F5F3',
    100: '#B9E4DE',
    200: '#8AD3C9',
    300: '#5BC2B4',
    400: '#2CB19F',
    500: '#1A9A87', // Main primary color
    600: '#157B6C',
    700: '#105C51',
    800: '#0B3D36',
    900: '#061F1B',
  },

  // Secondary accent colors (Genetic purple)
  secondary: {
    50: '#F3E8F5',
    100: '#DEB9E4',
    200: '#C98AD3',
    300: '#B45BC2',
    400: '#9F2CB1',
    500: '#871A9A', // Main secondary color
    600: '#6C157B',
    700: '#51105C',
    800: '#360B3D',
    900: '#1B061F',
  },

  // Semantic colors for feedback and status
  success: {
    light: '#D4EDDA',
    main: '#28A745',
    dark: '#1E7E34',
  },
  warning: {
    light: '#FFF3CD',
    main: '#FFC107',
    dark: '#D39E00',
  },
  error: {
    light: '#F8D7DA',
    main: '#DC3545',
    dark: '#C82333',
  },
  info: {
    light: '#D1ECF1',
    main: '#17A2B8',
    dark: '#117A8B',
  },

  // Neutral grays for text and backgrounds
  neutral: {
    0: '#FFFFFF',
    50: '#F8F9FA',
    100: '#F1F3F5',
    200: '#E9ECEF',
    300: '#DEE2E6',
    400: '#CED4DA',
    500: '#ADB5BD',
    600: '#6C757D',
    700: '#495057',
    800: '#343A40',
    900: '#212529',
    1000: '#000000',
  },

  // Topic-specific colors for visual distinction
  topics: {
    mendelianGenetics: '#3498DB',
    molecularGenetics: '#9B59B6',
    populationGenetics: '#E74C3C',
    quantitativeGenetics: '#2ECC71',
    genomics: '#F39C12',
    animalBreeding: '#1ABC9C',
    geneticDiseases: '#E91E63',
    biotechnology: '#00BCD4',
  },

  // Achievement rarity colors
  rarity: {
    common: '#ADB5BD',
    uncommon: '#28A745',
    rare: '#007BFF',
    epic: '#6F42C1',
    legendary: '#FFC107',
  },
} as const;

// ============================================================================
// SPACING SYSTEM
// ============================================================================

/**
 * Consistent spacing scale based on 4px base unit.
 * Use these values for margins, padding, and gaps.
 */
export const SPACING = {
  /** 4px - Minimal spacing for tight elements */
  xs: 4,
  /** 8px - Small spacing for related elements */
  sm: 8,
  /** 16px - Medium spacing for standard gaps */
  md: 16,
  /** 24px - Large spacing for section separation */
  lg: 24,
  /** 32px - Extra large spacing for major sections */
  xl: 32,
  /** 48px - Maximum spacing for screen-level layout */
  xxl: 48,
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

/**
 * Typography scale for consistent text styling.
 * Based on a modular scale with 1.25 ratio.
 */
export const TYPOGRAPHY = {
  /** Hero text - 32px */
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  /** Page title - 24px */
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: -0.25,
  },
  /** Section header - 20px */
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0,
  },
  /** Subsection header - 18px */
  h4: {
    fontSize: 18,
    fontWeight: '500' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  /** Body text - 16px */
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  /** Body text small - 14px */
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  /** Caption text - 12px */
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.25,
  },
  /** Button text - 16px */
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  /** Label text - 14px */
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
} as const;

// ============================================================================
// BORDER RADIUS
// ============================================================================

/**
 * Border radius scale for consistent rounded corners.
 */
export const BORDER_RADIUS = {
  /** 4px - Subtle rounding */
  sm: 4,
  /** 8px - Standard rounding */
  md: 8,
  /** 12px - Prominent rounding */
  lg: 12,
  /** 16px - Large rounding */
  xl: 16,
  /** 9999px - Full circle/pill shape */
  full: 9999,
} as const;

// ============================================================================
// SHADOWS
// ============================================================================

/**
 * Shadow styles for elevation and depth.
 * Provides consistent shadow styling across the app.
 */
export const SHADOWS = {
  /** Subtle shadow for cards and surfaces */
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  /** Medium shadow for elevated elements */
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  /** Large shadow for modals and overlays */
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  /** Extra large shadow for floating elements */
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ============================================================================
// THEME CONFIGURATIONS
// ============================================================================

/**
 * Light theme configuration.
 * Default theme with bright, clean appearance.
 */
export const lightTheme: Theme = {
  isDark: false,
  colors: {
    primary: COLORS.primary[500],
    secondary: COLORS.secondary[500],
    background: COLORS.neutral[50],
    surface: COLORS.neutral[0],
    text: COLORS.neutral[900],
    textSecondary: COLORS.neutral[600],
    border: COLORS.neutral[200],
    error: COLORS.error.main,
    success: COLORS.success.main,
    warning: COLORS.warning.main,
    info: COLORS.info.main,
  },
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  typography: {
    h1: { fontSize: TYPOGRAPHY.h1.fontSize, fontWeight: TYPOGRAPHY.h1.fontWeight },
    h2: { fontSize: TYPOGRAPHY.h2.fontSize, fontWeight: TYPOGRAPHY.h2.fontWeight },
    h3: { fontSize: TYPOGRAPHY.h3.fontSize, fontWeight: TYPOGRAPHY.h3.fontWeight },
    body: { fontSize: TYPOGRAPHY.body.fontSize, fontWeight: TYPOGRAPHY.body.fontWeight },
    caption: { fontSize: TYPOGRAPHY.caption.fontSize, fontWeight: TYPOGRAPHY.caption.fontWeight },
  },
};

/**
 * Dark theme configuration.
 * Optimized for low-light environments with reduced eye strain.
 */
export const darkTheme: Theme = {
  isDark: true,
  colors: {
    primary: COLORS.primary[400],
    secondary: COLORS.secondary[400],
    background: COLORS.neutral[900],
    surface: COLORS.neutral[800],
    text: COLORS.neutral[50],
    textSecondary: COLORS.neutral[400],
    border: COLORS.neutral[700],
    error: COLORS.error.light,
    success: COLORS.success.light,
    warning: COLORS.warning.light,
    info: COLORS.info.light,
  },
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  typography: {
    h1: { fontSize: TYPOGRAPHY.h1.fontSize, fontWeight: TYPOGRAPHY.h1.fontWeight },
    h2: { fontSize: TYPOGRAPHY.h2.fontSize, fontWeight: TYPOGRAPHY.h2.fontWeight },
    h3: { fontSize: TYPOGRAPHY.h3.fontSize, fontWeight: TYPOGRAPHY.h3.fontWeight },
    body: { fontSize: TYPOGRAPHY.body.fontSize, fontWeight: TYPOGRAPHY.body.fontWeight },
    caption: { fontSize: TYPOGRAPHY.caption.fontSize, fontWeight: TYPOGRAPHY.caption.fontWeight },
  },
};

// ============================================================================
// ANIMATION CONSTANTS
// ============================================================================

/**
 * Animation duration presets for consistent motion design.
 * Based on Material Design motion guidelines.
 */
export const ANIMATION = {
  /** 100ms - Quick micro-interactions */
  fast: 100,
  /** 200ms - Standard transitions */
  normal: 200,
  /** 300ms - Emphasized transitions */
  slow: 300,
  /** 500ms - Major layout changes */
  slower: 500,
} as const;

/**
 * Easing curves for natural motion.
 */
export const EASING = {
  /** Standard easing for most animations */
  standard: [0.4, 0.0, 0.2, 1],
  /** Deceleration for entering elements */
  decelerate: [0.0, 0.0, 0.2, 1],
  /** Acceleration for exiting elements */
  accelerate: [0.4, 0.0, 1, 1],
  /** Sharp for quick, snappy animations */
  sharp: [0.4, 0.0, 0.6, 1],
} as const;

// ============================================================================
// LAYOUT CONSTANTS
// ============================================================================

/**
 * Layout constants for consistent screen structure.
 */
export const LAYOUT = {
  /** Maximum content width for tablets */
  maxContentWidth: 600,
  /** Standard header height */
  headerHeight: 56,
  /** Tab bar height */
  tabBarHeight: 64,
  /** Bottom safe area padding */
  bottomSafeArea: 34,
  /** Card minimum height */
  cardMinHeight: 80,
  /** Button height */
  buttonHeight: 48,
  /** Input height */
  inputHeight: 48,
  /** Icon sizes */
  iconSize: {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
  },
  /** Avatar sizes */
  avatarSize: {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  },
} as const;
