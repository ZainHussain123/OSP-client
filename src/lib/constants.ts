import type { ProjectPriority, ProjectStatus, Role, TaskPriority, TaskStatus } from "@/types";

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Admin",
  manager: "Manager",
  member: "Member",
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: "Planning",
  active: "Active",
  "on-hold": "On hold",
  completed: "Completed",
};

export const PROJECT_STATUS_BADGE: Record<ProjectStatus, string> = {
  planning: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  active: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  "on-hold": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
};

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To do",
  "in-progress": "In progress",
  "in-review": "In review",
  done: "Done",
};

export const TASK_STATUS_BADGE: Record<TaskStatus, string> = {
  todo: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  "in-progress": "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  "in-review": "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  done: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
};

export const PRIORITY_LABELS: Record<ProjectPriority | TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const PRIORITY_BADGE: Record<ProjectPriority | TaskPriority, string> = {
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  high: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
};

export const PROJECT_STATUS_OPTIONS: ProjectStatus[] = ["planning", "active", "on-hold", "completed"];
export const PROJECT_PRIORITY_OPTIONS: ProjectPriority[] = ["low", "medium", "high"];
export const TASK_STATUS_OPTIONS: TaskStatus[] = ["todo", "in-progress", "in-review", "done"];
export const TASK_PRIORITY_OPTIONS: TaskPriority[] = ["low", "medium", "high"];
export const ROLE_OPTIONS: Role[] = ["admin", "manager", "member"];
