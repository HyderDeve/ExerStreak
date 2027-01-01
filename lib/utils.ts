import dayjs, { type ConfigType } from "dayjs";

export const dateKey = (value: ConfigType = dayjs()): string => dayjs(value).format("YYYY-MM-DD");

export const computeStreak = (dates: string[], now: ConfigType = dayjs()): number => {
  const completed = new Set(dates);
  let cursor = dayjs(now);
  if (!completed.has(dateKey(cursor))) cursor = cursor.subtract(1, "day");
  let count = 0;
  while (completed.has(dateKey(cursor))) {
    count += 1;
    cursor = cursor.subtract(1, "day");
  }
  return count;
};

export const longestStreak = (dates: string[]): number => {
  const sorted = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let previous: dayjs.Dayjs | null = null;
  for (const date of sorted) {
    const current = dayjs(date);
    run = previous && current.diff(previous, "day") === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = current;
  }
  return best;
};

export const lastDays = (count = 7) =>
  Array.from({ length: count }, (_, index) => dayjs().subtract(count - 1 - index, "day"));

export const routineProgress = (routine: Routine) => {
  const total = routine.exercises.length;
  if (total === 0) {
    const complete = !!routine.done;
    return { done: complete ? 1 : 0, total: 0, ratio: complete ? 1 : 0, complete };
  }
  const done = routine.exercises.filter((exercise) => exercise.done).length;
  return { done, total, ratio: done / total, complete: done === total };
};

export const initialOf = (name?: string | null) => (name?.trim().charAt(0) || "?").toUpperCase();

export const formatKcal = (value: number) => `${Math.round(value)} kcal`;

export const formatLongDate = (value: ConfigType = dayjs()) => dayjs(value).format("dddd, MMMM D");
