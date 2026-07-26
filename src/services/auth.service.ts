import { apiClient } from "@/lib/api-client";
import type { ApiSuccess, User } from "@/types";

export interface AuthPayload {
  user: User;
  accessToken: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export async function login(input: LoginInput): Promise<AuthPayload> {
  const { data } = await apiClient.post<ApiSuccess<AuthPayload>>("/auth/login", input);
  return data.data;
}

export async function register(input: RegisterInput): Promise<AuthPayload> {
  const { data } = await apiClient.post<ApiSuccess<AuthPayload>>("/auth/register", input);
  return data.data;
}

export async function logout(): Promise<void> {
  await apiClient.post("/auth/logout");
}

export async function refresh(): Promise<AuthPayload> {
  const { data } = await apiClient.post<ApiSuccess<AuthPayload>>("/auth/refresh", {});
  return data.data;
}

export async function getMe(): Promise<User> {
  const { data } = await apiClient.get<ApiSuccess<{ user: User }>>("/auth/me");
  return data.data.user;
}

export async function updateProfile(name: string): Promise<User> {
  const { data } = await apiClient.patch<ApiSuccess<{ user: User }>>("/auth/me", { name });
  return data.data.user;
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  await apiClient.post("/auth/change-password", { currentPassword, newPassword });
}
