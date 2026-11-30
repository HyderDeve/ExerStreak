const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = withNativewind(getDefaultConfig(__dirname));

// NativeWind swaps every `import "react-native"` for a wrapper that only re-exports a fixed list of
// names. That list lacks `NativeComponentRegistry` and `AssetRegistry`, which these packages read
// from "react-native" (expo-router at startup -> "Cannot read property 'get' of undefined").
//
// The icon packages (@react-native-vector-icons/*, formerly @expo/vector-icons) are on the list
// for a second reason: they render every icon glyph through the `Text` they import from
// "react-native". With the NativeWind wrapper in the path, that Text is the CSS-interop Text
// (useCssElement/useNativeCss), which re-runs reactive style/guard machinery on every icon
// render. Icons must not go through the CSS interop: they render with plain inline styles
// (fontFamily, fontSize, color) and never use className, so they get the real `react-native`
// instead. This is what fixes icons rendering blank / as nothing on Android/iOS while
// className styling for app code keeps working through NativeWind.
// (@?react-native-vector-icons matches both @react-native-vector-icons/* and the legacy
// react-native-vector-icons package. Metro caches this resolution per directory, so the match
// is by package rather than by single file.)
const needsRealReactNative =
  /[\\/]node_modules[\\/](?:expo-router|expo-modules-core|expo-asset|@expo\/vector-icons|@?react-native-vector-icons)[\\/]/;

const resolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "react-native" && needsRealReactNative.test(context.originModulePath)) {
    // On web, "react-native" must keep resolving through the normal platform pipeline
    // (react-native-web); the native RN entry is only correct for iOS/Android.
    if (platform !== "web") {
      return { type: "sourceFile", filePath: require.resolve("react-native") };
    }
  }
  return resolveRequest ? resolveRequest(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
