// Ionicons rendered as SVG strokes instead of icon-font glyphs.
//
// Why: in Expo Go (SDK 58) on Android the runtime registers custom fonts
// (expo-font reports them in getLoadedFonts) but the native text pipeline
// fails to apply ANY runtime-loaded fontFamily: icon glyphs and custom text
// fonts all render as fallback. Rendering the same glyphs as SVG paths
// (react-native-svg) bypasses the broken font pipeline and works
// identically on web, Expo Go, and native builds.
//
// Path data comes from the ionicons@8.0.13 SVG sources (same glyphs the TTF
// font contains). Append new names to ICONS below when needed.

import { View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

type IconPart = { d: string; stroke: boolean } | { circ: [number, number, number] };

type IconEntry = {
  vb: string;
  parts: IconPart[];
};

const ICONS: Record<string, IconEntry> = {
    "add": {"vb": "0 0 512 512", "parts": [
      {"d": "M256 112v288M400 256H112", "stroke": true},
    ]},
    "arrow-forward": {"vb": "0 0 512 512", "parts": [
      {"d": "m268 112 144 144-144 144M392 256H100", "stroke": true},
    ]},
    "arrow-up-right-box": {"vb": "0 0 512 512", "parts": [
      {"d": "M331.636 32H464a16 16 0 0 1 16 16v132.364c0 8.836-7.163 16-16 16s-16-7.164-16-16V86.627l-51.128 51.128a58.5 58.5 0 0 0-22.591-22.663L425.373 64h-93.737c-8.836 0-16-7.163-16-16s7.164-16 16-16m42.645 83.092a58.54 58.54 0 0 0-28.59-7.456H90.546A58.547 58.547 0 0 0 32 166.182v255.273A58.543 58.543 0 0 0 90.546 480h255.272a58.543 58.543 0 0 0 58.546-58.545V166.182q-.001-1.213-.176-2.378a58.54 58.54 0 0 0-7.316-26.049L227.314 307.314c-6.249 6.248-16.379 6.248-22.628 0s-6.248-16.379 0-22.628z", "stroke": false},
    ]},
    "body-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "m199.3 295.62-30.4 172.2a24 24 0 0 0 19.5 27.8 23.76 23.76 0 0 0 27.6-19.5l21-119.9v.2s5.2-32.5 17.5-32.5h3.1c12.5 0 17.5 32.5 17.5 32.5v-.1l21 119.9a23.92 23.92 0 1 0 47.1-8.4l-30.4-172.2-4.9-29.7c-2.9-18.1-4.2-47.6.5-59.7 4-10.4 14.13-14.2 23.2-14.2H424a24 24 0 0 0 0-48H88a24 24 0 0 0 0 48h92.5c9.23 0 19.2 3.8 23.2 14.2 4.7 12.1 3.4 41.6.5 59.7Z", "stroke": true},
      {"circ": [256.0, 56.0, 40.0]},
    ]},
    "calendar-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M128 48v32M384 48v32", "stroke": true},
      {"d": "M464 160H48", "stroke": true},
      {"circ": [296.0, 232.0, 24.0]},
      {"circ": [376.0, 232.0, 24.0]},
      {"circ": [296.0, 312.0, 24.0]},
      {"circ": [376.0, 312.0, 24.0]},
      {"circ": [136.0, 312.0, 24.0]},
      {"circ": [216.0, 312.0, 24.0]},
      {"circ": [136.0, 392.0, 24.0]},
      {"circ": [216.0, 392.0, 24.0]},
      {"circ": [296.0, 392.0, 24.0]},
    ]},
    "checkmark": {"vb": "0 0 512 512", "parts": [
      {"d": "M416 128 192 384l-96-96", "stroke": true},
    ]},
    "chevron-back": {"vb": "0 0 512 512", "parts": [
      {"d": "M328 112 184 256l144 144", "stroke": true},
    ]},
    "chevron-down": {"vb": "0 0 512 512", "parts": [
      {"d": "m112 184 144 144 144-144", "stroke": true},
    ]},
    "chevron-forward": {"vb": "0 0 512 512", "parts": [
      {"d": "m184 112 144 144-144 144", "stroke": true},
    ]},
    "close": {"vb": "0 0 512 512", "parts": [
      {"d": "m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34Z", "stroke": false},
    ]},
    "create-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M384 224v184a40 40 0 0 1-40 40H104a40 40 0 0 1-40-40V168a40 40 0 0 1 40-40h167.48", "stroke": true},
      {"d": "M459.94 53.25a16.06 16.06 0 0 0-23.22-.56L424.35 65a8 8 0 0 0 0 11.31l11.34 11.32a8 8 0 0 0 11.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38M399.34 90 218.82 270.2a9 9 0 0 0-2.31 3.93L208.16 299a3.91 3.91 0 0 0 4.86 4.86l24.85-8.35a9 9 0 0 0 3.93-2.31L422 112.66a9 9 0 0 0 0-12.66l-9.95-10a9 9 0 0 0-12.71 0", "stroke": false},
    ]},
    "ellipsis-horizontal": {"vb": "0 0 512 512", "parts": [
      {"circ": [256.0, 256.0, 48.0]},
      {"circ": [416.0, 256.0, 48.0]},
      {"circ": [96.0, 256.0, 48.0]},
    ]},
    "flame-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M112 320c0-93 124-165 96-272 66 0 192 96 192 272a144 144 0 0 1-288 0", "stroke": true},
      {"d": "M320 368c0 57.71-32 80-64 80s-64-22.29-64-80 40-86 32-128c42 0 96 70.29 96 128", "stroke": true},
    ]},
    "home-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M80 212v236a16 16 0 0 0 16 16h96V328a24 24 0 0 1 24-24h80a24 24 0 0 1 24 24v136h96a16 16 0 0 0 16-16V212", "stroke": true},
      {"d": "M480 256 266.89 52c-5-5.28-16.69-5.34-21.78 0L32 256M400 179V64h-48v69", "stroke": true},
    ]},
    "log-out-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M304 336v40a40 40 0 0 1-40 40H104a40 40 0 0 1-40-40V136a40 40 0 0 1 40-40h152c22.09 0 48 17.91 48 40v40M368 336l80-80-80-80M176 256h256", "stroke": true},
    ]},
    "person-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M344 144c-3.92 52.87-44 96-88 96s-84.15-43.12-88-96c-4-55 35-96 88-96s92 42 88 96", "stroke": true},
      {"d": "M256 304c-87 0-175.3 48-191.64 138.6C62.39 453.52 68.57 464 80 464h352c11.44 0 17.62-10.48 15.65-21.4C431.3 352 343 304 256 304Z", "stroke": true},
    ]},
    "pulse": {"vb": "0 0 512 512", "parts": [
      {"d": "M432 272a48.09 48.09 0 0 0-45.25 32h-39.22l-28.35-85.06a16 16 0 0 0-30.56.66l-44.51 155.76-52.33-314a16 16 0 0 0-31.3-1.25L99.51 304H48a16 16 0 0 0 0 32h64a16 16 0 0 0 15.52-12.12l45.34-181.37 51.36 308.12A16 16 0 0 0 239.1 464h.91a16 16 0 0 0 15.37-11.6l49.8-174.28 15.64 46.94A16 16 0 0 0 336 336h50.75A48 48 0 1 0 432 272", "stroke": false},
    ]},
    "restaurant-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "m57.49 47.74 368.43 368.43a37.28 37.28 0 0 1 0 52.72 37.29 37.29 0 0 1-52.72 0l-90-91.55a32 32 0 0 1-9.2-22.43v-5.53a32 32 0 0 0-9.52-22.78l-11.62-10.73a32 32 0 0 0-29.8-7.44 48.53 48.53 0 0 1-46.56-12.63l-85.43-85.44C40.39 159.68 21.74 83.15 57.49 47.74Z", "stroke": true},
      {"d": "m400 32-77.25 77.25A64 64 0 0 0 304 154.51v14.86a16 16 0 0 1-4.69 11.32L288 192M320 224l11.31-11.31a16 16 0 0 1 11.32-4.69h14.86a64 64 0 0 0 45.26-18.75L480 112M440 72l-80 80M200 368l-99.72 100.28a40 40 0 0 1-56.56 0h0a40 40 0 0 1 0-56.56L128 328", "stroke": true},
    ]},
    "scan-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M336 448h56a56 56 0 0 0 56-56v-56M448 176v-56a56 56 0 0 0-56-56h-56M176 448h-56a56 56 0 0 1-56-56v-56M64 176v-56a56 56 0 0 1 56-56h56", "stroke": true},
    ]},
    "settings-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M262.29 192.31a64 64 0 1 0 57.4 57.4 64.13 64.13 0 0 0-57.4-57.4M416.39 256a154 154 0 0 1-1.53 20.79l45.21 35.46a10.81 10.81 0 0 1 2.45 13.75l-42.77 74a10.81 10.81 0 0 1-13.14 4.59l-44.9-18.08a16.11 16.11 0 0 0-15.17 1.75A164.5 164.5 0 0 1 325 400.8a15.94 15.94 0 0 0-8.82 12.14l-6.73 47.89a11.08 11.08 0 0 1-10.68 9.17h-85.54a11.11 11.11 0 0 1-10.69-8.87l-6.72-47.82a16.07 16.07 0 0 0-9-12.22 155 155 0 0 1-21.46-12.57 16 16 0 0 0-15.11-1.71l-44.89 18.07a10.81 10.81 0 0 1-13.14-4.58l-42.77-74a10.8 10.8 0 0 1 2.45-13.75l38.21-30a16.05 16.05 0 0 0 6-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 0 0-6.07-13.94l-38.19-30A10.81 10.81 0 0 1 49.48 186l42.77-74a10.81 10.81 0 0 1 13.14-4.59l44.9 18.08a16.11 16.11 0 0 0 15.17-1.75A164.5 164.5 0 0 1 187 111.2a15.94 15.94 0 0 0 8.82-12.14l6.73-47.89A11.08 11.08 0 0 1 213.23 42h85.54a11.11 11.11 0 0 1 10.69 8.87l6.72 47.82a16.07 16.07 0 0 0 9 12.22 155 155 0 0 1 21.46 12.57 16 16 0 0 0 15.11 1.71l44.89-18.07a10.81 10.81 0 0 1 13.14 4.58l42.77 74a10.8 10.8 0 0 1-2.45 13.75l-38.21 30a16.05 16.05 0 0 0-6.05 14.08c.33 4.14.55 8.3.55 12.47", "stroke": true},
    ]},
    "timer-outline": {"vb": "0 0 512 512", "parts": [
      {"d": "M112.91 128A191.85 191.85 0 0 0 64 254c-1.18 106.35 85.65 193.8 192 194 106.2.2 192-85.83 192-192 0-104.54-83.55-189.61-187.5-192a4.36 4.36 0 0 0-4.5 4.37V152", "stroke": true},
      {"d": "m233.38 278.63-79-113a8.13 8.13 0 0 1 11.32-11.32l113 79a32.5 32.5 0 0 1-37.25 53.26 33.2 33.2 0 0 1-8.07-7.94", "stroke": false},
    ]},
};

export type IoniconsName = string;

type Props = {
  name: IoniconsName;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

const renderIcon = ({ name, size = 24, color = "#000", style }: Props) => {
  const entry = ICONS[name as string];
  if (!entry) {
    if (__DEV__) console.warn('svg-icons: unknown icon name "' + String(name) + '"');
    return null;
  }
  return (
    <View style={style}>
      <Svg width={size} height={size} viewBox={entry.vb}>
        {entry.parts.map((p, i) =>
          "circ" in p ? (
            <Circle key={i} cx={p.circ[0]} cy={p.circ[1]} r={p.circ[2]} fill={color} />
          ) : p.stroke ? (
            <Path
              key={i}
              d={p.d}
              fill="none"
              stroke={color}
              strokeWidth={32}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <Path key={i} d={p.d} fill={color} />
          ),
        )}
      </Svg>
    </View>
  );
};

const Ionicons = renderIcon;
export default Ionicons;

// Named export for `import { Ionicons } from ...` style.
export { Ionicons };
// RoutineCard imports Feather from the icon package; same glyph set.
export const Feather = renderIcon;
// Compatibility shim for code reading .glyphMap.
export const glyphMap = Object.fromEntries(Object.keys(ICONS).map((k) => [k, k]));
