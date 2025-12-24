/**
 * AI Service for Personalized Learning
 *
 * This module provides AI-powered features including personalized
 * learning recommendations, chatbot assistance, and adaptive content
 * delivery. It uses machine learning algorithms to analyze user
 * behavior and optimize the learning experience.
 *
 * @module services/AIService
 * @description AI and machine learning services for personalized learning
 */

import {
  LearningRecommendation,
  KnowledgeState,
  ModuleProgress,
  User,
  ChatMessage,
  ContentReference,
  DifficultyLevel,
  Question,
} from '../types';
import {
  TOPICS,
  MODULES,
  LESSONS,
  getModuleById,
  getLessonById,
  getTopicById,
} from '../constants/curriculum';
import { generateUUID } from '../utils/helpers';

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * AI service configuration parameters.
 * These values can be adjusted to tune the AI behavior.
 */
const AI_CONFIG = {
  /** Number of recommendations to generate */
  maxRecommendations: 5,
  /** Minimum confidence threshold for recommendations */
  minConfidence: 0.3,
  /** Weight for recency in recommendations */
  recencyWeight: 0.3,
  /** Weight for performance in recommendations */
  performanceWeight: 0.4,
  /** Weight for engagement in recommendations */
  engagementWeight: 0.3,
  /** Mastery threshold for considering a concept learned */
  masteryThreshold: 0.8,
  /** Days before a concept needs review */
  reviewIntervalDays: 7,
} as const;

/**
 * Predefined responses for common genetics questions.
 * Used for fast, offline responses to frequently asked questions.
 */
const KNOWLEDGE_BASE: Record<string, string> = {
  // Mendelian Genetics
  'what is a gene': `A **gene** is a segment of DNA that contains the instructions for building a specific protein or functional RNA molecule. Genes are the basic units of heredity that pass from parents to offspring.

Key points:
- Located on chromosomes
- Made up of DNA sequences
- Contains information for traits
- Comes in different versions called **alleles**`,

  'what is an allele': `An **allele** is one of the possible versions of a gene. Different alleles can produce different forms of the same trait.

For example:
- Gene for coat color might have alleles for black (B) and red (b)
- Organisms typically have two alleles for each gene (one from each parent)
- Alleles can be **dominant** (expressed when present) or **recessive** (only expressed when homozygous)`,

  'what is genotype': `**Genotype** refers to the genetic makeup of an organism - the specific alleles it possesses for a particular gene or set of genes.

Examples:
- **BB** (homozygous dominant)
- **Bb** (heterozygous)
- **bb** (homozygous recessive)

The genotype determines the possible phenotypes an organism can express.`,

  'what is phenotype': `**Phenotype** refers to the observable physical characteristics or traits of an organism, resulting from the interaction between genotype and environment.

Examples include:
- Coat color
- Body size
- Milk production
- Disease resistance

Phenotype = Genotype + Environment`,

  'what is heritability': `**Heritability** (h²) measures how much of the variation in a trait is due to genetic differences rather than environmental factors.

- **h² = 0**: No genetic contribution (all environmental)
- **h² = 1**: Fully genetic (no environmental effect)
- Typical values range from 0.1 to 0.6 for most traits

High heritability means the trait responds well to selection in breeding programs.`,

  'what is hardy weinberg': `The **Hardy-Weinberg equilibrium** describes the expected genotype frequencies in a population that is not evolving.

The equation: **p² + 2pq + q² = 1**

Where:
- p = frequency of dominant allele
- q = frequency of recessive allele
- p² = frequency of homozygous dominant
- 2pq = frequency of heterozygotes
- q² = frequency of homozygous recessive

Assumptions: large population, random mating, no selection, no mutation, no migration.`,

  // Molecular Genetics
  'what is dna': `**DNA (Deoxyribonucleic Acid)** is the molecule that carries genetic information in all living organisms.

Structure:
- Double helix shape
- Made of nucleotides (A, T, G, C)
- A pairs with T, G pairs with C
- Sugar-phosphate backbone

Functions:
- Stores genetic information
- Replicates during cell division
- Serves as template for RNA synthesis`,

  'what is transcription': `**Transcription** is the process of copying DNA into RNA.

Steps:
1. **Initiation**: RNA polymerase binds to promoter
2. **Elongation**: RNA polymerase reads DNA template and builds mRNA
3. **Termination**: RNA polymerase reaches terminator sequence

Result: Single-stranded mRNA molecule that carries genetic message from nucleus to cytoplasm.`,

  'what is translation': `**Translation** is the process of synthesizing proteins from mRNA.

Steps:
1. **Initiation**: Ribosome assembles on mRNA at start codon (AUG)
2. **Elongation**: tRNAs bring amino acids; ribosome moves along mRNA
3. **Termination**: Stop codon reached; protein released

Location: Ribosomes (free or on rough ER)
Result: Polypeptide chain that folds into functional protein`,

  'what is crispr': `**CRISPR-Cas9** is a revolutionary gene editing technology that allows precise modifications to DNA.

Components:
- **Cas9**: Enzyme that cuts DNA
- **Guide RNA**: Directs Cas9 to specific location

Applications in animals:
- Disease resistance (e.g., PRRS-resistant pigs)
- Improved production traits
- Research and disease models
- Conservation genetics

CRISPR is faster, cheaper, and more precise than previous gene editing methods.`,
};

