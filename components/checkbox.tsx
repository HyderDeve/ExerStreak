import { icons } from "@/constants/icons";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import clsx from "clsx";
import { View } from "react-native";

const Checkbox = ({ checked }: { checked: boolean }) => {
  const { colors } = useTheme();
  return (
    <View className={clsx("checkbox", checked && "checkbox-checked")}>
      {checked ? <Ionicons name={icons.check} size={16} color={colors.onPrimary} /> : null}
    </View>
  );
};

export default Checkbox;
