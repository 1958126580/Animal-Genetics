/**
 * Application Navigation Configuration
 *
 * This module defines the navigation structure for the Animal Genetics app.
 * Uses React Navigation with a combination of stack and tab navigators.
 *
 * @module navigation/AppNavigator
 * @description Main navigation structure with tab and stack navigators
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome5';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

// Import types
import {
  RootStackParamList,
  MainTabParamList,
  LearnStackParamList,
} from '../types';

// ============================================================================
// NAVIGATOR INSTANCES
// ============================================================================

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const LearnStack = createNativeStackNavigator<LearnStackParamList>();

// ============================================================================
// PLACEHOLDER SCREENS (would be replaced with actual screens)
// ============================================================================

/**
 * Placeholder component for screens under development.
 */
const PlaceholderScreen: React.FC<{ title: string }> = ({ title }) => (
  <View style={styles.placeholder}>
    <Icon name="tools" size={48} color={COLORS.neutral[400]} />
  </View>
);

// ============================================================================
// LEARN STACK NAVIGATOR
// ============================================================================

/**
 * Learn Stack Navigator
 *
 * Handles navigation within the learning section including:
 * - Topic listing
 * - Module details
 * - Lesson views
 * - Quiz screens
 */
const LearnNavigator: React.FC = () => {
  return (
    <LearnStack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: COLORS.neutral[0],
        },
        headerTintColor: COLORS.neutral[900],
        headerTitleStyle: {
          fontWeight: TYPOGRAPHY.h3.fontWeight as any,
          fontSize: TYPOGRAPHY.h3.fontSize,
        },
        headerShadowVisible: false,
      }}
    >
      <LearnStack.Screen
        name="TopicList"
        component={() => <PlaceholderScreen title="Topics" />}
        options={{ title: 'Topics' }}
      />
      <LearnStack.Screen
        name="TopicDetail"
        component={() => <PlaceholderScreen title="Topic" />}
        options={{ title: 'Topic' }}
      />
      <LearnStack.Screen
        name="ModuleDetail"
        component={() => <PlaceholderScreen title="Module" />}
        options={{ title: 'Module' }}
      />
      <LearnStack.Screen
        name="LessonView"
        component={() => <PlaceholderScreen title="Lesson" />}
        options={{ title: 'Lesson' }}
      />
      <LearnStack.Screen
        name="QuizView"
        component={() => <PlaceholderScreen title="Quiz" />}
        options={{ title: 'Quiz' }}
      />
      <LearnStack.Screen
        name="QuizResult"
        component={() => <PlaceholderScreen title="Results" />}
        options={{ title: 'Quiz Results' }}
      />
    </LearnStack.Navigator>
  );
};

// ============================================================================
// MAIN TAB NAVIGATOR
// ============================================================================

/**
 * Tab Bar Icon Component
 *
 * Renders the icon for a tab bar item with focus state.
 */
const TabBarIcon: React.FC<{
  name: string;
  focused: boolean;
  color: string;
}> = ({ name, focused, color }) => (
  <Icon name={name} size={22} color={color} solid={focused} />
);

/**
 * Main Tab Navigator
 *
 * Bottom tab navigation for the main sections:
 * - Home (Dashboard)
 * - Learn (Curriculum)
 * - Progress (Analytics)
 * - Chat (AI Assistant)
 * - Profile (Settings)
 */
const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary[500],
        tabBarInactiveTintColor: COLORS.neutral[500],
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon name="home" focused={focused} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Learn"
        component={LearnNavigator}
        options={{
          tabBarLabel: 'Learn',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon name="book-open" focused={focused} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Progress"
        component={() => <PlaceholderScreen title="Progress" />}
        options={{
          tabBarLabel: 'Progress',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon name="chart-bar" focused={focused} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          tabBarLabel: 'AI Chat',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon name="robot" focused={focused} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={() => <PlaceholderScreen title="Profile" />}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <TabBarIcon name="user" focused={focused} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// ============================================================================
// ROOT NAVIGATOR
// ============================================================================

/**
 * AppNavigator Component
 *
 * The root navigation container that wraps all navigation structure.
 * Handles:
 * - Authentication flow
 * - Onboarding flow
 * - Main app navigation
 *
 * @returns Navigation container with complete app structure
 */
export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <RootStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <RootStack.Screen name="Main" component={MainTabNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.neutral[0],
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral[200],
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.sm,
    height: 64,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.neutral[50],
  },
});

export default AppNavigator;
