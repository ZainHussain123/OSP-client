import type { ProjectStatus, TaskPriority, TaskStatus } from "@/types";

// Fixed categorical hues (blue, orange, aqua, yellow, magenta) — validated for
// CVD-safe adjacent contrast. Assigned by entity identity, never by rank.
export const CATEGORICAL_COLORS = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4"];

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  planning: CATEGORICAL_COLORS[0],
  active: CATEGORICAL_COLORS[1],
  "on-hold": CATEGORICAL_COLORS[3],
  completed: CATEGORICAL_COLORS[2],
};

export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  todo: CATEGORICAL_COLORS[0],
  "in-progress": CATEGORICAL_COLORS[1],
  "in-review": CATEGORICAL_COLORS[4],
  done: CATEGORICAL_COLORS[2],
};

// Severity reads as green -> amber -> red, matching the priority badges.
export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: "#1baf7a",
  medium: "#eda100",
  high: "#e34948",
};
