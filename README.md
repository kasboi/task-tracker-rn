# Task Tracker

A simple React Native mobile app for managing tasks. Users can create, complete, and filter tasks with local persistence.

## Setup Instructions

```bash
# Install dependencies
npm install

# Start the Expo development server
npx expo start
```

Then scan the QR code with Expo Go (Android) or use the Camera app (iOS), or press `w` to open in a web browser.

## Libraries Used

| Library                                       | Why                                                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **expo**                                      | Managed React Native workflow — handles native tooling, builds, and developer experience out of the box. |
| **expo-router**                               | File-based routing for Expo apps, providing a simple navigation structure.                               |
| **@react-native-async-storage/async-storage** | Lightweight key-value storage for persisting tasks locally across app restarts.                          |
| **react-native-safe-area-context**            | Ensures UI renders within device safe areas (notches, status bars).                                      |
| **react-native-screens**                      | Native navigation primitives required by expo-router for performant screen transitions.                  |
| **expo-constants**                            | Provides system-level constants (e.g., status bar height) used by the layout.                            |
| **expo-linking**                              | Handles deep linking, required by expo-router for URL-based navigation.                                  |
| **expo-status-bar**                           | Cross-platform status bar control for consistent appearance.                                             |

## What I Would Improve Given More Time

- **Delete tasks** — add swipe-to-delete or a long-press action to remove tasks
- **Edit task titles** — tap a task title to edit it inline
- **Due dates & reminders** — add optional due dates with local push notifications
- **Search** — a search bar to quickly find tasks by title
- **Animations** — smooth transitions when adding, completing, or removing tasks
- **Dark mode** — automatic theme switching based on system preference
- **Testing** — add unit tests for the `useTasks` hook and integration tests for key flows
- **Accessibility** — improve VoiceOver / TalkBack labels and keyboard navigation
