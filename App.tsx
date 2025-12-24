/**
 * Animal Genetics Learning App - Main Entry Point
 *
 * This is the root component of the Animal Genetics mobile learning application.
 * It initializes the app, loads persisted data, and renders the navigation structure.
 *
 * @module App
 * @description Root application component with initialization logic
 */

import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/FontAwesome5';

// Import store and navigation
import { useStore } from './src/store/useStore';
import { AppNavigator } from './src/navigation/AppNavigator';
import { COLORS, SPACING, TYPOGRAPHY } from './src/constants/theme';

// ============================================================================
// LOADING SCREEN COMPONENT
// ============================================================================

/**
 * LoadingScreen Component
 *
 * Displays a branded loading screen while the app initializes.
 * Shows the app logo, name, and loading indicator.
 */
const LoadingScreen: React.FC = () => (
  <View style={styles.loadingContainer}>
    {/* App Icon */}
    <View style={styles.iconContainer}>
      <Icon name="dna" size={64} color={COLORS.neutral[0]} />
    </View>

    {/* App Name */}
    <Text style={styles.appName}>Animal Genetics</Text>
    <Text style={styles.appTagline}>AI-Powered Learning</Text>

    {/* Loading Indicator */}
    <ActivityIndicator
      size="large"
      color={COLORS.primary[500]}
      style={styles.loader}
    />
    <Text style={styles.loadingText}>Loading your learning journey...</Text>
  </View>
);

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

/**
 * App Component
 *
 * The main application component that:
 * 1. Loads persisted user data on startup
 * 2. Initializes default user if none exists
 * 3. Renders the navigation structure
 * 4. Manages dark/light theme
 *
 * @returns Rendered application
 */
const App: React.FC = () => {
  // Access store state and actions
  const isLoading = useStore(state => state.isLoading);
  const isDarkMode = useStore(state => state.isDarkMode);
  const user = useStore(state => state.user);
  const loadPersistedData = useStore(state => state.loadPersistedData);
  const initializeUser = useStore(state => state.initializeUser);

  // Local loading state for initialization
  const [isInitializing, setIsInitializing] = useState(true);

  /**
   * Initialize the application on mount.
   * Loads persisted data and creates default user if needed.
   */
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Load any persisted data from storage
        await loadPersistedData();

        // If no user exists, create a default user for demo
        // In production, this would show an onboarding/login screen
        const currentUser = useStore.getState().user;
        if (!currentUser) {
          await initializeUser({
            email: 'student@university.edu',
            displayName: 'Student',
            institution: 'University',
            academicYear: 2,
            preferredDifficulty: 'beginner',
            preferences: {
              dailyReminders: true,
              preferredStudyTime: '09:00',
              dailyGoalMinutes: 30,
              soundEnabled: true,
              hapticEnabled: true,
              darkMode: false,
              fontScale: 1.0,
              topicsOfInterest: ['topic-mendelian', 'topic-molecular'],
            },
          });
        }
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, [loadPersistedData, initializeUser]);

  // Show loading screen while initializing
  if (isLoading || isInitializing) {
    return (
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.primary[600]}
        />
        <LoadingScreen />
      </SafeAreaProvider>
    );
  }

  // Render main app
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={isDarkMode ? COLORS.neutral[900] : COLORS.neutral[0]}
        />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.neutral[50],
    padding: SPACING.xl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: COLORS.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    shadowColor: COLORS.primary[600],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: TYPOGRAPHY.h1.fontSize,
    fontWeight: TYPOGRAPHY.h1.fontWeight,
    color: COLORS.neutral[900],
    marginBottom: SPACING.xs,
  },
  appTagline: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[600],
    marginBottom: SPACING.xl,
  },
  loader: {
    marginTop: SPACING.lg,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.neutral[500],
  },
});

export default App;
