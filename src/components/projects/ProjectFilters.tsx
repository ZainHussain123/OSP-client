"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROJECT_PRIORITY_OPTIONS, PROJECT_STATUS_LABELS, PROJECT_STATUS_OPTIONS, PRIORITY_LABELS } from "@/lib/constants";
import type { ProjectPriority, ProjectStatus } from "@/types";

export interface ProjectFiltersValue {
  search: string;
  status: ProjectStatus | "all";
  priority: ProjectPriority | "all";
}

export function ProjectFilters({
  value,
  onChange,
}: {
  value: ProjectFiltersValue;
  onChange: (value: ProjectFiltersValue) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search projects..."
          className="pl-9"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </div>
      <Select
        value={value.status}
        onValueChange={(v) => onChange({ ...value, status: v as ProjectStatus | "all" })}
      >
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {PROJECT_STATUS_OPTIONS.map((s) => (
            <SelectItem key={s} value={s}>
              {PROJECT_STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={value.priority}
        onValueChange={(v) => onChange({ ...value, priority: v as ProjectPriority | "all" })}
      >
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {PROJECT_PRIORITY_OPTIONS.map((p) => (
            <SelectItem key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