// ============================================================================
// RECOMMENDATION ENGINE
// ============================================================================

/**
 * Generates personalized learning recommendations based on user data.
 * Uses a multi-factor scoring algorithm to prioritize content.
 *
 * @param user - User profile data
 * @param moduleProgress - User's module completion progress
 * @param knowledgeState - User's knowledge mastery state
 * @returns Array of prioritized learning recommendations
 *
 * @example
 * const recommendations = generateRecommendations(user, progress, knowledge);
 * // Returns top 5 personalized recommendations
 */
export const generateRecommendations = (
  user: User,
  moduleProgress: Record<string, ModuleProgress>,
  knowledgeState: Record<string, KnowledgeState>
): LearningRecommendation[] => {
  const recommendations: LearningRecommendation[] = [];
  const now = new Date();

  // 1. Check for modules in progress that should be continued
  const inProgressModules = MODULES.filter(
    module => moduleProgress[module.id]?.status === 'in_progress'
  );

  for (const module of inProgressModules) {
    const progress = moduleProgress[module.id];
    const incompleteLessons = module.lessonIds.filter(
      id => !progress.completedLessons.includes(id)
    );

    if (incompleteLessons.length > 0) {
      const nextLesson = getLessonById(incompleteLessons[0]);
      if (nextLesson) {
        recommendations.push({
          id: generateUUID(),
          type: 'next_lesson',
          contentId: nextLesson.id,
          contentType: 'lesson',
          title: nextLesson.title,
          reason: `Continue your progress in ${module.title}`,
          confidence: 0.95,
          priority: 1,
          createdAt: now,
        });
      }
    }
  }

  // 2. Find concepts that need review (spaced repetition)
  const conceptsNeedingReview = Object.values(knowledgeState).filter(
    state => state.nextReviewDate <= now && state.mastery < AI_CONFIG.masteryThreshold
  );

  for (const concept of conceptsNeedingReview.slice(0, 2)) {
    // Find a lesson related to this concept
    const relatedModule = MODULES.find(m =>
      m.keywords.some(k => concept.conceptId.toLowerCase().includes(k.toLowerCase()))
    );

    if (relatedModule) {
      recommendations.push({
        id: generateUUID(),
        type: 'review',
        contentId: relatedModule.id,
        contentType: 'module',
        title: relatedModule.title,
        reason: 'Time to review this concept to strengthen your memory',
        confidence: 0.85,
        priority: 2,
        createdAt: now,
      });
    }
  }

  // 3. Identify weak areas based on quiz performance
  const weakModules = MODULES.filter(module => {
    const progress = moduleProgress[module.id];
    return progress?.quizScore !== null && progress.quizScore < 70;
  });

  for (const module of weakModules.slice(0, 2)) {
    recommendations.push({
      id: generateUUID(),
      type: 'weak_area',
      contentId: module.id,
      contentType: 'module',
      title: module.title,
      reason: 'Review this module to improve your understanding',
      confidence: 0.8,
      priority: 3,
      createdAt: now,
    });
  }

  // 4. Suggest new available modules based on prerequisites
  const availableModules = MODULES.filter(module => {
    const progress = moduleProgress[module.id];
    if (progress?.status === 'completed' || progress?.status === 'in_progress') {
      return false;
    }

    // Check if prerequisites are completed
    const prereqsMet = module.prerequisites.every(prereqId => {
      const prereqProgress = moduleProgress[prereqId];
      return prereqProgress?.status === 'completed';
    });

    return prereqsMet || module.prerequisites.length === 0;
  });

  // Score available modules based on user preferences and difficulty
  const scoredModules = availableModules.map(module => {
    let score = 0.5;

    // Boost score if difficulty matches preference
    if (module.difficulty === user.preferredDifficulty) {
      score += 0.2;
    }

    // Boost score if topic is of interest
    const topic = getTopicById(module.topicId);
    if (topic && user.preferences.topicsOfInterest.includes(topic.id)) {
      score += 0.15;
    }

    // Prefer lower-order modules (foundational content first)
    score -= module.order * 0.02;

    return { module, score };
  });

  // Add top-scored available modules
  const topModules = scoredModules
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  for (const { module, score } of topModules) {
    const topic = getTopicById(module.topicId);
    recommendations.push({
      id: generateUUID(),
      type: 'next_lesson',
      contentId: module.id,
      contentType: 'module',
      title: module.title,
      reason: `Start learning ${topic?.title || 'new content'}`,
      confidence: Math.min(0.9, score + 0.3),
      priority: 4,
      createdAt: now,
    });
  }

  // 5. Suggest daily challenges based on completed content
  const completedModules = MODULES.filter(
    module => moduleProgress[module.id]?.status === 'completed'
  );

  if (completedModules.length >= 3) {
    const randomModule = completedModules[
      Math.floor(Math.random() * completedModules.length)
    ];
    if (randomModule.quizId) {
      recommendations.push({
        id: generateUUID(),
        type: 'challenge',
        contentId: randomModule.quizId,
        contentType: 'quiz',
        title: `Daily Challenge: ${randomModule.title}`,
        reason: 'Test your knowledge and earn bonus XP!',
        confidence: 0.7,
        priority: 5,
        createdAt: now,
      });
    }
  }

  // Sort by priority and return top recommendations
  return recommendations
    .sort((a, b) => a.priority - b.priority)
    .slice(0, AI_CONFIG.maxRecommendations);
};

