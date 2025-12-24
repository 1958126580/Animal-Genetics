# 🧬 Animal Genetics Learning App

<div align="center">

![Animal Genetics Logo](docs/images/logo.png)

**AI-Powered Mobile Learning Application for Animal Genetics**

[![React Native](https://img.shields.io/badge/React%20Native-0.73-blue.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Expo](https://img.shields.io/badge/Expo-50.0-black.svg)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/Coverage-80%25+-brightgreen.svg)](coverage/)

*A comprehensive mobile learning platform designed for university undergraduate students studying Animal Genetics, featuring AI-powered personalized learning experiences.*

[Features](#-features) • [Installation](#-installation) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The **Animal Genetics Learning App** is a cutting-edge mobile application designed to revolutionize how university students learn animal genetics. By leveraging artificial intelligence, the app provides personalized learning paths, adaptive assessments, and intelligent tutoring to help students master complex genetics concepts.

### Key Highlights

- 📱 **Cross-Platform**: Works on iOS, Android, and Web
- 🤖 **AI-Powered**: Personalized recommendations and intelligent chatbot
- 📚 **Comprehensive Curriculum**: 8 topics, 24+ modules, 100+ lessons
- 🎮 **Gamified Learning**: Achievements, streaks, and leaderboards
- 📊 **Progress Tracking**: Detailed analytics and insights
- 🔄 **Spaced Repetition**: Optimal review scheduling for retention

---

## ✨ Features

### 🎓 Learning Experience

| Feature | Description |
|---------|-------------|
| **Structured Curriculum** | Complete Animal Genetics course covering Mendelian genetics to genomic selection |
| **Interactive Lessons** | Rich content with markdown, images, and interactive elements |
| **Adaptive Quizzes** | AI-adjusted difficulty based on performance |
| **Video Content** | Embedded video lessons for visual learning |

### 🤖 AI-Powered Features

| Feature | Description |
|---------|-------------|
| **Smart Recommendations** | Personalized content suggestions based on learning patterns |
| **AI Chatbot** | 24/7 Q&A assistant for genetics questions |
| **Spaced Repetition** | Optimal review scheduling using SM-2 algorithm |
| **Weak Area Detection** | Automatic identification of concepts needing review |

### 🏆 Gamification

| Feature | Description |
|---------|-------------|
| **XP & Levels** | Experience points system with progressive levels |
| **Achievements** | 50+ achievements across multiple categories |
| **Daily Streaks** | Encourage consistent study habits |
| **Leaderboards** | Compete with peers globally or by institution |

### 📊 Progress Analytics

| Feature | Description |
|---------|-------------|
| **Learning Dashboard** | Visual progress overview |
| **Study Statistics** | Time spent, lessons completed, quiz performance |
| **Knowledge Mapping** | Concept mastery visualization |
| **Weekly Reports** | Progress summaries and insights |

---

## 🏗 Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Mobile Application                      │
├──────────────┬──────────────┬──────────────┬───────────────┤
│   UI Layer   │  Navigation  │  Components  │   Screens     │
├──────────────┴──────────────┴──────────────┴───────────────┤
│                     State Management                         │
│                   (Zustand + AsyncStorage)                   │
├─────────────────────────────────────────────────────────────┤
│                      Services Layer                          │
├────────────────┬────────────────┬───────────────────────────┤
│   AI Service   │  Quiz Engine   │   Progress Tracker        │
├────────────────┴────────────────┴───────────────────────────┤
│                     Data Layer                               │
├─────────────────────────────────────────────────────────────┤
│  Curriculum Data  │  User Data  │  Knowledge State          │
└─────────────────────────────────────────────────────────────┘
```

### Directory Structure

```
animal-genetics-learning-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Generic components (Button, Card, etc.)
│   │   └── learning/        # Learning-specific components
│   ├── screens/             # Application screens
│   ├── navigation/          # Navigation configuration
│   ├── services/            # Business logic services
│   │   └── AIService.ts     # AI-powered features
│   ├── store/               # State management
│   │   └── useStore.ts      # Zustand store
│   ├── hooks/               # Custom React hooks
│   ├── constants/           # App constants and curriculum
│   │   ├── theme.ts         # Design system tokens
│   │   └── curriculum.ts    # Learning content
│   ├── types/               # TypeScript definitions
│   ├── utils/               # Utility functions
│   └── __tests__/           # Test files
├── docs/                    # Documentation
├── assets/                  # Static assets
├── App.tsx                  # Application entry point
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
└── README.md                # This file
```

---

## 🛠 Tech Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React Native | 0.73.2 | Cross-platform mobile framework |
| TypeScript | 5.3 | Type-safe JavaScript |
| Expo | 50.0 | Development and build tooling |

### State & Navigation

| Package | Purpose |
|---------|---------|
| Zustand | Lightweight state management |
| AsyncStorage | Local data persistence |
| React Navigation | Screen navigation |

### UI & Styling

| Package | Purpose |
|---------|---------|
| React Native Reanimated | Performant animations |
| React Native Vector Icons | Icon library |
| React Native Chart Kit | Data visualization |

### Testing

| Package | Purpose |
|---------|---------|
| Jest | Test runner |
| React Native Testing Library | Component testing |
| Jest Native | Native matchers |

---

## 📥 Installation

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or yarn 1.22.x
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator

### Quick Start

```bash
# Clone the repository
git clone https://github.com/user/animal-genetics-learning-app.git
cd animal-genetics-learning-app

# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run on web browser
npm run web
```

### Environment Setup

1. **iOS Development** (macOS only):
   ```bash
   # Install CocoaPods dependencies
   cd ios && pod install && cd ..
   ```

2. **Android Development**:
   - Install Android Studio
   - Configure Android SDK
   - Create an Android Virtual Device (AVD)

---

## 📖 Usage

### Getting Started as a User

1. **Launch the App**: Open the Animal Genetics app on your device
2. **Create Account**: Sign up with your university email
3. **Set Preferences**: Choose your difficulty level and topics of interest
4. **Start Learning**: Follow the AI-recommended learning path

### Navigation

| Tab | Description |
|-----|-------------|
| **Home** | Dashboard with progress overview and recommendations |
| **Learn** | Browse topics, modules, and lessons |
| **Progress** | Detailed analytics and statistics |
| **Chat** | AI assistant for Q&A |
| **Profile** | Settings and achievements |

### Key Interactions

```typescript
// Starting a lesson
navigation.navigate('LessonView', { lessonId: 'les-mendel-history' });

// Taking a quiz
navigation.navigate('QuizView', { quizId: 'quiz-mendel-basics' });

// Asking the AI assistant
const response = await processUserMessage('What is heritability?', [], {});
```

---

## 📚 API Documentation

### Store API

The application uses Zustand for state management. Key store actions:

```typescript
// User Management
initializeUser(userData: Partial<User>): Promise<void>
updateUser(updates: Partial<User>): Promise<void>
logout(): Promise<void>

// Progress Tracking
completeLesson(lessonId: string, moduleId: string, xpReward: number): Promise<void>
submitQuizAttempt(attempt: QuizAttempt): Promise<void>
updateModuleProgress(moduleId: string, progress: Partial<ModuleProgress>): Promise<void>

// XP & Gamification
addXP(amount: number): Promise<void>
checkAchievements(): Promise<string[]>

// Chat
addChatMessage(message: Omit<ChatMessage, 'id' | 'timestamp'>): void
clearChatHistory(): Promise<void>
```

### AI Service API

```typescript
// Generate personalized recommendations
generateRecommendations(
  user: User,
  moduleProgress: Record<string, ModuleProgress>,
  knowledgeState: Record<string, KnowledgeState>
): LearningRecommendation[]

// Process chat message
processUserMessage(
  userMessage: string,
  conversationHistory: ChatMessage[],
  userProgress: Record<string, ModuleProgress>
): Promise<{ response: string; references: ContentReference[] }>

// Adaptive difficulty adjustment
adaptQuestionDifficulty(
  questions: Question[],
  recentPerformance: boolean[],
  currentDifficulty: DifficultyLevel
): Question[]
```

### Data Types

See `src/types/index.ts` for complete type definitions including:

- `User`, `UserPreferences`, `UserStats`
- `Topic`, `LearningModule`, `Lesson`
- `Quiz`, `Question`, `QuizAttempt`
- `LearningRecommendation`, `ChatMessage`
- `Achievement`, `LeaderboardEntry`

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run in watch mode
npm run test:watch

# Run specific test file
npm test -- src/__tests__/utils/helpers.test.ts
```

### Test Structure

```
src/__tests__/
├── setup.ts                    # Jest configuration
├── utils/
│   └── helpers.test.ts         # Utility function tests
├── services/
│   └── AIService.test.ts       # AI service tests
├── components/
│   └── Button.test.tsx         # Component tests
└── screens/
    └── HomeScreen.test.tsx     # Screen tests
```

### Coverage Requirements

| Metric | Threshold |
|--------|-----------|
| Branches | 80% |
| Functions | 80% |
| Lines | 80% |
| Statements | 80% |

---

## 🚀 Deployment

### Building for Production

#### iOS

```bash
# Build for iOS App Store
npm run build:ios

# Or using EAS Build
eas build --platform ios
```

#### Android

```bash
# Build Android APK
npm run build:android

# Build Android App Bundle (recommended for Play Store)
cd android && ./gradlew bundleRelease

# Or using EAS Build
eas build --platform android
```

### Deployment Checklist

- [ ] Update version in `package.json`
- [ ] Run full test suite
- [ ] Check bundle size
- [ ] Test on physical devices
- [ ] Update release notes
- [ ] Tag release in git

### Environment Variables

Create `.env` file for environment-specific configuration:

```env
# API Configuration (if using external backend)
API_URL=https://api.animalgenetics.edu
API_KEY=your_api_key

# Analytics (optional)
ANALYTICS_ID=your_analytics_id

# Feature Flags
ENABLE_CHAT=true
ENABLE_LEADERBOARD=true
```

---

## 👥 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Run linting (`npm run lint`)
6. Commit changes (`git commit -m 'Add amazing feature'`)
7. Push to branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Code Style

- Follow TypeScript best practices
- Use functional components with hooks
- Write comprehensive JSDoc comments
- Maintain 80%+ test coverage

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- University genetics curriculum advisors
- Open-source community for excellent tools
- Students who provided feedback during development

---

## 📞 Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/user/animal-genetics-learning-app/issues)
- **Email**: support@animalgenetics.edu

---

<div align="center">

**Made with ❤️ for Animal Genetics Students**

*Empowering the next generation of geneticists through AI-powered learning*

</div>
