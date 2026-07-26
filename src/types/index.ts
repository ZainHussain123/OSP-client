export type Role = "admin" | "manager" | "member";

export type ProjectStatus = "planning" | "active" | "on-hold" | "completed";
export type ProjectPriority = "low" | "medium" | "high";

export type TaskStatus = "todo" | "in-progress" | "in-review" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserRef {
  id: string;
  name: string;
  email: string;
  role?: Role;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  owner: UserRef;
  members: UserRef[];
  startDate?: string;
  dueDate?: string;
  createdBy: UserRef;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectRef {
  id: string;
  name: string;
  status?: ProjectStatus;
  owner?: string;
  members?: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  project: ProjectRef;
  assignee?: UserRef;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  createdBy: UserRef;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiFailure {
  success: false;
  message: string;
  details?: Array<{ path: string; message: string }> | string[];
}

export interface DashboardSummary {
  totals: {
    totalProjects: number;
    totalTasks: number;
    completedTasks: number;
    completionRate: number;
    overdueTasks: number;
    myOpenTasks: number;
  };
  tasksByStatus: Record<TaskStatus, number>;
  tasksByPriority: Partial<Record<TaskPriority, number>>;
  projectsByStatus: Partial<Record<ProjectStatus, number>>;
  upcomingDeadlines: Task[];
  recentProjects: Project[];
}
