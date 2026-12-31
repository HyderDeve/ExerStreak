import { darkColors, lightColors } from "@/constants/theme";
import { useColorScheme } from "react-native";

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return { colorScheme, isDark, colors: isDark ? darkColors : lightColors };
};
