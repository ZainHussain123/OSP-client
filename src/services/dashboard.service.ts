import { apiClient } from "@/lib/api-client";
import type { ApiSuccess, DashboardSummary } from "@/types";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const { data } = await apiClient.get<ApiSuccess<DashboardSummary>>("/dashboard/summary");
  return data.data;
}
