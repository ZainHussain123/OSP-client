import { apiClient } from "@/lib/api-client";
import type { ApiSuccess, Pagination, Task, TaskPriority, TaskStatus } from "@/types";

export interface TaskListParams {
  project?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignee?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface TaskInput {
  title: string;
  description?: string;
  project: string;
  assignee?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
}

export async function listTasks(
  params: TaskListParams = {}
): Promise<{ tasks: Task[]; pagination: Pagination }> {
  const { data } = await apiClient.get<ApiSuccess<{ tasks: Task[]; pagination: Pagination }>>("/tasks", {
    params,
  });
  return data.data;
}

export async function getTask(id: string): Promise<Task> {
  const { data } = await apiClient.get<ApiSuccess<{ task: Task }>>(`/tasks/${id}`);
  return data.data.task;
}

export async function createTask(input: TaskInput): Promise<Task> {
  const { data } = await apiClient.post<ApiSuccess<{ task: Task }>>("/tasks", input);
  return data.data.task;
}

export async function updateTask(id: string, input: Partial<TaskInput>): Promise<Task> {
  const { data } = await apiClient.patch<ApiSuccess<{ task: Task }>>(`/tasks/${id}`, input);
  return data.data.task;
}

export async function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  const { data } = await apiClient.patch<ApiSuccess<{ task: Task }>>(`/tasks/${id}`, { status });
  return data.data.task;
}

export async function deleteTask(id: string): Promise<void> {
  await apiClient.delete(`/tasks/${id}`);
}
