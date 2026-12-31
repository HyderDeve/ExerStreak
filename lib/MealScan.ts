import Constants from "expo-constants";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import { Platform } from "react-native";

export type PreparedMealImage = {
  uri: string;
  base64: string;
};

const numericFields = ["kcal", "protein", "carbs", "fat", "fiber", "sugars", "sodium", "saturatedFat"] as const;

export const parseMealScanResult = (value: unknown): MealScanResult | null => {
  if (!value || typeof value !== "object") return null;
  const result = value as Record<string, unknown>;
  if (
    typeof result.name !== "string" ||
    typeof result.description !== "string" ||
    typeof result.serving !== "string" ||
    !numericFields.every((field) => typeof result[field] === "number" && Number.isFinite(result[field]) && (result[field] as number) >= 0)
  ) {
    return null;
  }
  return result as unknown as MealScanResult;
};

const apiUrl = () => {
  if (process.env.EXPO_PUBLIC_MEAL_SCAN_API_URL) return process.env.EXPO_PUBLIC_MEAL_SCAN_API_URL;
  const developmentHost = Constants.expoConfig?.hostUri?.split(":")[0];
  if (developmentHost) return `http://${developmentHost}:3000/api/analyze-meal`;
  if (Platform.OS === "web") return "http://localhost:3000/api/analyze-meal";
  throw new Error("Set EXPO_PUBLIC_MEAL_SCAN_API_URL to your deployed meal-scan proxy URL.");
};

export const prepareMealImage = async (uri: string, width?: number, height?: number): Promise<PreparedMealImage> => {
  const longestSide = Math.max(width ?? 0, height ?? 0);
  const resize = longestSide > 1280 ? ((width ?? 0) >= (height ?? 0) ? { width: 1280 } : { height: 1280 }) : null;
  const image = await manipulateAsync(uri, resize ? [{ resize }] : [], {
    compress: 0.8,
    format: SaveFormat.JPEG,
    base64: true,
  });
  if (!image.base64) throw new Error("The photo could not be prepared. Please try another image.");
  return { uri: image.uri, base64: image.base64 };
};

export const analyzeMeal = async (image: PreparedMealImage): Promise<MealScanResult> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60_000);
  try {
    const response = await fetch(apiUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: `data:image/jpeg;base64,${image.base64}` }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const message = typeof payload?.error === "string" ? payload.error : "The meal could not be analyzed. Please try again.";
      throw new Error(message);
    }
    const result = parseMealScanResult(payload);
    if (!result) throw new Error("The analysis returned an incomplete result. Please try a clearer photo.");
    return result;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("The analysis timed out. Check your connection and try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
};
