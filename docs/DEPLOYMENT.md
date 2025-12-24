# 🚀 Deployment Guide

This document provides comprehensive instructions for deploying the Animal Genetics Learning App to production environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Configuration](#environment-configuration)
- [iOS Deployment](#ios-deployment)
- [Android Deployment](#android-deployment)
- [Web Deployment](#web-deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring & Analytics](#monitoring--analytics)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Development Environment

Ensure you have the following installed:

```bash
# Required
node --version    # v18.x or higher
npm --version     # v9.x or higher

# For iOS deployment (macOS only)
xcode-select --version
pod --version     # CocoaPods 1.12+

# For Android deployment
java -version     # JDK 17+
./gradlew --version

# For EAS builds (recommended)
npm install -g eas-cli
eas --version
```

### Accounts Required

| Platform | Purpose | URL |
|----------|---------|-----|
| Apple Developer | iOS App Store | https://developer.apple.com |
| Google Play Console | Android Play Store | https://play.google.com/console |
| Expo | EAS Build & Submit | https://expo.dev |

---

## Environment Configuration

### 1. Environment Files

Create environment-specific configuration files:

```bash
# Development
.env.development

# Staging
.env.staging

# Production
.env.production
```

### 2. Environment Variables

```env
# .env.production

# API Configuration
API_URL=https://api.animalgenetics.edu
API_TIMEOUT=30000

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_CRASH_REPORTING=true
ENABLE_PUSH_NOTIFICATIONS=true

# Build Configuration
BUNDLE_ID=com.animalgenetics.learning
APP_NAME=Animal Genetics

# Version (auto-updated by CI)
VERSION=1.0.0
BUILD_NUMBER=1
```

### 3. Secrets Management

**Never commit secrets to version control!**

```bash
# Use environment variables in CI/CD
APPLE_TEAM_ID=XXXXXXXXXX
APPLE_API_KEY_ID=XXXXXXXXXX
GOOGLE_SERVICE_ACCOUNT_KEY=<base64-encoded-json>
```

---

## iOS Deployment

### App Store Connect Setup

1. **Create App ID**
   - Log in to Apple Developer Portal
   - Navigate to Certificates, IDs & Profiles
   - Create new App ID: `com.animalgenetics.learning`

2. **Create Provisioning Profiles**
   - Development profile for testing
   - Distribution profile for App Store

3. **App Store Connect Listing**
   - Create new app in App Store Connect
   - Configure app information, screenshots, privacy policy

### Building for iOS

#### Option A: EAS Build (Recommended)

```bash
# Configure EAS
eas build:configure

# Build for App Store
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios
```

#### Option B: Local Build

```bash
# Install pods
cd ios && pod install && cd ..

# Open Xcode
open ios/AnimalGenetics.xcworkspace

# In Xcode:
# 1. Select "Any iOS Device" as target
# 2. Product → Archive
# 3. Distribute App → App Store Connect
```

### iOS Configuration Files

**app.json** (Expo config)
```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.animalgenetics.learning",
      "buildNumber": "1.0.0",
      "supportsTablet": true,
      "infoPlist": {
        "NSCameraUsageDescription": "Used for profile photos",
        "NSPhotoLibraryUsageDescription": "Used for profile photos"
      }
    }
  }
}
```

---

## Android Deployment

### Google Play Console Setup

1. **Create Developer Account** ($25 one-time fee)
2. **Create New App**
   - App name: Animal Genetics
   - Package name: `com.animalgenetics.learning`
3. **Complete Store Listing**
   - Description, screenshots, graphics
   - Content rating questionnaire
   - Privacy policy

### Building for Android

#### Option A: EAS Build (Recommended)

```bash
# Build for Play Store (AAB)
eas build --platform android --profile production

# Submit to Play Store
eas submit --platform android
```

#### Option B: Local Build

```bash
# Generate release keystore (first time only)
keytool -genkeypair -v -storetype PKCS12 \
  -keystore android/app/release.keystore \
  -alias animal-genetics \
  -keyalg RSA -keysize 2048 \
  -validity 10000

# Build release APK
cd android && ./gradlew assembleRelease

# Build release AAB (recommended for Play Store)
cd android && ./gradlew bundleRelease
```

### Android Signing Configuration

**android/gradle.properties**
```properties
MYAPP_RELEASE_STORE_FILE=release.keystore
MYAPP_RELEASE_KEY_ALIAS=animal-genetics
MYAPP_RELEASE_STORE_PASSWORD=********
MYAPP_RELEASE_KEY_PASSWORD=********
```

**android/app/build.gradle**
```gradle
android {
    signingConfigs {
        release {
            storeFile file(MYAPP_RELEASE_STORE_FILE)
            storePassword MYAPP_RELEASE_STORE_PASSWORD
            keyAlias MYAPP_RELEASE_KEY_ALIAS
            keyPassword MYAPP_RELEASE_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt')
        }
    }
}
```

---

## Web Deployment

### Building for Web

```bash
# Build web bundle
expo build:web

# Or with custom webpack
npm run build:web
```

### Deployment Options

#### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**vercel.json**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "web-build/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/web-build/$1"
    }
  ]
}
```

#### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=web-build
```

#### AWS S3 + CloudFront

```bash
# Sync to S3
aws s3 sync web-build/ s3://animal-genetics-app/ --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id XXXXXXXXXXXXXX \
  --paths "/*"
```

---

## CI/CD Pipeline

### GitHub Actions Workflow

**.github/workflows/deploy.yml**
```yaml
name: Deploy

on:
  push:
    branches: [main]
  release:
    types: [published]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - uses: codecov/codecov-action@v3

  build-ios:
    needs: test
    runs-on: macos-latest
    if: github.event_name == 'release'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: npm ci
      - run: eas build --platform ios --non-interactive --profile production
      - run: eas submit --platform ios --non-interactive

  build-android:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'release'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: npm ci
      - run: eas build --platform android --non-interactive --profile production
      - run: eas submit --platform android --non-interactive

  deploy-web:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build:web
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

### EAS Build Configuration

**eas.json**
```json
{
  "cli": {
    "version": ">= 3.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "production": {
      "autoIncrement": true
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "developer@animalgenetics.edu",
        "ascAppId": "1234567890",
        "appleTeamId": "XXXXXXXXXX"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "production"
      }
    }
  }
}
```

---

## Monitoring & Analytics

### Crash Reporting

**Sentry Integration**
```bash
npm install @sentry/react-native
```

```typescript
// App.tsx
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://xxxxx@sentry.io/xxxxx',
  environment: __DEV__ ? 'development' : 'production',
  tracesSampleRate: 0.2,
});
```

### Analytics

**Firebase Analytics**
```bash
npm install @react-native-firebase/analytics
```

```typescript
// Track screen views
import analytics from '@react-native-firebase/analytics';

