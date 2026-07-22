# React Native Learning

A React Native family health companion app — built while learning mobile development with React Native, Firebase, and TypeScript. The main app lives in [`ReactApp/`](ReactApp).

## About the app

The app helps a family keep track of medications, appointments, and each other's care needs in one place. After signing in, a shared home dashboard shows today's reminders and appointments at a glance, backed by Firebase so updates sync live across devices.

### Features

- **Authentication** — sign up, log in, and reset password via Firebase Auth
- **Home dashboard** — a daily summary of medications due, appointments, and missed reminders
- **Reminders** — add, edit, and track medication/task reminders
- **Appointments** — add and edit upcoming appointments
- **Family** — add and manage family members
- **Profile** — view and edit your own profile
- **Live sync** — reminders and appointments update in real time via Firebase Realtime Database
- **Local session** — logged-in user info is cached with `AsyncStorage`

### Tech stack

- [React Native](https://reactnative.dev) 0.82 + [React](https://react.dev) 19
- TypeScript
- [React Navigation](https://reactnavigation.org) (native stack)
- [Firebase](https://firebase.google.com) — Authentication + Realtime Database
- `@react-native-async-storage/async-storage` for local persistence

## Getting started

> Make sure you've completed the React Native [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide first.

```sh
cd ReactApp
npm install
```

### Run Metro

```sh
npm start
```

### Run on Android

```sh
npm run android
```

### Run on iOS

CocoaPods dependencies need to be installed first (only needed on first clone or after native dependency updates):

```sh
bundle install
bundle exec pod install
```

Then:

```sh
npm run ios
```

## Project structure

```
ReactApp/
├── App.tsx           # Navigation stack and app entry point
├── firebaseConfig.js # Firebase initialization (Auth + Realtime Database)
├── screens/          # All app screens (auth, home, reminders, appointments, family, profile)
└── android/, ios/    # Native platform projects
```
