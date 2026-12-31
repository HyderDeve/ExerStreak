import AsyncStorage from "@react-native-async-storage/async-storage";
import { DEFAULT_ROUTINE_IDS, ROUTINES } from "@/constants/data";
import { dateKey, routineProgress } from "@/lib/utils";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const cloneRoutine = (routine: Routine): Routine => ({
  ...routine,
  exercises: routine.exercises.map((exercise) => ({ ...exercise })),
});

const syncToday = (routines: Routine[], dates: string[]) => {
  const today = dateKey();
  const allDone = routines.length > 0 && routines.every((routine) => routineProgress(routine).complete);
  const rest = dates.filter((date) => date !== today);
  return allDone ? [...rest, today] : rest;
};

const resetRoutine = (routine: Routine): Routine => ({
  ...routine,
  done: false,
  exercises: routine.exercises.map((exercise) => ({ ...exercise, done: false })),
});

export const useRoutineStore = create<RoutineStore>()(
  persist(
    (set) => ({
      routines: DEFAULT_ROUTINE_IDS.map((id) => cloneRoutine(ROUTINES.find((routine) => routine.id === id)!)),
      customRoutines: [],
      completedDates: [],
      lastActiveDate: dateKey(),
      hasHydrated: false,

      resetIfNewDay: () =>
        set((state) => {
          if (state.lastActiveDate === dateKey()) return state;
          const routines = state.routines.map(resetRoutine);
          return {
            routines,
            lastActiveDate: dateKey(),
            completedDates: syncToday(routines, state.completedDates),
          };
        }),

      setSelectedRoutineIds: (selectedIds) =>
        set((state) => {
          const available = [...ROUTINES, ...state.customRoutines];
          const routines = selectedIds
            .map((id) => state.routines.find((routine) => routine.id === id) ?? available.find((routine) => routine.id === id))
            .filter((routine): routine is Routine => !!routine)
            .map(cloneRoutine);
          return { routines, completedDates: syncToday(routines, state.completedDates) };
        }),

      addCustomRoutine: (routine) =>
        set((state) => ({ customRoutines: [...state.customRoutines, cloneRoutine(routine)] })),

      setRoutineDone: (routineId, done) =>
        set((state) => {
          const routines = state.routines.map((routine) =>
            routine.id !== routineId
              ? routine
              : {
                  ...routine,
                  done,
                  exercises: routine.exercises.map((exercise) => ({ ...exercise, done })),
                },
          );
          return { routines, completedDates: syncToday(routines, state.completedDates) };
        }),

      toggleExercise: (routineId, exerciseId) =>
        set((state) => {
          const routines = state.routines.map((routine) =>
            routine.id !== routineId
              ? routine
              : {
                  ...routine,
                  exercises: routine.exercises.map((exercise) =>
                    exercise.id === exerciseId ? { ...exercise, done: !exercise.done } : exercise,
                  ),
                },
          );
          return { routines, completedDates: syncToday(routines, state.completedDates) };
        }),

      completeNext: (routineId) =>
        set((state) => {
          const routines = state.routines.map((routine) => {
            if (routine.id !== routineId) return routine;
            if (routine.exercises.length === 0) return { ...routine, done: true };
            const next = routine.exercises.find((exercise) => !exercise.done);
            return next
              ? {
                  ...routine,
                  exercises: routine.exercises.map((exercise) =>
                    exercise.id === next.id ? { ...exercise, done: true } : exercise,
                  ),
                }
              : routine;
          });
          return { routines, completedDates: syncToday(routines, state.completedDates) };
        }),
    }),
    {
      name: "exerstreak-routines",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        routines: state.routines,
        customRoutines: state.customRoutines,
        completedDates: state.completedDates,
        lastActiveDate: state.lastActiveDate,
      }),
      skipHydration: typeof window === "undefined",
      onRehydrateStorage: () => () => {
        useRoutineStore.setState({ hasHydrated: true });
      },
    },
  ),
);
