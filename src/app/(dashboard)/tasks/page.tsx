"use client";

import { useState } from "react";
import { ListChecks, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Loader } from "@/components/common/Loader";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { RoleGate } from "@/components/common/RoleGate";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import { TaskFilters, type TaskFiltersValue } from "@/components/tasks/TaskFilters";
import { TaskFormDialog } from "@/components/tasks/TaskFormDialog";
import { useTasks } from "@/hooks/use-tasks";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

const BOARD_LIMIT = 100;

export default function TasksPage() {
  const [filters, setFilters] = useState<TaskFiltersValue>({
    search: "",
    project: "all",
    status: "All statuses",
    priority: "All priorities",
    assignee: "all",
  });
  const [createOpen, setCreateOpen] = useState(false);
  const debouncedSearch = useDebouncedValue(filters.search);

  const { data, isLoading, isError } = useTasks({
    limit: BOARD_LIMIT,
    search: debouncedSearch || undefined,
    project: filters.project === "all" ? undefined : filters.project,
    status: filters.status === "All statuses" ? undefined : filters.status,
    priority: filters.priority === "All priorities" ? undefined : filters.priority,
    assignee: filters.assignee === "all" ? undefined : filters.assignee,
  });

  return (
    <div>
      <PageHeader
        title="Tasks"
        description="Track work across every project you have access to."
        actions={
          <RoleGate allow={["admin", "manager"]}>
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New task
            </Button>
          </RoleGate>
        }
      />

      <div className="mb-6">
        <TaskFilters value={filters} onChange={setFilters} />
      </div>

      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader label="Loading tasks..." />
        </div>
      )}

      {isError && (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Couldn&apos;t load tasks. Please try again shortly.
        </p>
      )}

      {data && data.tasks.length === 0 && (
        <EmptyState
          icon={ListChecks}
          title="No tasks found"
          description="Try adjusting your filters, or create a new task to get started."
        />
      )}

      {data && data.tasks.length > 0 && (
        <>
          {data.pagination.total > BOARD_LIMIT && (
            <p className="mb-3 text-xs text-muted-foreground">
              Showing the first {BOARD_LIMIT} of {data.pagination.total} matching tasks — refine the filters to
              narrow the results.
            </p>
          )}
          <TaskBoard tasks={data.tasks} />
        </>
      )}

      <TaskFormDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
