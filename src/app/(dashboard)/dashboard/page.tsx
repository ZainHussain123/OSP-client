"use client";

import { CheckCircle2, Clock, FolderKanban, ListChecks } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Loader } from "@/components/common/Loader";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusDonutChart } from "@/components/dashboard/StatusDonutChart";
import { PriorityBarChart } from "@/components/dashboard/PriorityBarChart";
import { UpcomingDeadlines } from "@/components/dashboard/UpcomingDeadlines";
import { RecentProjects } from "@/components/dashboard/RecentProjects";
import { useDashboardSummary } from "@/hooks/use-dashboard";
import { useAuth } from "@/context/AuthContext";
import {
  PROJECT_STATUS_LABELS,
  PRIORITY_LABELS,
  TASK_STATUS_LABELS,
} from "@/lib/constants";
import { PROJECT_STATUS_COLORS, TASK_PRIORITY_COLORS, TASK_STATUS_COLORS } from "@/lib/chart-colors";
import type { ProjectStatus, TaskPriority, TaskStatus } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading, isError } = useDashboardSummary();

  return (
    <div>
      <PageHeader
        title={`Welcome back${user ? `, ${user.name.split(" ")[0]}` : ""}`}
        description="Here's what's happening across your projects."
      />

      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader label="Loading analytics..." />
        </div>
      )}

      {isError && (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Couldn&apos;t load the dashboard. Please try again shortly.
        </p>
      )}

      {data && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total projects" value={data.totals.totalProjects} icon={FolderKanban} />
            <StatCard label="Total tasks" value={data.totals.totalTasks} icon={ListChecks} />
            <StatCard
              label="Completion rate"
              value={`${data.totals.completionRate}%`}
              icon={CheckCircle2}
              tone="success"
            />
            <StatCard
              label="Overdue tasks"
              value={data.totals.overdueTasks}
              icon={Clock}
              tone={data.totals.overdueTasks > 0 ? "warning" : "default"}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <StatusDonutChart
              title="Tasks by status"
              data={(Object.keys(data.tasksByStatus) as TaskStatus[])
                .filter((status) => data.tasksByStatus[status] > 0)
                .map((status) => ({
                  label: TASK_STATUS_LABELS[status],
                  value: data.tasksByStatus[status],
                  color: TASK_STATUS_COLORS[status],
                }))}
            />
            <StatusDonutChart
              title="Projects by status"
              data={(Object.entries(data.projectsByStatus) as [ProjectStatus, number][])
                .filter(([, count]) => count > 0)
                .map(([status, count]) => ({
                  label: PROJECT_STATUS_LABELS[status],
                  value: count,
                  color: PROJECT_STATUS_COLORS[status],
                }))}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <PriorityBarChart
              title="Tasks by priority"
              data={(Object.entries(data.tasksByPriority) as [TaskPriority, number][])
                .filter(([, count]) => count > 0)
                .map(([priority, count]) => ({
                  label: PRIORITY_LABELS[priority],
                  value: count,
                  color: TASK_PRIORITY_COLORS[priority],
                }))}
            />
            <UpcomingDeadlines tasks={data.upcomingDeadlines} />
          </div>

          <RecentProjects projects={data.recentProjects} />
        </div>
      )}
    </div>
  );
}
