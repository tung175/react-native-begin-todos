# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a React Native learning project using Expo framework, created as a template for Hỏi Dân IT's React Native tutorial series. It's designed to be a todo application built with TypeScript and follows Expo's recommended patterns.

**Key Technologies:**
- **Expo SDK 51.0.20** - The primary development platform
- **React Native 0.74.3** - Core mobile framework  
- **TypeScript 5.3.3** - Type safety and modern JavaScript features
- **Node.js v20.14.0** - Required runtime environment

## Development Commands

### Essential Commands
```bash
# Install dependencies
npm i

# Start development server with Metro bundler
npm start
# Alternative: npm run dev

# Launch on specific platforms
npm run android    # Open Android emulator/device
npm run ios        # Open iOS simulator/device  
npm run web        # Launch web version
```

### Platform-Specific Development
```bash
# Direct platform targeting
expo start --android    # Android-only development
expo start --ios        # iOS-only development  
expo start --web        # Web-only development
expo start --clear      # Clear Metro cache if needed
```

## Architecture & Code Organization

### Current Structure
This is a **single-file starter template** with all logic in `App.tsx`. As development progresses, expect to see these patterns:

**Typical React Native/Expo Patterns:**
- **App.tsx** - Main application entry point with root navigation
- **Components separation** - Reusable UI components (likely in `components/` or `src/components/`)
- **Screen-based navigation** - Individual screens for different app sections
- **Expo conventions** - Following Expo Router patterns if navigation is added

### Expected Development Patterns
When expanding this codebase, follow these Expo/React Native conventions:

**File Organization:**
```
├── App.tsx                 # Root component and app configuration
├── app.json               # Expo app configuration
├── assets/                # Static images, fonts, icons
├── components/            # Reusable UI components
├── screens/              # Screen components for navigation
├── hooks/                # Custom React hooks
├── utils/                # Helper functions and utilities
├── types/                # TypeScript type definitions
```

**Styling Approach:**
- Uses `StyleSheet.create()` pattern from React Native core
- Follows Expo's style conventions with flexbox-based layouts
- Currently uses basic styling - expect expansion to theme-based styling

### State Management Expectations
As a learning project, state management will likely progress from:
1. **useState** for local component state (current approach)
2. **useContext** for shared app state 
3. Potentially **Redux Toolkit** or **Zustand** for complex state

### TypeScript Configuration
- **Strict mode enabled** - All TypeScript strict checks active
- **Expo TypeScript base** - Extends Expo's recommended TypeScript settings
- Type-safe development expected throughout codebase expansion

## Development Environment

### Prerequisites
- **Node.js v20.14.0** (specific version requirement)
- **Expo CLI** (installed globally via `npm install -g @expo/cli`)
- **Mobile development setup**:
  - Android: Android Studio + Android SDK
  - iOS: Xcode (macOS only)

### Platform Testing
This project supports development across multiple platforms simultaneously:
- **Mobile**: iOS and Android via simulators/devices
- **Web**: Browser-based development and testing
- **Hot reloading** available across all platforms during development

## Project Context

**Learning Focus:** This template is specifically designed for educational purposes in React Native fundamentals, following the Hỏi Dân IT tutorial series structure.

**Development Stage:** Initial template state - expect significant structural changes as todo functionality is implemented.
