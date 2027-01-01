import { icons } from "@/constants/icons";
import type { IconKey } from "@/constants/icons";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import clsx from "clsx";
import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: IconKey | null;
  variant?: "primary" | "secondary" | "danger";
};

const AppButton = ({ label, onPress, disabled, loading, icon = "arrow", variant = "primary" }: Props) => {
  const { colors } = useTheme();
  const inactive = disabled || loading;
  const foreground = variant === "danger" ? "#ffffff" : colors.onPrimary;

  if (variant === "secondary") {
    return (
      <Pressable className="button-secondary" onPress={onPress} disabled={inactive} accessibilityRole="button" accessibilityState={{ disabled: inactive, busy: loading }}>
        {loading ? <ActivityIndicator color={colors.primary} /> : <Text className="button-secondary-text">{label}</Text>}
      </Pressable>
    );
  }

  return (
    <Pressable
      className={clsx("button", variant === "danger" && "button-danger", inactive && "button-disabled")}
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
    >
      <Text className={variant === "danger" ? "text-base font-sans-bold text-white" : "button-text"}>{label}</Text>
      {loading ? <ActivityIndicator color={foreground} /> : icon ? <Ionicons name={icons[icon]} size={18} color={foreground} /> : null}
    </Pressable>
  );
};

export default AppButton;
