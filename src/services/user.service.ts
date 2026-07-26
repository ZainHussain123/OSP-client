import { apiClient } from "@/lib/api-client";
import type { ApiSuccess, Pagination, Role, User } from "@/types";

export interface UserListParams {
  role?: Role;
  search?: string;
  page?: number;
  limit?: number;
}

export async function listUsers(
  params: UserListParams = {}
): Promise<{ users: User[]; pagination: Pagination }> {
  const { data } = await apiClient.get<ApiSuccess<{ users: User[]; pagination: Pagination }>>("/users", {
    params,
  });
  return data.data;
}

export async function updateUserRole(id: string, role: Role): Promise<User> {
  const { data } = await apiClient.patch<ApiSuccess<{ user: User }>>(`/users/${id}/role`, { role });
  return data.data.user;
}

export async function updateUserStatus(id: string, isActive: boolean): Promise<User> {
  const { data } = await apiClient.patch<ApiSuccess<{ user: User }>>(`/users/${id}/status`, { isActive });
  return data.data.user;
}

export async function deleteUser(id: string): Promise<void> {
  await apiClient.delete(`/users/${id}`);
}
