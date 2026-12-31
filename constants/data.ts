import { icons } from "./icons";

export const tabs: AppTab[] = [
  { name: "index", title: "Today", icon: icons.home },
  { name: "history", title: "History", icon: icons.calender },
  { name: "streak", title: "Streak", icon: icons.flame },
  { name: "nutrition", title: "Nutrition", icon: icons.nutrition },
  { name: "settings", title: "Settings", icon: icons.settings },
];

export const BODY_TYPES: BodyType[] = ["Lean", "Athletic", "Broad", "Prefer not to say"];

export const DAILY_TAGLINE = "A little stronger, daily.";

export const DEFAULT_ROUTINE_IDS = ["morning-mobility", "planks"];

export const ROUTINES: Routine[] = [
  {
    id: "morning-mobility",
    title: "Morning mobility",
    tagline: "Your daily wake-up routine",
    description: "Loosen up your spine, hips and shoulders before the day begins.",
    minutes: 8,
    icon: icons.walk,
    exercises: [
      { id: "m1", name: "Cat-cow", hint: "Move with your breath", duration: "45 sec", done: false },
      { id: "m2", name: "Hip circles", hint: "Slow and wide", duration: "30 sec", done: false },
      { id: "m3", name: "Thoracic rotation", hint: "Follow your hand with your eyes", duration: "30 sec", done: false },
      { id: "m4", name: "World’s greatest stretch", hint: "Both sides", duration: "60 sec", done: false },
      { id: "m5", name: "Neck rolls", hint: "Keep your shoulders soft", duration: "30 sec", done: false },
      { id: "m6", name: "Shoulder openers", hint: "Reach long through the fingertips", duration: "30 sec", done: false },
    ],
  },
  {
    id: "planks",
    title: "Planks",
    tagline: "Your daily core routine",
    description: "Build a stronger core, one hold at a time.",
    minutes: 5,
    icon: icons.timer,
    exercises: [
      { id: "p1", name: "Forearm plank", hint: "Brace your core", duration: "30 sec", done: false },
      { id: "p2", name: "High plank", hint: "Keep a straight line", duration: "30 sec", done: false },
      { id: "p3", name: "Side plank · left", hint: "Stack your hips and feet", duration: "30 sec", done: false },
      { id: "p4", name: "Side plank · right", hint: "Keep your hips lifted", duration: "30 sec", done: false },
      { id: "p5", name: "Forearm plank hold", hint: "A steady finish", duration: "60 sec", done: false },
    ],
  },
  {
    id: "walking",
    title: "Walking",
    tagline: "A simple daily reset",
    description: "Get outside or find a comfortable pace indoors.",
    minutes: 20,
    icon: icons.walking,
    exercises: [],
    done: false,
  },
  {
    id: "strength",
    title: "Strength",
    tagline: "Build your foundation",
    description: "Complete your own strength session and check it off when you finish.",
    minutes: 25,
    icon: icons.strength,
    exercises: [],
    done: false,
  },
  {
    id: "stretching",
    title: "Stretching",
    tagline: "Make room to move",
    description: "A flexible plaque for your favorite full-body stretch session.",
    minutes: 10,
    icon: icons.stretching,
    exercises: [],
    done: false,
  },
];

export const SERVINGS = [
  { label: "½ serving", factor: 0.5 },
  { label: "1 serving", factor: 1 },
  { label: "1½ servings", factor: 1.5 },
  { label: "2 servings", factor: 2 },
];
