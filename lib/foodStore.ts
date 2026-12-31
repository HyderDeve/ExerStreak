import AsyncStorage from "@react-native-async-storage/async-storage";
import dayjs from "dayjs";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useFoodStore = create<FoodStore>()(
  persist(
    (set) => ({
      entries: [],
      hasHydrated: false,
      addEntry: (entry) =>
        set((state) => ({
          entries: [{ ...entry, id: `meal-${Date.now()}`, loggedAt: dayjs().toISOString() }, ...state.entries],
        })),
    }),
    {
      name: "exerstreak-food",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ entries: state.entries }),
      skipHydration: typeof window === "undefined",
      onRehydrateStorage: () => () => {
        useFoodStore.setState({ hasHydrated: true });
      },
    },
  ),
);
