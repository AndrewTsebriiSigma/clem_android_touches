# TOUCHES — Expo React Native App (iOS + Android)

TOUCHES by **Footballer Athletics™** (founded by Coach Clem Murdock) is an
offline-first player-development companion. Built with Expo React Native and
converted from the legacy React web app, using the latest visual design from
the `FA-TOUCHES-LOGOS` brand pack.

All player data is stored **locally on the device** (AsyncStorage). The only
feature that needs the internet is the AI Football Coach — and it degrades
gracefully to an on-device coach when offline.

## Tech stack

- **Expo SDK 54** + React Native 0.81 + TypeScript
- **React Navigation** — bottom tabs + native stack
- **AsyncStorage** — on-device persistence
- **expo-print / expo-sharing** — PDF export & share
- **expo-image-picker** — player photo
- **react-native-svg** — lineup pitch
- **@expo-google-fonts/barlow** — Barlow / Barlow Condensed type system

## Getting started

```bash
npm install
npm start          # scan QR with Expo Go (same Wi‑Fi) or npm run start:tunnel
```

**Expo Go:** This project targets **SDK 54**, compatible with **Expo Go from the App Store (iOS) and Google Play (Android)**. No sideloading or TestFlight required for basic testing.

Useful scripts:

```bash
npm run start:tunnel  # different networks; uses Expo ws-tunnel (boltexpo.dev), not ngrok
npm run stop            # free ports 8081/8082 if Metro is stuck
npm run ios             # iOS Simulator (requires Xcode)
npm run android         # Android emulator / device
npm run typecheck       # tsc --noEmit
```

## Sharing with remote testers

1. On your Mac, run **`npm run start:tunnel`** and leave that terminal open.
2. In a **second terminal**, run **`npm run tunnel:url`** — copy that exact `exp://…boltexpo.dev` string and send it as **plain text** (more reliable than a QR screenshot).
3. Confirm the URL contains **`boltexpo.dev`**. If it contains **`exp.direct`**, the link is stale — restart the tunnel and run `tunnel:url` again.

**Tester steps**

1. Install **Expo Go** (App Store / Google Play).
2. Force-close Expo Go completely, then reopen it.
3. On the home screen, remove any old **TOUCHES** entry from **Recently opened** (long-press → remove).
4. Tap **Enter URL manually** and paste the `exp://…boltexpo.dev` link you were sent.
5. Before tapping Connect, verify the URL ends with **`.boltexpo.dev`** — not `exp.direct`.

**Android:** Enter URL manually in Expo Go, or scan a live QR from your screen (not a screenshot in chat if avoidable).

**iPhone:** Camera scan works, but **Enter URL manually** in Expo Go is most reliable for remote testers.

**If they see `exp.direct` or `ERR_NGROK_3200`**

That is an **old cached link**, not the one you just sent. The error screen shows the URL Expo Go actually tried — if it says `exp.direct`, they did not open your new link. Have them go **Go Home**, clear recent projects, and paste the fresh `npm run tunnel:url` output again.

**Do not send** links containing `exp.direct` — those are from the old ngrok tunnel and will show “endpoint is offline”.

## Project structure

```
src/
  components/
    layout/   AppHeader, FAFooter, ScreenHeader, ScreenWrapper
    ui/       AppText, Button, Card, Chip, IconTile, Input, Slider, StatCard, SectionTitle, Wordmark
  context/    AppProvider (profile, career, settings, community foot tracker)
  hooks/      useLiveClock
  lib/        constants (content), appContext (AI RAG snapshot)
  navigation/ RootNavigator, AppTabs, types
  screens/    Splash, Register, Home, TouchCounter, Stats, Passport, AICoach,
              Challenge30, MatchDayPrep, Reflection, Evaluation, Lineup, Roster,
              NoteToCoach, Settings, PrivacyPolicy, Terms
  services/   aiService (coach client), pdfService (PDF/share)
  storage/    AsyncStorage layer + typed getters/setters
  theme/      colors, typography, spacing
  types/      shared TypeScript models
api/
  coach.js    Vercel serverless AI Coach (LangChain + OpenAI) — deploy separately
```

## AI Football Coach backend

The coaching backend keeps the OpenAI key **off the device**. Deploy
`api/coach.js` as a Vercel serverless function (it uses
`@langchain/openai` + `@langchain/core`) and set:

```bash
# .env (copy from .env.example)
EXPO_PUBLIC_COACH_API_URL=https://your-deployment.vercel.app/api/coach
```

Server env on Vercel: `OPENAI_API_KEY` (and optional `OPENAI_MODEL`).

If no URL is configured, or the request fails/offline, the app uses the built-in
keyword coach so the screen always works (see `src/services/aiService.ts`).

## Android build (EAS)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview      # installable APK for testing
eas build -p android --profile production    # AAB for Google Play
```

App identity (do not change after publishing): `com.footballerathletics.touches`.

## V1 scope

Splash/registration, Home dashboard, Touch Counter, Player Stats + Passport,
AI Coach, 30-Day Challenge, Match Day Prep, Reflection, Evaluation (7 sections /
36 criteria), Lineup, Roster, Note to Coach, Settings, Privacy Policy, Terms.