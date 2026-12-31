import ExerciseChecklist from "@/components/ExerciseChecklist";
import ProgressBar from "@/components/ProgressBar";
import { icons } from "@/constants/icons";
import { useRoutineStore } from "@/lib/routineStore";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Exercises = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const routines = useRoutineStore((s) => s.routines);
  const toggleExercise = useRoutineStore((s) => s.toggleExercise);

  const all = routines.flatMap((r) => r.exercises);
  const done = all.filter((e) => e.done).length;
  const ratio = all.length ? done / all.length : 0;

  return (
    <SafeAreaView className="screen px-6 pt-5">
      <ExerciseChecklist
        routines={routines}
        onToggle={toggleExercise}
        header={
          <View className="mb-2">
            <Pressable onPress={() => router.back()} className="back-row">
              <Ionicons name={icons.back} size={18} color={colors.foreground} />
              <Text className="back-text">Back</Text>
            </Pressable>
            <Text className="screen-title mt-6">All exercises</Text>
            <Text className="screen-subtitle">
              {done} of {all.length} done today
            </Text>
            <View className="mt-4">
              <ProgressBar value={ratio} />
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Exercises;
