# exerstreak

Daily movement + nutrition streak app. Expo SDK 57 · Expo Router · NativeWind v5 · Zustand · AsyncStorage.
No accounts or backend: the onboarding profile is saved on the device.

## Setup

```bash
bun install
bun run android     # or: bun run ios / bun start
```

## Structure

```
app/
  _layout.tsx            fonts, splash (waits for fonts + saved profile), Stack
  index.tsx              redirect: no saved profile → onboarding, else tabs
  onboarding.tsx         profile setup (saved to AsyncStorage)
  food-scan.tsx          scan result, serving adjust, add to log
  routines/[id].tsx      routine detail (planks, mobility...)
  (tabs)/                index (Today), streak, nutrition, settings — floating tab bar
components/              PascalCase UI components
constants/               data, icons, images, theme
lib/                     utils, zustand stores, useProfile
global.css               @theme tokens + semantic @utility classes
type.d.ts                global app types (incl. store interfaces)
```

## Notes
- `lightningcss` is pinned to **1.30.1** (`overrides` + `resolutions`). Newer versions break `react-native-css`.
- Only the profile persists across restarts. Routine progress, streak history and the food log are in memory with demo seed data.
- App icon / splash image are not included — add them in `app.json`.
- The food-scan result is a fixed demo.
- **Icons use `@react-native-vector-icons/ionicons` + `/feather`** (the official replacement for the deprecated `@expo/vector-icons`). Their dynamic imports bundle the `.ttf` files and register them through Expo's native font API at first render, so they work in Expo Go, dev builds and on web. `metro.config.js` routes these packages to the real `react-native` (not NativeWind's CSS-interop wrapper) — without that, icon glyphs render blank on Android. Do not add the icon packages' fonts to the `expo-font` plugin; that ships them twice.
- **Text fonts** (`sans-*`) are registered under their exact family names for dev builds via the `expo-font` plugin in `app.json` (Android object format → `res/font` + `ReactFontManager.addCustomFont`; iOS → `UIAppFonts`) and are also runtime-loaded by `useFonts` in `app/_layout.tsx` for Expo Go. Changing `app.json` fonts requires a native rebuild, not a JS reload.
- If icons or fonts ever render blank in Expo Go: `npx expo start --clear`, then fully reload the app, and check the Metro terminal for `[fonts]` error lines. A stale Expo Go install can also break font registration — reinstall Expo Go from the store so its native modules match the project's SDK.
