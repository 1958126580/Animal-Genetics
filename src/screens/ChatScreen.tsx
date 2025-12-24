/**
 * ChatScreen Component
 *
 * AI-powered chat interface for student Q&A assistance.
 * Provides real-time answers to genetics questions and study guidance.
 *
 * @module screens/ChatScreen
 * @description AI chatbot screen for learning assistance
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useStore } from '../store/useStore';
import { processUserMessage } from '../services/AIService';
import { ChatMessage, ContentReference } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY, SHADOWS } from '../constants/theme';
import { formatRelativeTime } from '../utils/helpers';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface ChatScreenProps {
  navigation: any;
}

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

/**
 * Message Bubble Component
 *
 * Renders a single chat message with appropriate styling for user/assistant.
 */
const MessageBubble: React.FC<{
  message: ChatMessage;
  onReferencePress?: (ref: ContentReference) => void;
}> = ({ message, onReferencePress }) => {
  const isUser = message.role === 'user';

  return (
    <View style={[
      styles.messageContainer,
      isUser ? styles.userMessageContainer : styles.assistantMessageContainer,
    ]}>
      {/* Avatar for assistant */}
      {!isUser && (
        <View style={styles.assistantAvatar}>
          <Icon name="robot" size={16} color={COLORS.neutral[0]} />
        </View>
      )}

      <View style={[
        styles.messageBubble,
        isUser ? styles.userBubble : styles.assistantBubble,
      ]}>
        {/* Message content */}
        <Text style={[
          styles.messageText,
          isUser ? styles.userMessageText : styles.assistantMessageText,
        ]}>
          {message.content}
        </Text>

        {/* References (for assistant messages) */}
        {message.references && message.references.length > 0 && (
          <View style={styles.referencesContainer}>
            <Text style={styles.referencesTitle}>Related Content:</Text>
            {message.references.map((ref, index) => (
              <TouchableOpacity
                key={index}
                style={styles.referenceItem}
                onPress={() => onReferencePress?.(ref)}
              >
                <Icon
                  name={ref.type === 'lesson' ? 'book-open' : 'link'}
                  size={12}
                  color={COLORS.primary[500]}
                />
                <Text style={styles.referenceText}>{ref.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Timestamp */}
        <Text style={[
          styles.timestamp,
          isUser ? styles.userTimestamp : styles.assistantTimestamp,
        ]}>
          {formatRelativeTime(message.timestamp)}
        </Text>
      </View>
    </View>
  );
};

/**
 * Typing Indicator Component
 *
 * Shows animated dots when AI is generating a response.
 */
const TypingIndicator: React.FC = () => {
  return (
    <View style={styles.typingContainer}>
      <View style={styles.assistantAvatar}>
        <Icon name="robot" size={16} color={COLORS.neutral[0]} />
      </View>
      <View style={styles.typingBubble}>
        <View style={styles.typingDots}>
          <View style={[styles.dot, styles.dot1]} />
          <View style={[styles.dot, styles.dot2]} />
          <View style={[styles.dot, styles.dot3]} />
        </View>
      </View>
    </View>
  );
};

/**
 * Suggested Question Chip Component
 *
 * Quick-access button for common questions.
 */
const SuggestionChip: React.FC<{
  text: string;
  onPress: () => void;
}> = ({ text, onPress }) => (
  <TouchableOpacity style={styles.suggestionChip} onPress={onPress}>
    <Text style={styles.suggestionText}>{text}</Text>
  </TouchableOpacity>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

/**
 * ChatScreen Component
 *
 * Provides an AI-powered chat interface where students can:
 * - Ask questions about genetics concepts
 * - Get personalized study recommendations
 * - Receive explanations with linked content
 * - View chat history
 *
 * @param props - Navigation props
 * @returns Rendered chat screen element
 */
export const ChatScreen: React.FC<ChatScreenProps> = ({ navigation }) => {
  // Access global state
  const chatMessages = useStore(state => state.chatMessages);
  const isChatLoading = useStore(state => state.isChatLoading);
  const moduleProgress = useStore(state => state.moduleProgress);
  const addChatMessage = useStore(state => state.addChatMessage);
  const setChatLoading = useStore(state => state.setChatLoading);
  const clearChatHistory = useStore(state => state.clearChatHistory);

  // Local state
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  // Suggested questions for quick access
  const suggestedQuestions = [
    'What is heritability?',
    'Explain Hardy-Weinberg',
    'What is CRISPR?',
    'What should I study?',
  ];

  /**
   * Scrolls to the bottom of the chat.
   */
  const scrollToBottom = useCallback(() => {
    if (flatListRef.current && chatMessages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [chatMessages.length]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [chatMessages.length, scrollToBottom]);

  /**
   * Handles sending a message.
   */
  const handleSend = useCallback(async () => {
    const text = inputText.trim();
    if (!text || isChatLoading) return;

    // Clear input
    setInputText('');

    // Add user message
    addChatMessage({
      role: 'user',
      content: text,
    });

    // Set loading state
    setChatLoading(true);

    try {
      // Process message with AI
      const { response, references } = await processUserMessage(
        text,
        chatMessages,
        moduleProgress
      );

      // Add AI response
      addChatMessage({
        role: 'assistant',
        content: response,
        references,
      });
    } catch (error) {
      // Add error message
      addChatMessage({
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your question. Please try again.',
      });
    } finally {
      setChatLoading(false);
    }
  }, [inputText, isChatLoading, chatMessages, moduleProgress, addChatMessage, setChatLoading]);

  /**
   * Handles pressing a suggested question.
   */
  const handleSuggestionPress = useCallback((question: string) => {
    setInputText(question);
  }, []);

  /**
   * Handles pressing a content reference.
   */
  const handleReferencePress = useCallback((ref: ContentReference) => {
    if (ref.type === 'lesson') {
      navigation.navigate('Learn', {
        screen: 'LessonView',
        params: { lessonId: ref.id },
      });
    } else if (ref.type === 'module') {
      navigation.navigate('Learn', {
        screen: 'ModuleDetail',
        params: { moduleId: ref.id },
      });
    }
  }, [navigation]);

  /**
   * Handles clearing chat history.
   */
  const handleClearChat = useCallback(() => {
    clearChatHistory();
  }, [clearChatHistory]);

  /**
   * Renders the empty chat state.
   */
  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Icon name="comments" size={48} color={COLORS.primary[300]} />
      </View>
      <Text style={styles.emptyTitle}>AI Learning Assistant</Text>
      <Text style={styles.emptyText}>
        Ask me anything about Animal Genetics! I can help with:
      </Text>
      <View style={styles.emptyFeatures}>
        <View style={styles.emptyFeature}>
          <Icon name="book" size={14} color={COLORS.primary[500]} />
          <Text style={styles.emptyFeatureText}>Explaining concepts</Text>
        </View>
        <View style={styles.emptyFeature}>
          <Icon name="lightbulb" size={14} color={COLORS.primary[500]} />
          <Text style={styles.emptyFeatureText}>Study recommendations</Text>
        </View>
        <View style={styles.emptyFeature}>
          <Icon name="question-circle" size={14} color={COLORS.primary[500]} />
          <Text style={styles.emptyFeatureText}>Answering questions</Text>
        </View>
        <View style={styles.emptyFeature}>
          <Icon name="chart-line" size={14} color={COLORS.primary[500]} />
          <Text style={styles.emptyFeatureText}>Progress insights</Text>
        </View>
      </View>

      {/* Quick suggestions */}
      <Text style={styles.suggestionsLabel}>Try asking:</Text>
      <View style={styles.suggestionsContainer}>
        {suggestedQuestions.map((question, index) => (
          <SuggestionChip
            key={index}
            text={question}
            onPress={() => handleSuggestionPress(question)}
          />
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <Icon name="robot" size={20} color={COLORS.neutral[0]} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <Text style={styles.headerSubtitle}>Ask me about genetics</Text>
          </View>
        </View>
        {chatMessages.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearChat}
          >
            <Icon name="trash-alt" size={16} color={COLORS.neutral[600]} />
          </TouchableOpacity>
        )}
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {chatMessages.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            ref={flatListRef}
            data={chatMessages}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <MessageBubble
                message={item}
                onReferencePress={handleReferencePress}
              />
            )}
            contentContainerStyle={styles.messagesList}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={isChatLoading ? <TypingIndicator /> : null}
          />
        )}

        {/* Input area */}
        <View style={styles.inputContainer}>
          {/* Suggestion chips when input is focused */}
          {chatMessages.length > 0 && (
            <View style={styles.inputSuggestions}>
              {suggestedQuestions.slice(0, 2).map((question, index) => (
                <SuggestionChip
                  key={index}
                  text={question}
                  onPress={() => handleSuggestionPress(question)}
                />
              ))}
            </View>
          )}

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask a question..."
              placeholderTextColor={COLORS.neutral[400]}
              multiline
              maxLength={500}
              editable={!isChatLoading}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                (!inputText.trim() || isChatLoading) && styles.sendButtonDisabled,
              ]}
              onPress={handleSend}
              disabled={!inputText.trim() || isChatLoading}
            >
              {isChatLoading ? (
                <ActivityIndicator size="small" color={COLORS.neutral[0]} />
              ) : (
                <Icon name="paper-plane" size={18} color={COLORS.neutral[0]} solid />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    backgroundColor: COLORS.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral[200],
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  headerText: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: TYPOGRAPHY.h4.fontWeight,
    color: COLORS.neutral[900],
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
  },
  clearButton: {
    padding: SPACING.sm,
  },
  chatContainer: {
    flex: 1,
  },
  messagesList: {
    padding: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    alignItems: 'flex-end',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  assistantMessageContainer: {
    justifyContent: 'flex-start',
  },
  assistantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  userBubble: {
    backgroundColor: COLORS.primary[500],
    borderBottomRightRadius: BORDER_RADIUS.sm,
  },
  assistantBubble: {
    backgroundColor: COLORS.neutral[0],
    borderBottomLeftRadius: BORDER_RADIUS.sm,
  },
  messageText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    lineHeight: 22,
  },
  userMessageText: {
    color: COLORS.neutral[0],
  },
  assistantMessageText: {
    color: COLORS.neutral[800],
  },
  referencesContainer: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral[200],
  },
  referencesTitle: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.neutral[600],
    marginBottom: SPACING.xs,
  },
  referenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  referenceText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.primary[500],
    marginLeft: SPACING.xs,
    textDecorationLine: 'underline',
  },
  timestamp: {
    fontSize: 10,
    marginTop: SPACING.xs,
  },
  userTimestamp: {
    color: COLORS.primary[200],
    textAlign: 'right',
  },
  assistantTimestamp: {
    color: COLORS.neutral[500],
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: SPACING.md,
  },
  typingBubble: {
    backgroundColor: COLORS.neutral[0],
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderBottomLeftRadius: BORDER_RADIUS.sm,
    ...SHADOWS.sm,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.neutral[400],
    marginHorizontal: 2,
  },
  dot1: {
    opacity: 0.4,
  },
  dot2: {
    opacity: 0.7,
  },
  dot3: {
    opacity: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.h2.fontSize,
    fontWeight: TYPOGRAPHY.h2.fontWeight,
    color: COLORS.neutral[900],
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[600],
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  emptyFeatures: {
    marginBottom: SPACING.lg,
  },
  emptyFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  emptyFeatureText: {
    marginLeft: SPACING.sm,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.neutral[700],
  },
  suggestionsLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.neutral[600],
    marginBottom: SPACING.sm,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  suggestionChip: {
    backgroundColor: COLORS.neutral[0],
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    margin: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.neutral[200],
    ...SHADOWS.sm,
  },
  suggestionText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.primary[600],
    fontWeight: '500',
  },
  inputContainer: {
    backgroundColor: COLORS.neutral[0],
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral[200],
    padding: SPACING.sm,
  },
  inputSuggestions: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
    paddingHorizontal: SPACING.xs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.neutral[100],
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.neutral[900],
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.neutral[300],
  },
});

export default ChatScreen;
