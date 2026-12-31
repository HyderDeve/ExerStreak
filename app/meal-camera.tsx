import AppButton from "@/components/AppButton";
import { icons } from "@/constants/icons";
import { analyzeMeal, prepareMealImage } from "@/lib/MealScan";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useRef, useState } from "react";
import { ActivityIndicator, Linking, Pressable, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const MealCamera = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const camera = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const analyze = async (uri: string, width?: number, height?: number) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const prepared = await prepareMealImage(uri, width, height);
      const result = await analyzeMeal(prepared);
      router.replace({
        pathname: "/food-scan",
        params: { imageUri: prepared.uri, result: JSON.stringify(result) },
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The meal could not be analyzed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const takePhoto = async () => {
    if (!camera.current || busy) return;
    try {
      const photo = await camera.current.takePictureAsync({ quality: 0.85, skipProcessing: true });
      if (photo) await analyze(photo.uri, photo.width, photo.height);
    } catch {
      setError("The photo could not be captured. Please try again.");
      setBusy(false);
    }
  };

  const choosePhoto = async () => {
    if (busy) return;
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError("Photo library access is needed to choose a meal photo.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.85 });
    if (!result.canceled) {
      const asset = result.assets[0];
      await analyze(asset.uri, asset.width, asset.height);
    }
  };

  if (!permission) {
    return (
      <SafeAreaView className="screen items-center justify-center">
        <ActivityIndicator color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="screen px-6 pt-5">
        <Text className="screen-title">Scan a meal</Text>
        <Text className="screen-subtitle">Camera access is needed to photograph your plate.</Text>
        <View className="mt-8 items-center rounded-3xl bg-muted dark:bg-dark-muted px-6 py-12">
          <Ionicons name={icons.camera} size={48} color={colors.primary} />
          <Text className="streak-headline mt-5 text-center">Allow camera access</Text>
          <Text className="streak-sub text-center">Your photo is sent only when you choose to analyze it. You can also choose an existing photo.</Text>
        </View>
        {error ? <Text className="field-error mt-4">{error}</Text> : null}
        <View className="mt-auto gap-3 pb-2">
          <AppButton
            label={permission.canAskAgain ? "Allow camera access" : "Open settings"}
            icon="camera"
            onPress={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}
          />
          <AppButton label="Choose from library" variant="secondary" onPress={choosePhoto} />
          <AppButton label="Cancel" variant="secondary" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="screen px-6 pt-5">
      <Text className="screen-title">Scan a meal</Text>
      <Text className="screen-subtitle">Fit the whole plate in the frame.</Text>

      {error ? (
        <View className="error-card mt-3">
          <Text className="field-error">{error}</Text>
        </View>
      ) : null}

      <View className="camera-frame">
        <CameraView ref={camera} style={{ flex: 1, alignSelf: "stretch" }} facing="back" />
        <View className="camera-ring" pointerEvents="none" />
        {busy ? (
          <View className="absolute inset-0 items-center justify-center bg-black/75 px-8">
            <ActivityIndicator size="large" color={colors.primary} />
            <Text className="mt-5 text-center text-lg font-sans-bold text-white">Analyzing your meal…</Text>
            <Text className="mt-2 text-center text-sm font-sans-medium text-white">Qwen3-VL is estimating ingredients and nutrition.</Text>
          </View>
        ) : null}
      </View>

      <View className="mb-4 flex-row items-center justify-between">
        <Pressable onPress={choosePhoto} disabled={busy} className="size-12 items-center justify-center rounded-full bg-muted dark:bg-dark-muted" accessibilityLabel="Choose meal photo from library">
          <Ionicons name={icons.image} size={23} color={colors.primary} />
        </Pressable>
        <Pressable className="camera-shutter" onPress={takePhoto} disabled={busy} accessibilityRole="button" accessibilityLabel="Take meal photo">
          {busy ? <ActivityIndicator color={colors.onPrimary} /> : <View className="size-12 rounded-full bg-primary dark:bg-dark-primary" />}
        </Pressable>
        <View className="size-12" />
      </View>
      <AppButton label="Cancel" variant="secondary" onPress={() => router.back()} disabled={busy} />
      <View className="h-2" />
    </SafeAreaView>
  );
};

export default MealCamera;
