"use client";

import { useState } from "react";
import { FolderKanban, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Loader } from "@/components/common/Loader";
import { EmptyState } from "@/components/common/EmptyState";
import { Pagination } from "@/components/common/Pagination";
import { Button } from "@/components/ui/button";
import { RoleGate } from "@/components/common/RoleGate";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilters, type ProjectFiltersValue } from "@/components/projects/ProjectFilters";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { useProjects } from "@/hooks/use-projects";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

export default function ProjectsPage() {
  const [filters, setFilters] = useState<ProjectFiltersValue>({ search: "", status: "all", priority: "all" });
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const debouncedSearch = useDebouncedValue(filters.search);

  const { data, isLoading, isError } = useProjects({
    page,
    limit: 9,
    search: debouncedSearch || undefined,
    status: filters.status === "all" ? undefined : filters.status,
    priority: filters.priority === "all" ? undefined : filters.priority,
  });

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Manage the projects you own or are a member of."
        actions={
          <RoleGate allow={["admin", "manager"]}>
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New project
            </Button>
          </RoleGate>
        }
      />

      <div className="mb-6">
        <ProjectFilters
          value={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
        />
      </div>

      {isLoading && (
        <div className="flex justify-center py-24">
          <Loader label="Loading projects..." />
        </div>
      )}

      {isError && (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Couldn&apos;t load projects. Please try again shortly.
        </p>
      )}

      {data && data.projects.length === 0 && (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="Try adjusting your filters, or create a new project to get started."
        />
      )}

      {data && data.projects.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <Pagination pagination={data.pagination} onPageChange={setPage} />
        </>
      )}

      <ProjectFormDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