// ============================================================================
// CHATBOT SERVICE
// ============================================================================

/**
 * Processes a user message and generates an AI response.
 * Uses the knowledge base for common questions and provides
 * contextual help for learning-related queries.
 *
 * @param userMessage - The user's input message
 * @param conversationHistory - Previous messages for context
 * @param userProgress - User's learning progress for personalization
 * @returns AI-generated response with optional content references
 *
 * @example
 * const response = await processUserMessage(
 *   "What is a gene?",
 *   previousMessages,
 *   userProgress
 * );
 */
export const processUserMessage = async (
  userMessage: string,
  conversationHistory: ChatMessage[],
  userProgress: Record<string, ModuleProgress>
): Promise<{ response: string; references: ContentReference[] }> => {
  const normalizedMessage = userMessage.toLowerCase().trim();
  const references: ContentReference[] = [];

  // Check knowledge base for direct answers
  for (const [key, answer] of Object.entries(KNOWLEDGE_BASE)) {
    if (normalizedMessage.includes(key) || key.split(' ').every(word => normalizedMessage.includes(word))) {
      // Find related lessons for references
      const relatedLessons = LESSONS.filter(lesson =>
        lesson.keyConcepts.some(concept =>
          concept.toLowerCase().includes(key.split(' ')[0])
        )
      );

      for (const lesson of relatedLessons.slice(0, 2)) {
        references.push({
          type: 'lesson',
          id: lesson.id,
          title: lesson.title,
        });
      }

      return { response: answer, references };
    }
  }

  // Handle specific query types
  if (normalizedMessage.includes('recommend') || normalizedMessage.includes('what should i study')) {
    return {
      response: generateStudyRecommendation(userProgress),
      references: [],
    };
  }

  if (normalizedMessage.includes('quiz') || normalizedMessage.includes('test')) {
    return {
      response: generateQuizSuggestion(userProgress),
      references: [],
    };
  }

  if (normalizedMessage.includes('progress') || normalizedMessage.includes('how am i doing')) {
    return {
      response: generateProgressSummary(userProgress),
      references: [],
    };
  }

  if (normalizedMessage.includes('help') || normalizedMessage.includes('how do i use')) {
    return {
      response: `I'm your AI learning assistant for Animal Genetics! Here's how I can help:

📚 **Ask Questions**: Ask me about any genetics concept (e.g., "What is heritability?")

🎯 **Get Recommendations**: Say "What should I study next?" for personalized suggestions

📊 **Track Progress**: Ask "How am I doing?" to see your learning progress

💡 **Study Tips**: Request study strategies for specific topics

🧬 **Explore Topics**: Ask about Mendelian genetics, molecular genetics, population genetics, and more!

Just type your question and I'll do my best to help!`,
      references: [],
    };
  }

  // Search for relevant content in curriculum
  const matchingLessons = LESSONS.filter(lesson =>
    lesson.content.toLowerCase().includes(normalizedMessage.split(' ')[0]) ||
    lesson.keyConcepts.some(concept => normalizedMessage.includes(concept.toLowerCase()))
  );

  if (matchingLessons.length > 0) {
    const topLesson = matchingLessons[0];
    const module = getModuleById(topLesson.moduleId);

    references.push({
      type: 'lesson',
      id: topLesson.id,
      title: topLesson.title,
    });

    return {
      response: `Great question! This topic is covered in the lesson **"${topLesson.title}"** in the ${module?.title || 'curriculum'} module.

Key concepts from this lesson include:
${topLesson.keyConcepts.map(c => `- ${c}`).join('\n')}

Would you like me to explain any of these concepts in more detail, or would you prefer to start the lesson?`,
      references,
    };
  }

  // Default response for unknown queries
  return {
    response: `I'm not sure I have specific information about "${userMessage}" in my knowledge base. Here are some things you can try:

1. **Rephrase your question** - Try using different keywords
2. **Be more specific** - Ask about a particular concept or term
3. **Browse the curriculum** - Explore topics in the Learn section
4. **Ask for recommendations** - Say "What should I study?" for suggestions

Is there something specific about Animal Genetics I can help you with?`,
    references: [],
  };
};

