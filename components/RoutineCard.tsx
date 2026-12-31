import Checkbox from "@/components/checkbox";
import { icons } from "@/constants/icons";
import { useTheme } from "@/lib/useTheme";
import { routineProgress } from "@/lib/utils";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Pressable, Text, View } from "react-native";

const RoutineCard = ({ routine, onPress, onToggle }: RoutineCardProps) => {
  const { colors } = useTheme();
  const { done, total, complete } = routineProgress(routine);
  const meta = total
    ? `${routine.minutes} min · ${done} of ${total} exercises`
    : `${routine.minutes} min · ${complete ? "Completed" : "Flexible plaque"}`;

  return (
    <Pressable onPress={onPress} className="routine-card" accessibilityRole="button" accessibilityLabel={`Open ${routine.title}`}>
      <View className="routine-icon">
        <Ionicons name={complete ? icons.check : routine.icon} size={20} color={colors.primary} />
      </View>
      <View className="routine-copy">
        <Text className="routine-title" numberOfLines={1}>{routine.title}</Text>
        <Text className="routine-meta" numberOfLines={1}>{meta}</Text>
      </View>
      <Pressable
        onPress={(event) => {
          event.stopPropagation();
          onToggle(!complete);
        }}
        className="size-11 items-center justify-center"
        accessibilityRole="checkbox"
        accessibilityState={{ checked: complete }}
        accessibilityLabel={`Mark ${routine.title} as ${complete ? "not done" : "done"}`}
      >
        <Checkbox checked={complete} />
      </Pressable>
    </Pressable>
  );
};

export default RoutineCard;
