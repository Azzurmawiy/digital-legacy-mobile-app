# Implementation Plan - Mobile App Conversion

This plan outlines the steps to transform the Digital Legacy web application into a mobile application using **Capacitor**.

## Goal
Convert the existing Vite/React frontend into a mobile app that can run on Android and iOS, providing a native-like experience and access to device features.

## Proposed Strategy: Capacitor
[Capacitor](https://capacitorjs.com/) is a modern, cross-platform app runtime that makes it easy to build web apps that run natively on iOS, Android, and the web.

### 1. Initialization
- Install Capacitor core and CLI dependencies in the `frontend` directory.
- Initialize Capacitor with the project details (App Name: `Digital Legacy`, ID: `com.digitallegacy.app`).
- Configure the web asset directory to `dist` (Vite's build output).

### 2. Platform Integration
- Add the **Android** platform (standard for Windows development).
- Add the **iOS** platform (requires macOS for building, but the codebase will be ready).

### 3. Mobile Optimization
- **Responsive UI**: Ensure all views are mobile-optimized (touch targets, layout shifts).
- **Native Transitions**: Implement smooth transitions between screens.
- **Status Bar/Safe Areas**: Adjust the CSS to handle notches and status bars using CSS environment variables (`safe-area-inset-*`).

### 4. Build & Sync Workflow
- Update `package.json` scripts to include a `mobile:build` command:
  - `npm run build` (Vite)
  - `npx cap sync` (Copy web assets to native platforms)
- Open the project in Android Studio/Xcode for final deployment.

## Next Steps
1. Install dependencies.
2. Initialize Capacitor configuration.
3. Add Android platform.
4. Verify responsive styles.