/**
 * Generates a study recommendation message based on user progress.
 *
 * @param userProgress - User's module completion progress
 * @returns Personalized study recommendation message
 */
const generateStudyRecommendation = (
  userProgress: Record<string, ModuleProgress>
): string => {
  // Find in-progress modules
  const inProgress = MODULES.filter(
    m => userProgress[m.id]?.status === 'in_progress'
  );

  if (inProgress.length > 0) {
    const module = inProgress[0];
    const progress = userProgress[module.id];
    const lessonsLeft = module.lessonIds.length - (progress.completedLessons?.length || 0);

    return `Based on your current progress, I recommend continuing with **"${module.title}"**.

📊 **Current Progress**: ${progress.completionPercentage}% complete
📚 **Lessons Remaining**: ${lessonsLeft}
⏱️ **Estimated Time**: ${lessonsLeft * 15} minutes

You're doing great! Completing this module will unlock new content and earn you ${module.xpReward} XP.

Would you like to continue where you left off?`;
  }

  // Find next available module
  const available = MODULES.filter(module => {
    const progress = userProgress[module.id];
    if (progress?.status === 'completed') return false;
    return module.prerequisites.every(p => userProgress[p]?.status === 'completed') ||
           module.prerequisites.length === 0;
  });

  if (available.length > 0) {
    const module = available[0];
    const topic = getTopicById(module.topicId);

    return `I recommend starting with **"${module.title}"** from the ${topic?.title || 'curriculum'}.

🎯 **Difficulty**: ${module.difficulty.charAt(0).toUpperCase() + module.difficulty.slice(1)}
⏱️ **Duration**: ${module.estimatedMinutes} minutes
🏆 **XP Reward**: ${module.xpReward} XP

This module will teach you about:
${module.keywords.slice(0, 4).map(k => `• ${k}`).join('\n')}

Ready to start learning?`;
  }

  return `Congratulations! 🎉 You've made excellent progress in the curriculum.

Consider:
- **Reviewing** completed modules to reinforce learning
- **Taking quizzes** to test your knowledge
- **Exploring** advanced topics in the curriculum

Keep up the great work!`;
};

