/**
 * HomeScreen Component
 *
 * The main dashboard screen of the Animal Genetics learning app.
 * Displays user progress, recommendations, daily goals, and quick actions.
 *
 * @module screens/HomeScreen
 * @description Main dashboard with personalized learning overview
 */

import React, { useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useStore } from '../store/useStore';
import { Card } from '../components/common/Card';
import { ProgressBar, CircularProgress } from '../components/common/ProgressBar';
import { Button } from '../components/common/Button';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, SHADOWS } from '../constants/theme';
import { TOPICS, MODULES, getModuleById, getLessonById } from '../constants/curriculum';
import { generateRecommendations } from '../services/AIService';
import {
  formatXP,
  getXPProgress,
  formatDuration,
  calculatePercentage,
} from '../utils/helpers';
import { LearningRecommendation } from '../types';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface HomeScreenProps {
  navigation: any; // Using any for navigation prop temporarily
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * HomeScreen Component
 *
 * Provides a personalized dashboard showing:
 * - User profile summary and XP level
 * - Daily study progress and streak
 * - AI-powered learning recommendations
 * - Quick access to continue learning
 * - Achievement highlights
 *
 * @param props - Navigation props
 * @returns Rendered home screen element
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  // Access global state
  const user = useStore(state => state.user);
  const moduleProgress = useStore(state => state.moduleProgress);
  const knowledgeState = useStore(state => state.knowledgeState);
  const recommendations = useStore(state => state.recommendations);
  const updateRecommendations = useStore(state => state.updateRecommendations);
  const startStudySession = useStore(state => state.startStudySession);

  const [refreshing, setRefreshing] = React.useState(false);

  // Calculate overall curriculum progress
  const curriculumProgress = useMemo(() => {
    const completedModules = Object.values(moduleProgress).filter(
      p => p.status === 'completed'
    ).length;
    return calculatePercentage(completedModules, MODULES.length);
  }, [moduleProgress]);

  // Calculate XP progress to next level
  const xpProgress = useMemo(() => {
    return getXPProgress(user?.stats.totalXP || 0);
  }, [user?.stats.totalXP]);

  // Daily goal progress
  const dailyProgress = useMemo(() => {
    const todayStudyTime = user?.stats.weeklyProgress?.[0]?.minutesStudied || 0;
    const dailyGoal = user?.preferences.dailyGoalMinutes || 30;
    return {
      current: todayStudyTime,
      goal: dailyGoal,
      percentage: calculatePercentage(todayStudyTime, dailyGoal),
    };
  }, [user]);

  // Generate personalized recommendations
  useEffect(() => {
    if (user) {
      const newRecommendations = generateRecommendations(
        user,
        moduleProgress,
        knowledgeState
      );
      updateRecommendations(newRecommendations);
    }
  }, [user, moduleProgress, knowledgeState, updateRecommendations]);

  /**
   * Handles pull-to-refresh action.
   */
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    if (user) {
      const newRecommendations = generateRecommendations(
        user,
        moduleProgress,
        knowledgeState
      );
      updateRecommendations(newRecommendations);
    }
    setRefreshing(false);
  }, [user, moduleProgress, knowledgeState, updateRecommendations]);

  /**
   * Handles navigation to a recommended item.
   */
  const handleRecommendationPress = useCallback((recommendation: LearningRecommendation) => {
    startStudySession();
    if (recommendation.contentType === 'module') {
      navigation.navigate('Learn', {
        screen: 'ModuleDetail',
        params: { moduleId: recommendation.contentId },
      });
    } else if (recommendation.contentType === 'lesson') {
      navigation.navigate('Learn', {
        screen: 'LessonView',
        params: { lessonId: recommendation.contentId },
      });
    } else if (recommendation.contentType === 'quiz') {
      navigation.navigate('Learn', {
        screen: 'QuizView',
        params: { quizId: recommendation.contentId },
      });
    }
  }, [navigation, startStudySession]);

  /**
   * Renders the greeting based on time of day.
   */
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  /**
   * Renders a recommendation card.
   */
  const renderRecommendationCard = (recommendation: LearningRecommendation) => {
    const getIcon = () => {
      switch (recommendation.type) {
        case 'next_lesson': return 'play-circle';
        case 'review': return 'redo';
        case 'challenge': return 'trophy';
        case 'weak_area': return 'exclamation-triangle';
        case 'related_topic': return 'link';
        default: return 'book';
      }
    };

    const getColor = () => {
      switch (recommendation.type) {
        case 'challenge': return COLORS.warning.main;
        case 'weak_area': return COLORS.error.main;
        case 'review': return COLORS.info.main;
        default: return COLORS.primary[500];
      }
    };

    return (
      <Card
        key={recommendation.id}
        onPress={() => handleRecommendationPress(recommendation)}
        style={styles.recommendationCard}
        padding="medium"
        elevation="low"
      >
        <View style={styles.recommendationContent}>
          <View style={[styles.recommendationIcon, { backgroundColor: `${getColor()}20` }]}>
            <Icon name={getIcon()} size={20} color={getColor()} />
          </View>
          <View style={styles.recommendationText}>
            <Text style={styles.recommendationTitle} numberOfLines={1}>
              {recommendation.title}
            </Text>
            <Text style={styles.recommendationReason} numberOfLines={2}>
              {recommendation.reason}
            </Text>
          </View>
          <Icon name="chevron-right" size={16} color={COLORS.neutral[400]} />
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary[500]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.displayName || 'Student'}</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>
                {user?.displayName?.[0]?.toUpperCase() || 'S'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Streak and Level Card */}
        <Card style={styles.statsCard} padding="medium" elevation="medium">
          <View style={styles.statsRow}>
            {/* Level Progress */}
            <View style={styles.statItem}>
              <CircularProgress
                progress={xpProgress.percentage}
                size={70}
                color={COLORS.primary[500]}
              >
                <Text style={styles.levelNumber}>{user?.stats.level || 1}</Text>
              </CircularProgress>
              <Text style={styles.statLabel}>Level</Text>
              <Text style={styles.statSubtext}>
                {formatXP(xpProgress.current)}/{formatXP(xpProgress.required)} XP
              </Text>
            </View>

            {/* Divider */}
            <View style={styles.statDivider} />

            {/* Streak */}
            <View style={styles.statItem}>
              <View style={styles.streakContainer}>
                <Icon
                  name="fire"
                  size={36}
                  color={
                    (user?.stats.currentStreak || 0) > 0
                      ? COLORS.warning.main
                      : COLORS.neutral[300]
                  }
                  solid
                />
                <Text style={styles.streakNumber}>
                  {user?.stats.currentStreak || 0}
                </Text>
              </View>
              <Text style={styles.statLabel}>Day Streak</Text>
              <Text style={styles.statSubtext}>
                Best: {user?.stats.longestStreak || 0} days
              </Text>
            </View>

            {/* Divider */}
            <View style={styles.statDivider} />

            {/* Total XP */}
            <View style={styles.statItem}>
              <View style={styles.xpContainer}>
                <Icon name="star" size={28} color={COLORS.secondary[500]} solid />
                <Text style={styles.xpNumber}>
                  {formatXP(user?.stats.totalXP || 0)}
                </Text>
              </View>
              <Text style={styles.statLabel}>Total XP</Text>
              <Text style={styles.statSubtext}>
                {user?.stats.lessonsCompleted || 0} lessons
              </Text>
            </View>
          </View>
        </Card>

        {/* Daily Goal Progress */}
        <Card style={styles.dailyGoalCard} padding="medium" elevation="low">
          <View style={styles.dailyGoalHeader}>
            <View>
              <Text style={styles.dailyGoalTitle}>Daily Goal</Text>
              <Text style={styles.dailyGoalSubtext}>
                {dailyProgress.current} / {dailyProgress.goal} minutes
              </Text>
            </View>
            <View style={[
              styles.goalBadge,
              dailyProgress.percentage >= 100 && styles.goalCompleteBadge
            ]}>
              {dailyProgress.percentage >= 100 ? (
                <>
                  <Icon name="check" size={12} color={COLORS.success.main} />
                  <Text style={styles.goalCompleteText}>Complete!</Text>
                </>
              ) : (
                <Text style={styles.goalBadgeText}>
                  {dailyProgress.percentage}%
                </Text>
              )}
            </View>
          </View>
          <ProgressBar
            progress={Math.min(100, dailyProgress.percentage)}
            color={dailyProgress.percentage >= 100 ? COLORS.success.main : COLORS.primary[500]}
            size="medium"
          />
        </Card>

        {/* Continue Learning Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Learning</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Learn')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {recommendations.length > 0 ? (
            recommendations.slice(0, 3).map(renderRecommendationCard)
          ) : (
            <Card padding="large" elevation="low">
              <View style={styles.emptyState}>
                <Icon name="rocket" size={48} color={COLORS.primary[300]} />
                <Text style={styles.emptyTitle}>Ready to Start?</Text>
                <Text style={styles.emptyText}>
                  Begin your Animal Genetics journey today!
                </Text>
                <Button
                  title="Explore Topics"
                  onPress={() => navigation.navigate('Learn')}
                  style={styles.exploreButton}
                />
              </View>
            </Card>
          )}
        </View>

        {/* Overall Progress Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Curriculum Progress</Text>
          <Card padding="medium" elevation="low">
            <View style={styles.progressHeader}>
              <Text style={styles.progressPercentage}>{curriculumProgress}%</Text>
              <Text style={styles.progressLabel}>Complete</Text>
            </View>
            <ProgressBar
              progress={curriculumProgress}
              color={COLORS.primary[500]}
              size="large"
              showLabel
              label={`${Object.values(moduleProgress).filter(p => p.status === 'completed').length} of ${MODULES.length} modules`}
            />

            {/* Topic breakdown */}
            <View style={styles.topicBreakdown}>
              {TOPICS.slice(0, 4).map(topic => {
                const topicModules = MODULES.filter(m => m.topicId === topic.id);
                const completedCount = topicModules.filter(
                  m => moduleProgress[m.id]?.status === 'completed'
                ).length;
                const topicProgress = calculatePercentage(completedCount, topicModules.length);

                return (
                  <View key={topic.id} style={styles.topicProgressItem}>
                    <View style={styles.topicProgressHeader}>
                      <View style={[styles.topicDot, { backgroundColor: topic.color }]} />
                      <Text style={styles.topicName} numberOfLines={1}>
                        {topic.title}
                      </Text>
                    </View>
                    <ProgressBar
                      progress={topicProgress}
                      color={topic.color}
                      size="small"
                    />
                  </View>
                );
              })}
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => navigation.navigate('Chat')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.info.light }]}>
                <Icon name="robot" size={24} color={COLORS.info.main} />
              </View>
              <Text style={styles.quickActionText}>Ask AI</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => navigation.navigate('Progress')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.success.light }]}>
                <Icon name="chart-bar" size={24} color={COLORS.success.main} />
              </View>
              <Text style={styles.quickActionText}>Progress</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => navigation.navigate('Achievements')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.warning.light }]}>
                <Icon name="trophy" size={24} color={COLORS.warning.main} />
              </View>
              <Text style={styles.quickActionText}>Achievements</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => navigation.navigate('Leaderboard')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.secondary[100] }]}>
                <Icon name="medal" size={24} color={COLORS.secondary[500]} />
              </View>
              <Text style={styles.quickActionText}>Rankings</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.neutral[50],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.neutral[600],
  },
  userName: {
    fontSize: TYPOGRAPHY.h2.fontSize,
    fontWeight: TYPOGRAPHY.h2.fontWeight,
    color: COLORS.neutral[900],
  },
  profileButton: {
    padding: SPACING.xs,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.neutral[0],
  },
  statsCard: {
    marginBottom: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: COLORS.neutral[200],
  },
  levelNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary[600],
  },
  streakContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  streakNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.neutral[800],
    marginTop: -4,
  },
  xpContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  xpNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.neutral[800],
    marginTop: 4,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.neutral[700],
    marginTop: SPACING.xs,
  },
  statSubtext: {
    fontSize: 10,
    color: COLORS.neutral[500],
    marginTop: 2,
  },
  dailyGoalCard: {
    marginBottom: SPACING.lg,
  },
  dailyGoalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  dailyGoalTitle: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: TYPOGRAPHY.h4.fontWeight,
    color: COLORS.neutral[900],
  },
  dailyGoalSubtext: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
  },
  goalBadge: {
    backgroundColor: COLORS.neutral[100],
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  goalCompleteBadge: {
    backgroundColor: COLORS.success.light,
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalBadgeText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.neutral[700],
  },
  goalCompleteText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.success.main,
    marginLeft: SPACING.xs,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.h3.fontSize,
    fontWeight: TYPOGRAPHY.h3.fontWeight,
    color: COLORS.neutral[900],
    marginBottom: SPACING.sm,
  },
  seeAllText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.primary[500],
    fontWeight: '600',
  },
  recommendationCard: {
    marginBottom: SPACING.sm,
  },
  recommendationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recommendationIcon: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  recommendationText: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.neutral[900],
    marginBottom: 2,
  },
  recommendationReason: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.lg,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.h3.fontSize,
    fontWeight: TYPOGRAPHY.h3.fontWeight,
    color: COLORS.neutral[900],
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[600],
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  exploreButton: {
    minWidth: 200,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.sm,
  },
  progressPercentage: {
    fontSize: TYPOGRAPHY.h1.fontSize,
    fontWeight: TYPOGRAPHY.h1.fontWeight,
    color: COLORS.primary[500],
    marginRight: SPACING.xs,
  },
  progressLabel: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[600],
  },
  topicBreakdown: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral[200],
  },
  topicProgressItem: {
    marginBottom: SPACING.sm,
  },
  topicProgressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  topicDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  topicName: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[700],
    flex: 1,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xs,
    ...SHADOWS.sm,
  },
  quickActionText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[700],
    fontWeight: '500',
  },
  bottomSpacer: {
    height: SPACING.xl,
  },
});

export default HomeScreen;
