import type { Project, Task, User } from "@/types";

export function canManageProject(user: User | null, project: Project): boolean {
  if (!user) return false;
  return user.role === "admin" || project.owner.id === user.id;
}

export function canManageTask(user: User | null, task: Task): boolean {
  if (!user) return false;
  return user.role === "admin" || task.project.owner === user.id;
}

export function isTaskAssignee(user: User | null, task: Task): boolean {
  return Boolean(user && task.assignee?.id === user.id);
}

export function canCreateProjectOrTask(user: User | null): boolean {
  return user?.role === "admin" || user?.role === "manager";
}