/**
 * Generates a quiz suggestion based on user progress.
 *
 * @param userProgress - User's module completion progress
 * @returns Quiz suggestion message
 */
const generateQuizSuggestion = (
  userProgress: Record<string, ModuleProgress>
): string => {
  // Find completed modules without quiz attempts
  const unquizzed = MODULES.filter(module =>
    module.quizId &&
    userProgress[module.id]?.status === 'completed' &&
    !userProgress[module.id]?.quizScore
  );

  if (unquizzed.length > 0) {
    const module = unquizzed[0];
    return `I recommend taking the quiz for **"${module.title}"**!

You've completed all the lessons - now it's time to test your knowledge.

📝 **Passing Score**: 70%
⏱️ **Time Limit**: 20 minutes
🏆 **XP Reward**: 100 XP

Good luck! Remember, you can retake quizzes to improve your score.`;
  }

  // Find modules with low scores
  const lowScores = MODULES.filter(module =>
    module.quizId &&
    userProgress[module.id]?.quizScore !== null &&
    (userProgress[module.id]?.quizScore || 0) < 80
  );

  if (lowScores.length > 0) {
    const module = lowScores[0];
    const currentScore = userProgress[module.id]?.quizScore || 0;

    return `Consider retaking the **"${module.title}"** quiz to improve your score.

📊 **Current Score**: ${currentScore}%
🎯 **Target**: 80%+

Review the lesson content first, then try again. Practice makes perfect!`;
  }

  return `Great news! You're doing well on your quizzes. 🌟

To continue challenging yourself:
- Complete more modules to unlock new quizzes
- Aim for 100% on previously completed quizzes
- Check the Daily Challenge for bonus XP opportunities!`;
};

/**
 * Generates a progress summary message.
 *
 * @param userProgress - User's module completion progress
 * @returns Progress summary message
 */
const generateProgressSummary = (
  userProgress: Record<string, ModuleProgress>
): string => {
  const totalModules = MODULES.length;
  const completedModules = Object.values(userProgress).filter(
    p => p.status === 'completed'
  ).length;
  const inProgressModules = Object.values(userProgress).filter(
    p => p.status === 'in_progress'
  ).length;

  const averageScore = Object.values(userProgress)
    .filter(p => p.quizScore !== null)
    .reduce((sum, p, _, arr) => sum + (p.quizScore || 0) / arr.length, 0);

  const progressPercentage = Math.round((completedModules / totalModules) * 100);

  return `Here's your learning progress summary:

📊 **Overall Progress**: ${progressPercentage}% of curriculum completed

📚 **Modules**:
- ✅ Completed: ${completedModules}
- 🔄 In Progress: ${inProgressModules}
- 📋 Remaining: ${totalModules - completedModules - inProgressModules}

${averageScore > 0 ? `📝 **Average Quiz Score**: ${Math.round(averageScore)}%` : ''}

${progressPercentage < 25 ? "You're just getting started! Keep up the momentum." :
  progressPercentage < 50 ? "Great progress! You're building a solid foundation." :
  progressPercentage < 75 ? "Excellent work! You're well on your way to mastery." :
  "Outstanding! You're almost a complete Animal Genetics expert!"}

Keep learning and you'll achieve your goals!`;
};

// ============================================================================
// ADAPTIVE LEARNING
// ============================================================================

/**
 * Adjusts question difficulty based on user performance.
 * Implements adaptive testing to maintain optimal challenge level.
 *
 * @param questions - Pool of available questions
 * @param recentPerformance - Array of recent answer correctness
 * @param currentDifficulty - Current difficulty level
 * @returns Filtered questions at appropriate difficulty
 *
 * @example
 * const adaptedQuestions = adaptQuestionDifficulty(
 *   allQuestions,
 *   [true, true, false, true],
 *   'intermediate'
 * );
 */
