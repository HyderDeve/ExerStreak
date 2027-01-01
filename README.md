# Exerstreak

Daily movement and nutrition tracking. Expo SDK 58 · Expo Router · NativeWind 5 · Zustand · AsyncStorage.

The app includes two-step onboarding, selectable and custom routine plaques, daily checklists, streak history, manual food entries, avatar photos, automatic light/dark mode, and AI-assisted meal scanning. Profile, routines, completed dates, reset state, avatars, and food entries persist on the device. There is no seeded history, pre-completed demo exercise, or fixed meal-scan result.

## Run the app

```bash
bun install
bun start
```

Open the project in Expo Go on Android, or use `bun run web` for the web preview. `bun run android` and `bun run ios` create native development builds when needed.

## Meal scanning

Scanning uses a real camera or library photo and the Apache-2.0 **Qwen3-VL-8B-Instruct** vision-language model. The included Bun proxy connects to OpenRouter by default and can also target a self-hosted OpenAI-compatible vision endpoint. The provider credential exists only on the server; the app never receives it.

1. Copy `.env.example` to `.env` and set `OPENROUTER_API_KEY` on the proxy machine.
2. Start the proxy and Expo in separate terminals:

```bash
bun run scan-server
bun start
```

During Expo development, the native app derives the proxy host from Metro and uses port `3000`, so the phone and proxy must be on the same network. If that host cannot be derived, set `EXPO_PUBLIC_MEAL_SCAN_API_URL` to the proxy's `/api/analyze-meal` URL. Web falls back to `http://localhost:3000/api/analyze-meal`.

Optional server settings:

- `MEAL_SCAN_API_URL`: OpenAI-compatible chat-completions endpoint.
- `MEAL_SCAN_MODEL`: vision-capable model identifier.
- `MEAL_SCAN_API_KEY`: generic provider credential; `OPENROUTER_API_KEY` takes precedence.
- `PORT`: proxy port, default `3000`.

The proxy exposes `GET /health` and `POST /api/analyze-meal`. Photos are resized and compressed before upload. Results are estimates and remain editable until the user explicitly adds them to the food log.

For a production build, deploy the proxy at an HTTPS URL and set `EXPO_PUBLIC_MEAL_SCAN_API_URL` to that public endpoint. Protect a publicly deployed proxy with appropriate authentication, authorization, rate limits, and provider spending limits; never convert the provider key into an `EXPO_PUBLIC_` variable.

## Structure

```text
app/
  _layout.tsx             fonts, splash, store hydration, daily reset, theme
  onboarding.tsx          profile/avatar and routine-plaque setup
  meal-camera.tsx         camera/gallery capture and analysis states
  food-scan.tsx           editable scan result and serving adjustment
  routines/[id].tsx       standard and custom routine details
  (tabs)/                 Today, Streak, History, Nutrition, Settings
components/               shared PascalCase UI components
constants/                catalogs, icons, and light/dark design tokens
lib/                      Zustand stores, streak logic, hooks, meal client
server/MealScanServer.ts  server-only vision provider proxy
global.css                semantic NativeWind utilities and dark variants
type.d.ts                 global app and store types
```

## Verification

```bash
bun test
bunx tsc --noEmit
bun run lint
```

## Notes

- Use Bun/Bunx and retain `bun.lock`; do not create `package-lock.json`.
- `lightningcss` is pinned to **1.30.1** (`overrides` and `resolutions`). Newer versions break `react-native-css`.
- The app follows the operating system's color scheme. Raw palettes live in `constants/theme.ts`; shared semantic classes live in `global.css`.
- Icons use `@react-native-vector-icons/ionicons` and `/feather`. `metro.config.js` routes these packages to the real `react-native` runtime so glyphs work on Android and web. Do not register their fonts again through `expo-font`.
- Plus Jakarta Sans is registered under the `sans-*` family names in `app.json` and loaded at runtime for Expo Go. Changing native font registration requires a rebuild.
- If icons or fonts render blank in Expo Go, run `bunx expo start --clear`, fully reload the app, and check Metro for font errors. An outdated Expo Go installation may not match the project's SDK.
- The app icon setting remains commented out in `app.json` until an icon is selected.
