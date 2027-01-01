import Avatar from "@/components/Avatar";
import ListHeading from "@/components/ListHeading";
import Logo from "@/components/logo";
import ProgressBar from "@/components/ProgressBar";
import RoutineCard from "@/components/RoutineCard";
import { DAILY_TAGLINE } from "@/constants/data";
import { useRoutineStore } from "@/lib/routineStore";
import { useProfile } from "@/lib/useProfile";
import { computeStreak, formatLongDate, routineProgress } from "@/lib/utils";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Today = () => {
  const router = useRouter();
  const { profile, displayName } = useProfile();
  const routines = useRoutineStore((state) => state.routines);
  const completedDates = useRoutineStore((state) => state.completedDates);
  const setRoutineDone = useRoutineStore((state) => state.setRoutineDone);
  const doneCount = routines.filter((routine) => routineProgress(routine).complete).length;
  const streak = computeStreak(completedDates);

  return (
    <SafeAreaView className="screen">
      <View className="screen-body w-full max-w-140 flex-1 self-center">
        <FlatList
          data={routines}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-30"
          ItemSeparatorComponent={() => <View className="h-4" />}
          renderItem={({ item }) => (
            <RoutineCard
              routine={item}
              onPress={() => router.push({ pathname: "/routines/[id]", params: { id: item.id } })}
              onToggle={(done) => setRoutineDone(item.id, done)}
            />
          )}
          ListHeaderComponent={
            <>
              <View className="home-header">
                <Logo />
                <Avatar name={displayName} uri={profile?.avatarUri} onPress={() => router.push("/(tabs)/settings")} />
              </View>

              <Text className="home-date">{formatLongDate()}</Text>
              <Text className="home-title">{DAILY_TAGLINE}</Text>

              <View className="mt-8">
                <ListHeading title="Today’s routines" meta={`${doneCount} of ${routines.length} complete`} />
              </View>
              <View className="mb-5">
                <ProgressBar value={routines.length ? doneCount / routines.length : 0} />
              </View>
            </>
          }
          ListFooterComponent={
            <View className="mt-6">
              <Text className="text-center text-lg font-sans-extrabold text-primary dark:text-dark-primary">
                {streak} {streak === 1 ? "day" : "days"} streak
              </Text>
              <Text className="footer-note">• Small steps. Stronger habits.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default Today;
