import ExerciseRow from "@/components/ExerciseRow";
import ListHeading from "@/components/ListHeading";
import { routineProgress } from "@/lib/utils";
import { useCallback, useMemo } from "react";
import { FlatList, Text, View } from "react-native";

type ChecklistItem =
  | { type: "header"; key: string; routine: Routine }
  | { type: "exercise"; key: string; routineId: string; exercise: Exercise };


/** Flattens routines into [header, ...exercises, header, ...exercises] so one FlatList can render all of it. */
const buildItems = (routines: Routine[]): ChecklistItem[] =>
  routines.flatMap((routine) => [
    { type: "header" as const, key: `h-${routine.id}`, routine },
    ...routine.exercises.map((exercise) => ({
      type: "exercise" as const,
      key: `${routine.id}-${exercise.id}`,
      routineId: routine.id,
      exercise,
    })),
  ]);

const ExerciseChecklist = ({ routines, onToggle, header, footer }: ExerciseChecklistProps) => {
  const items = useMemo(() => buildItems(routines), [routines]);

  const renderItem = useCallback(
    ({ item }: { item: ChecklistItem }) => {
      if (item.type === "header") {
        const { done, total } = routineProgress(item.routine);
        return (
          <View className="mt-4">
            <ListHeading title={item.routine.title} meta={`${done} of ${total} done`} />
          </View>
        );
      }
      return <ExerciseRow exercise={item.exercise} onPress={() => onToggle(item.routineId, item.exercise.id)} />;
    },
    [onToggle],
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.key}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      contentContainerClassName="pb-30"
      ListHeaderComponent={header}
      ListFooterComponent={footer}
      ListEmptyComponent={<Text className="empty-state">No exercises yet.</Text>}
    />
  );
};

export default ExerciseChecklist;
