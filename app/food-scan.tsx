import AppButton from "@/components/AppButton";
import FormField from "@/components/FormField";
import MacroSummary from "@/components/MacroSummary";
import { SERVINGS } from "@/constants/data";
import { icons } from "@/constants/icons";
import { useFoodStore } from "@/lib/foodStore";
import { parseMealScanResult } from "@/lib/MealScan";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const numberValue = (value: string) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

const parseResult = (value?: string): MealScanResult | null => {
  if (!value) return null;
  try {
    return parseMealScanResult(JSON.parse(value));
  } catch {
    return null;
  }
};

const FoodScan = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ imageUri?: string; result?: string }>();
  const initial = parseResult(params.result);
  const addEntry = useFoodStore((state) => state.addEntry);
  const [servingIndex, setServingIndex] = useState(1);
  const [name, setName] = useState(initial?.name ?? "");
  const [kcal, setKcal] = useState(initial?.kcal.toString() ?? "");
  const [protein, setProtein] = useState(initial?.protein.toString() ?? "");
  const [carbs, setCarbs] = useState(initial?.carbs.toString() ?? "");
  const [fat, setFat] = useState(initial?.fat.toString() ?? "");

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/nutrition");
  };

  if (!initial) {
    return (
      <SafeAreaView className="screen justify-center px-6">
        <Text className="screen-title">No scan result</Text>
        <Text className="screen-subtitle mb-6">Take a meal photo before opening this screen.</Text>
        <AppButton label="Back to nutrition" onPress={() => router.replace("/(tabs)/nutrition")} />
      </SafeAreaView>
    );
  }

  const serving = SERVINGS[servingIndex];
  const valid = name.trim().length > 0 && numberValue(kcal) > 0;

  const adjustServing = () => {
    const nextIndex = (servingIndex + 1) % SERVINGS.length;
    const ratio = SERVINGS[nextIndex].factor / serving.factor;
    const scaled = (value: string) => (Math.round(numberValue(value) * ratio * 10) / 10).toString();
    setKcal(scaled(kcal));
    setProtein(scaled(protein));
    setCarbs(scaled(carbs));
    setFat(scaled(fat));
    setServingIndex(nextIndex);
  };

  const handleAdd = () => {
    if (!valid) return;
    addEntry({ name: name.trim(), kcal: numberValue(kcal), protein: numberValue(protein), carbs: numberValue(carbs), fat: numberValue(fat) });
    router.replace("/(tabs)/nutrition");
  };

  const extras = [
    { label: "Fiber", value: initial.fiber, unit: "g" },
    { label: "Sugars", value: initial.sugars, unit: "g" },
    { label: "Sodium", value: initial.sodium, unit: "mg" },
    { label: "Sat. fat", value: initial.saturatedFat, unit: "g" },
  ];

  return (
    <SafeAreaView className="screen px-6 pt-5">
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerClassName="pb-6">
          <View className="flex-row items-center justify-between">
            <Pressable onPress={goBack} hitSlop={10} className="back-row p-1" accessibilityRole="button" accessibilityLabel="Go back">
              <Ionicons name={icons.back} size={20} color={colors.foreground} />
            </Pressable>

            <Text className="routine-title">Food scan</Text>

            <Pressable onPress={() => router.push("/meal-camera")} hitSlop={10} className="p-1" accessibilityRole="button" accessibilityLabel="Retake photo">
              <Ionicons name={icons.camera} size={20} color={colors.foreground} />
            </Pressable>
          </View>

          <View className="scan-hero">
            <Image source={{ uri: params.imageUri }} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
            <View className="absolute inset-x-0 bottom-3 items-center">
              <View className="scan-badge">
                <Ionicons name={icons.check} size={12} color="#fff" />
                <Text className="scan-badge-text">Analysis complete · review before saving</Text>
              </View>
            </View>
          </View>

          <View className="mt-4">
            <Text className="list-title">Your meal</Text>
            <Text className="routine-meta">{initial.description || "Review the estimate and adjust anything that looks different."}</Text>
          </View>

          <View className="mt-4 gap-3">
            <FormField label="Meal name" value={name} onChangeText={setName} autoCapitalize="sentences" maxLength={120} />
            <Pressable className="serving-box mt-0" onPress={adjustServing} accessibilityRole="button" accessibilityLabel="Adjust serving amount">
              <View className="flex-1 pr-3">
                <Text className="list-meta">Serving amount</Text>
                <Text className="info-value">{serving.label}</Text>
                <Text className="routine-meta" numberOfLines={1}>Base estimate: {initial.serving}</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Text className="routine-status">Adjust</Text>
                <Ionicons name={icons.down} size={14} color={colors.primary} />
              </View>
            </Pressable>

            <MacroSummary kcal={numberValue(kcal)} protein={numberValue(protein)} carbs={numberValue(carbs)} fat={numberValue(fat)} note="Estimated from scan" />

            <FormField label="Calories" value={kcal} onChangeText={setKcal} unit="kcal" keyboardType="decimal-pad" />
            <View className="row-gap">
              <FormField label="Protein" value={protein} onChangeText={setProtein} unit="g" keyboardType="decimal-pad" />
              <FormField label="Carbs" value={carbs} onChangeText={setCarbs} unit="g" keyboardType="decimal-pad" />
              <FormField label="Fat" value={fat} onChangeText={setFat} unit="g" keyboardType="decimal-pad" />
            </View>
          </View>

          <Text className="field-label mt-5">Additional nutrients</Text>
          <View className="nutrient-grid">
            {extras.map((extra) => (
              <View key={extra.label}>
                <Text className="list-meta">{extra.label}</Text>
                <Text className="info-value">{Math.round(extra.value * serving.factor)} {extra.unit}</Text>
              </View>
            ))}
          </View>
          <Text className="list-meta mt-4 leading-4">
            Scan estimates may vary with portions and ingredients. Review your meal before adding it.
          </Text>
        </ScrollView>

        <View className="pb-2 pt-2">
          <AppButton label="Add to food log" icon="add" onPress={handleAdd} disabled={!valid} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default FoodScan;
