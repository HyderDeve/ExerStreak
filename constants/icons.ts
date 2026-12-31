import type Ionicons from "@react-native-vector-icons/ionicons";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof Ionicons>["name"];

export const icons = {
    home: "home-outline",
    calender: "calendar-outline",
    nutrition: "restaurant-outline",
    profile: "person-outline",
    settings: "settings-outline",
    pulse: "pulse",
    flame: "flame-outline",
    check: "checkmark",
    timer: "timer-outline",
    walk: "body-outline",
    walking: "walk-outline",
    strength: "barbell-outline",
    stretching: "fitness-outline",
    camera: "camera-outline",
    image: "images-outline",
    back: "chevron-back",
    forward: "chevron-forward",
    arrow: "arrow-forward",
    add: "add",
    close: "close",
    scan: "scan-outline",
    edit: "create-outline",
    more: "ellipsis-horizontal",
    down: "chevron-down",
    logout: "log-out-outline",
} as const satisfies Record<string, IconName>;

export type IconKey = keyof typeof icons;
