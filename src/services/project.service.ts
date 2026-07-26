import { apiClient } from "@/lib/api-client";
import type { ApiSuccess, Pagination, Project, ProjectPriority, ProjectStatus } from "@/types";

export interface ProjectListParams {
  status?: ProjectStatus;
  priority?: ProjectPriority;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ProjectInput {
  name: string;
  description?: string;
  status?: ProjectStatus;
  priority?: ProjectPriority;
  members?: string[];
  startDate?: string;
  dueDate?: string;
}

export async function listProjects(
  params: ProjectListParams = {}
): Promise<{ projects: Project[]; pagination: Pagination }> {
  const { data } = await apiClient.get<ApiSuccess<{ projects: Project[]; pagination: Pagination }>>(
    "/projects",
    { params }
  );
  return data.data;
}

export async function getProject(id: string): Promise<Project> {
  const { data } = await apiClient.get<ApiSuccess<{ project: Project }>>(`/projects/${id}`);
  return data.data.project;
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const { data } = await apiClient.post<ApiSuccess<{ project: Project }>>("/projects", input);
  return data.data.project;
}

export async function updateProject(id: string, input: Partial<ProjectInput>): Promise<Project> {
  const { data } = await apiClient.patch<ApiSuccess<{ project: Project }>>(`/projects/${id}`, input);
  return data.data.project;
}

export async function deleteProject(id: string): Promise<void> {
  await apiClient.delete(`/projects/${id}`);
}

export async function addProjectMember(id: string, userId: string): Promise<Project> {
  const { data } = await apiClient.post<ApiSuccess<{ project: Project }>>(`/projects/${id}/members`, {
    userId,
  });
  return data.data.project;
}

export async function removeProjectMember(id: string, userId: string): Promise<Project> {
  const { data } = await apiClient.delete<ApiSuccess<{ project: Project }>>(`/projects/${id}/members`, {
    data: { userId },
  });
  return data.data.project;
}
