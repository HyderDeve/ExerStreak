import AppButton from "@/components/AppButton";
import ExerciseRow from "@/components/ExerciseRow";
import ListHeading from "@/components/ListHeading";
import ProgressBar from "@/components/ProgressBar";
import { icons } from "@/constants/icons";
import { useRoutineStore } from "@/lib/routineStore";
import { useTheme } from "@/lib/useTheme";
import { computeStreak, routineProgress } from "@/lib/utils";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { styled } from "nativewind";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const RoutineDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();

  const routine = useRoutineStore((s) => s.routines.find((r) => r.id === id));
  const completedDates = useRoutineStore((s) => s.completedDates);
  const toggleExercise = useRoutineStore((s) => s.toggleExercise);
  const completeNext = useRoutineStore((s) => s.completeNext);

  if (!routine) return <Redirect href="/(tabs)" />;

  const { done, total, ratio, complete } = routineProgress(routine);
  const streak = computeStreak(completedDates);

  return (
    <SafeAreaView className="screen px-6 pt-5">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-6">
        <View className="flex-row items-center justify-between">
          <Pressable onPress={() => router.back()} className="back-row">
            <Ionicons name={icons.back} size={18} color={colors.foreground} />
            <Text className="back-text">Today</Text>
          </Pressable>
          <View className="pill">
            <Ionicons name={icons.flame} size={14} color={colors.primary} />
            <Text className="pill-text">{streak} {streak === 1 ? "day" : "days"}</Text>
          </View>
        </View>

        <Text className="eyebrow mt-6">{routine.tagline}</Text>
        <Text className="detail-title">{routine.title}</Text>
        <Text className="detail-copy">{routine.description}</Text>
        <View className="detail-meta">
          <Ionicons name={icons.timer} size={13} color={colors.mutedForeground} />
          <Text className="detail-meta-text">
            {total ? `${routine.minutes} min with rests · ${total} exercises` : `${routine.minutes} min · Flexible plaque`}
          </Text>
        </View>

        <View className="progress-card">
          <View className="progress-card-row">
            <Text className="progress-card-title">{total ? `${done} of ${total} complete` : complete ? "Plaque complete" : "Flexible routine"}</Text>
            <Text className="list-meta text-primary dark:text-dark-primary">{total ? `${total - done} to go` : complete ? "Done" : "No checklist"}</Text>
          </View>
          <ProgressBar value={ratio} />
        </View>

        {total ? (
          <>
            <View className="mt-6">
              <ListHeading title="Your exercises" meta="Check off as you go" />
            </View>
            {routine.exercises.map((exercise) => (
              <ExerciseRow
                key={exercise.id}
                exercise={exercise}
                onPress={() => toggleExercise(routine.id, exercise.id)}
              />
            ))}
          </>
        ) : (
          <View className="progress-card">
            <Text className="progress-card-title">No exercise checklist</Text>
            <Text className="detail-copy">Complete this activity your own way, then mark the plaque done.</Text>
          </View>
        )}
      </ScrollView>

      <View className="pb-2 pt-2 screen-body">
        <AppButton
          label={complete ? "Back to today" : total ? "Continue routine" : "Mark plaque done"}
          onPress={() => {
            if (complete) {
              router.back();
              return;
            }
            completeNext(routine.id);
          }}
        />
        <Text className="footer-note">
          {complete ? "Routine complete. Nice work." : total ? `Complete all ${total} to finish this routine.` : "No checklist needed. Mark it done when you finish."}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default RoutineDetails;