await analytics().logScreenView({
  screen_name: 'HomeScreen',
  screen_class: 'HomeScreen',
});

// Track custom events
await analytics().logEvent('lesson_completed', {
  lesson_id: 'les-mendel-history',
  time_spent: 15,
});
```

### Performance Monitoring

```typescript
// Track performance metrics
await analytics().logEvent('app_performance', {
  screen_load_time: 250,
  api_response_time: 150,
});
```

---

## Troubleshooting

### Common iOS Issues

| Issue | Solution |
|-------|----------|
| Pod install fails | `cd ios && pod deintegrate && pod install` |
| Code signing error | Check provisioning profile in Xcode |
| Archive fails | Clean build folder: `Product → Clean Build Folder` |

### Common Android Issues

| Issue | Solution |
|-------|----------|
| Gradle build fails | `cd android && ./gradlew clean` |
| APK won't install | Enable "Install from Unknown Sources" |
| Release build crashes | Check ProGuard rules |

### EAS Build Issues

| Issue | Solution |
|-------|----------|
| Credentials error | `eas credentials` to reconfigure |
| Build queue full | Wait or upgrade EAS plan |
| Submit fails | Check app store credentials |

### Debug Commands

```bash
# Clear all caches
npm start -- --reset-cache

# Clear Metro bundler cache
rm -rf $TMPDIR/metro-*

# Clear Watchman cache
watchman watch-del-all

# Reset iOS simulator
xcrun simctl erase all

# Clear Android build
cd android && ./gradlew clean
```

---

## Security Checklist

Before deploying to production:

- [ ] Remove all console.log statements
- [ ] Enable ProGuard/R8 for Android
- [ ] Enable Bitcode for iOS
- [ ] Configure App Transport Security
- [ ] Review and minimize permissions
- [ ] Enable certificate pinning for API calls
- [ ] Implement jailbreak/root detection
- [ ] Obfuscate sensitive logic
- [ ] Test with production API endpoints
- [ ] Review privacy policy compliance

---

## Version Management

### Semantic Versioning

```
MAJOR.MINOR.PATCH

1.0.0 → Initial release
1.0.1 → Bug fixes
1.1.0 → New features (backward compatible)
2.0.0 → Breaking changes
```

### Version Bump Script

```bash
# Bump patch version
npm version patch

# Bump minor version
npm version minor

# Bump major version
npm version major
```

---

## Support

For deployment assistance:

- **Documentation**: This guide and README.md
- **Issues**: GitHub Issues
- **Email**: devops@animalgenetics.edu

---

*Last updated: December 2024*