export const adaptQuestionDifficulty = (
  questions: Question[],
  recentPerformance: boolean[],
  currentDifficulty: DifficultyLevel
): Question[] => {
  // Calculate recent success rate
  const recentCount = Math.min(5, recentPerformance.length);
  const recentAnswers = recentPerformance.slice(-recentCount);
  const successRate = recentAnswers.filter(Boolean).length / recentCount;

  // Determine target difficulty based on performance
  let targetDifficulty: DifficultyLevel = currentDifficulty;

  if (successRate >= 0.8 && recentCount >= 3) {
    // Increase difficulty
    const difficulties: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];
    const currentIndex = difficulties.indexOf(currentDifficulty);
    if (currentIndex < difficulties.length - 1) {
      targetDifficulty = difficulties[currentIndex + 1];
    }
  } else if (successRate < 0.4 && recentCount >= 3) {
    // Decrease difficulty
    const difficulties: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];
    const currentIndex = difficulties.indexOf(currentDifficulty);
    if (currentIndex > 0) {
      targetDifficulty = difficulties[currentIndex - 1];
    }
  }

  // Filter questions by target difficulty
  const targetQuestions = questions.filter(q => q.difficulty === targetDifficulty);

  // If not enough questions at target difficulty, include adjacent levels
  if (targetQuestions.length < 3) {
    const difficulties: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];
    const targetIndex = difficulties.indexOf(targetDifficulty);

    return questions.filter(q => {
      const qIndex = difficulties.indexOf(q.difficulty);
      return Math.abs(qIndex - targetIndex) <= 1;
    });
  }

  return targetQuestions;
};

/**
 * Calculates the optimal review schedule using spaced repetition.
 * Based on the SM-2 algorithm principles.
 *
 * @param mastery - Current mastery level (0-1)
 * @param lastReview - Date of last review
 * @param consecutiveCorrect - Number of consecutive correct answers
 * @returns Next recommended review date
 *
 * @example
 * const nextReview = calculateNextReviewDate(0.7, lastWeek, 3);
 */
export const calculateNextReviewDate = (
  mastery: number,
  lastReview: Date,
  consecutiveCorrect: number
): Date => {
  // Base interval starts at 1 day
  let interval = 1;

  if (consecutiveCorrect >= 1) {
    // Increase interval based on consecutive correct answers
    interval = Math.pow(2, consecutiveCorrect - 1);
  }

  // Adjust interval based on mastery level
  interval = Math.ceil(interval * (1 + mastery));

  // Cap at 30 days maximum
  interval = Math.min(interval, 30);

  const nextDate = new Date(lastReview);
  nextDate.setDate(nextDate.getDate() + interval);

  return nextDate;
};

/**
 * Analyzes user learning patterns to provide insights.
 *
 * @param dailyProgress - Array of daily progress data
 * @returns Analysis of learning patterns
 */
export const analyzeLearningPatterns = (
  dailyProgress: Array<{ date: string; minutesStudied: number; lessonsCompleted: number }>
): {
  averageStudyTime: number;
  mostProductiveDay: string;
  consistencyScore: number;
  suggestions: string[];
} => {
  if (dailyProgress.length === 0) {
    return {
      averageStudyTime: 0,
      mostProductiveDay: 'N/A',
      consistencyScore: 0,
      suggestions: ['Start your learning journey today!'],
    };
  }

  // Calculate average study time
  const totalMinutes = dailyProgress.reduce((sum, d) => sum + d.minutesStudied, 0);
  const averageStudyTime = Math.round(totalMinutes / dailyProgress.length);

  // Find most productive day of week
  const dayStats: Record<string, number> = {};
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  for (const progress of dailyProgress) {
    const day = dayNames[new Date(progress.date).getDay()];
    dayStats[day] = (dayStats[day] || 0) + progress.minutesStudied;
  }

  const mostProductiveDay = Object.entries(dayStats)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'N/A';

  // Calculate consistency score (how regularly they study)
  const last7Days = dailyProgress.slice(-7);
  const daysStudied = last7Days.filter(d => d.minutesStudied > 0).length;
  const consistencyScore = Math.round((daysStudied / 7) * 100);

  // Generate suggestions
  const suggestions: string[] = [];

  if (averageStudyTime < 15) {
    suggestions.push('Try to study for at least 15-20 minutes daily for better retention.');
  }
  if (consistencyScore < 50) {
    suggestions.push('Studying consistently, even for short periods, improves learning outcomes.');
  }
  if (mostProductiveDay !== 'N/A') {
    suggestions.push(`You study most on ${mostProductiveDay}s - consider scheduling challenging content then.`);
  }

  return {
    averageStudyTime,
    mostProductiveDay,
    consistencyScore,
    suggestions,
  };
};
