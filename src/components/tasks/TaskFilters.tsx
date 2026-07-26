"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProjects } from "@/hooks/use-projects";
import { useUsers } from "@/hooks/use-users";
import {
  PRIORITY_LABELS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUS_LABELS,
  TASK_STATUS_OPTIONS,
} from "@/lib/constants";
import type { TaskPriority, TaskStatus } from "@/types";

export interface TaskFiltersValue {
  search: string;
  project: string | "all";
  status: TaskStatus | "All statuses";
  priority: TaskPriority | "All priorities";
  assignee: string | "all";
}

export function TaskFilters({
  value,
  onChange,
}: {
  value: TaskFiltersValue;
  onChange: (value: TaskFiltersValue) => void;
}) {
  const { data: projectsData } = useProjects({ limit: 100 });
  const { data: usersData } = useUsers({ limit: 100 });

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:flex-wrap">
      <div className="relative flex-1 lg:min-w-[200px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          className="pl-9"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </div>
      <Select
        value={value.project}
        onValueChange={(v) => onChange({ ...value, project: v ?? "all" })}
      >
        <SelectTrigger className="w-full lg:w-44">
          <SelectValue>
            {value.project === "all"
              ? "All projects"
              : (projectsData?.projects.find((p) => p.id === value.project)
                  ?.name ?? "Project")}
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All projects</SelectItem>
          {(projectsData?.projects ?? []).map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={value.status}
        onValueChange={(v) =>
          onChange({ ...value, status: v as TaskStatus | "All statuses" })
        }
      >
        <SelectTrigger className="w-full lg:w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {TASK_STATUS_OPTIONS.map((s) => (
            <SelectItem key={s} value={s}>
              {TASK_STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={value.priority}
        onValueChange={(v) =>
          onChange({ ...value, priority: v as TaskPriority | "All priorities" })
        }
      >
        <SelectTrigger className="w-full lg:w-40">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {TASK_PRIORITY_OPTIONS.map((p) => (
            <SelectItem key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={value.assignee}
        onValueChange={(v) => onChange({ ...value, assignee: v ?? "all" })}
      >
        <SelectTrigger className="w-full lg:w-44">
          <SelectValue>
            {value.assignee === "all"
              ? "All assignees"
              : (usersData?.users.find((u) => u.id === value.assignee)?.name ??
                "User")}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All assignees</SelectItem>
          {(usersData?.users ?? []).map((u) => (
            <SelectItem key={u.id} value={u.id}>
              {u.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
