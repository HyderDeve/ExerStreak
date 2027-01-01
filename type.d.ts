import type Ionicons from "@react-native-vector-icons/ionicons";
import type { ComponentProps, ReactElement } from "react";

type IconName = ComponentProps<typeof Ionicons>["name"];

declare global {
  interface AppTab {
    name: string;
    title: string;
    icon: IconName;
  }

  interface TabIconProps {
    focused: boolean;
    icon: IconName;
  }

  interface Exercise {
    id: string;
    name: string;
    hint: string;
    duration: string;
    done: boolean;
  }

  interface Routine {
    id: string;
    title: string;
    tagline: string;
    description: string;
    minutes: number;
    icon: IconName;
    exercises: Exercise[];
    done?: boolean;
  }

  type WeightUnit = "kg" | "lb";
  type HeightUnit = "cm" | "ft / in";
  type BodyType = "Lean" | "Athletic" | "Broad" | "Prefer not to say";

  interface UserProfile {
    name: string;
    weight: string;
    weightUnit: WeightUnit;
    height: string;
    heightUnit: HeightUnit;
    age: string;
    bodyType: BodyType;
    avatarUri?: string;
  }

  interface FoodEntry {
    id: string;
    name: string;
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
    loggedAt: string;
  }

  interface MealScanResult {
    name: string;
    description: string;
    serving: string;
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugars: number;
    sodium: number;
    saturatedFat: number;
  }

  interface StreakCardProps {
    streak: number;
    completedDates: string[];
    todayDone: boolean;
  }

  interface ListHeadingProps {
    title: string;
    meta?: string;
  }

  interface RoutineCardProps {
    routine: Routine;
    onPress: () => void;
    onToggle: (done: boolean) => void;
  }

  interface ExerciseRowProps {
    exercise: Exercise;
    onPress: () => void;
  }

  interface WeekStripProps {
    completedDates: string[];
    todayDone: boolean;
  }

  interface RoutineStore {
    routines: Routine[];
    customRoutines: Routine[];
    completedDates: string[];
    lastActiveDate: string;
    hasHydrated: boolean;
    resetIfNewDay: () => void;
    setSelectedRoutineIds: (selectedIds: string[]) => void;
    addCustomRoutine: (routine: Routine) => void;
    setRoutineDone: (routineId: string, done: boolean) => void;
    toggleExercise: (routineId: string, exerciseId: string) => void;
    completeNext: (routineId: string) => void;
  }

  interface FoodStore {
    entries: FoodEntry[];
    hasHydrated: boolean;
    addEntry: (entry: Omit<FoodEntry, "id" | "loggedAt">) => void;
  }

  interface ProfileStore {
    profile: UserProfile | null;
    hasHydrated: boolean;
    setProfile: (profile: UserProfile) => void;
    clearProfile: () => void;
  }

  interface ExerciseChecklistProps {
    routines: Routine[];
    onToggle: (routineId: string, exerciseId: string) => void;
    header?: ReactElement;
    footer?: ReactElement;
  }
}

export {};
