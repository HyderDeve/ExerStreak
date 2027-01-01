import "@/global.css";
import { useFoodStore } from "@/lib/foodStore";
import { useRoutineStore } from "@/lib/routineStore";
import { useDailyReset } from "@/lib/useDailyReset";
import { useProfile } from "@/lib/useProfile";
import { useTheme } from "@/lib/useTheme";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

const RootLayoutContent = () => {
  const { hasHydrated: profileHydrated } = useProfile();
  const routineHydrated = useRoutineStore((state) => state.hasHydrated);
  const foodHydrated = useFoodStore((state) => state.hasHydrated);
  const storesReady = profileHydrated && routineHydrated && foodHydrated;
  const { colors, isDark } = useTheme();
  useDailyReset(storesReady);

  const [fontsLoaded, fontError] = useFonts({
    "sans-regular": require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "sans-bold": require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-semibold": require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "sans-medium": require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-light": require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    "sans-extrabold": require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (fontError) console.error("[fonts] failed to load:", fontError);
  }, [fontError]);

  const fontsReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (fontsReady && storesReady) SplashScreen.hideAsync();
  }, [fontsReady, storesReady]);

  if (!fontsReady || !storesReady) return null;

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
    </>
  );
};

const RootLayout = () => (
  <SafeAreaProvider>
    <RootLayoutContent />
  </SafeAreaProvider>
);

export default RootLayout;
