import '@/global.css';
import { colors } from '@/constants/theme';
import { useDailyReset } from '@/lib/useDailyReset';
import { useProfile } from '@/lib/useProfile';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

const RootLayoutContent = () => {
  const { hasHydrated } = useProfile();
  useDailyReset();

  // Text fonts only. Icon fonts (Ionicons, Feather) are NOT listed here on purpose: the
  // @react-native-vector-icons packages bundle their own .ttf files and register them through
  // expo-font themselves, in Expo Go and in EAS builds alike.
  const [fontsLoaded, fontError] = useFonts({
    'sans-regular': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
    'sans-bold': require('../assets/fonts/PlusJakartaSans-Bold.ttf'),
    'sans-semibold': require('../assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    'sans-medium': require('../assets/fonts/PlusJakartaSans-Medium.ttf'),
    'sans-light': require('../assets/fonts/PlusJakartaSans-Light.ttf'),
    'sans-extrabold': require('../assets/fonts/PlusJakartaSans-ExtraBold.ttf'),
  });

  useEffect(() => {
    if (fontError) console.error('[fonts] failed to load:', fontError);
  }, [fontError]);

  const fontsReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (fontsReady && hasHydrated) {
      SplashScreen.hideAsync();
    }
  }, [fontsReady, hasHydrated]);

  if (!fontsReady || !hasHydrated) return null;

  return (
    <>
      <StatusBar style="dark" />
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
