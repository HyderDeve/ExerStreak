const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = withNativewind(getDefaultConfig(__dirname));

// NativeWind swaps `react-native` for its className-aware wrappers. The icon
// packages render glyphs through <Text style={{ fontFamily: "Ionicons" }}>, and
// going through the NativeWind-wrapped Text can leave them blank on Android.
// So imports of `react-native` that come from @react-native-vector-icons/*
// bypass NativeWind and resolve to the plain react-native instead. Your own
// components keep using NativeWind as usual.
const nativewindResolve = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const origin = (context.originModulePath || "").replace(/\\/g, "/");
  if (moduleName === "react-native" && origin.includes("/@react-native-vector-icons/")) {
    // context.resolveRequest is Metro's default resolver (no NativeWind layer).
    return context.resolveRequest(context, moduleName, platform);
  }
  return nativewindResolve
    ? nativewindResolve(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
