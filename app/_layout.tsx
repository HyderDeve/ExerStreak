import '@/global.css';
import { colors } from '@/constants/theme';
import { useDailyReset } from '@/lib/useDailyReset';
import { useProfile } from '@/lib/useProfile';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, loadAsync } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

const RootLayoutContent = () => {
  const { hasHydrated } = useProfile();
  useDailyReset();

  const [fontsLoaded, fontError] = useFonts({
    // Preload the icon font so icons render on the first frame instead of waiting on a per-icon load.
    ...Ionicons.font,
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

  // On native, `useFonts` fires the load and returns true immediately, so a failed download
  // (flaky Wi-Fi / tunnel between the phone and the Metro server) would otherwise stay silent
  // and every icon would render blank with no clue why. Re-await the icon font here so any
  // failure is logged with the font name that failed.
  useEffect(() => {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      loadAsync({ ...Ionicons.font }).catch((error: unknown) =>
        console.error('[fonts] icon font failed to load (icons will render blank):', error)
      );
    }
  }, []);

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