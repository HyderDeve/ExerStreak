import { icons } from "@/constants/icons";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

const Logo = () => {
  const { colors } = useTheme();
  return (
    <View className="logo-row">
      <Ionicons name={icons.pulse} size={22} color={colors.primary} />
      <Text className="logo-text">Exerstreak</Text>
    </View>
  );
};

export default Logo;
