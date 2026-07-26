"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowLeft, CalendarDays, Pencil, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader } from "@/components/common/Loader";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import { TaskFormDialog } from "@/components/tasks/TaskFormDialog";
import { useProject, useDeleteProject } from "@/hooks/use-projects";
import { useTasks } from "@/hooks/use-tasks";
import { useAuth } from "@/context/AuthContext";
import { canManageProject } from "@/lib/permissions";
import { extractErrorMessage } from "@/lib/api-client";
import { PROJECT_STATUS_BADGE, PROJECT_STATUS_LABELS, PRIORITY_BADGE, PRIORITY_LABELS } from "@/lib/constants";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function ProjectDetailClient({ projectId }: { projectId: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const { data: project, isLoading, isError } = useProject(projectId);
  const { data: tasksData, isLoading: tasksLoading } = useTasks({ project: projectId, limit: 100 });
  const deleteProject = useDeleteProject();

  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Loader label="Loading project..." />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
        This project could not be found, or you don&apos;t have access to it.
      </p>
    );
  }

  const canManage = canManageProject(user, project);

  async function handleDelete() {
    try {
      await deleteProject.mutateAsync(projectId);
      toast.success("Project deleted");
      router.push("/projects");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  return (
    <div className="space-y-6">
      <Link href="/projects" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {project.description || "No description provided."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge className={PROJECT_STATUS_BADGE[project.status]} variant="secondary">
              {PROJECT_STATUS_LABELS[project.status]}
            </Badge>
            <Badge className={PRIORITY_BADGE[project.priority]} variant="secondary">
              {PRIORITY_LABELS[project.priority]} priority
            </Badge>
          </div>
        </div>
        {canManage && (
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
            <Button variant="outline" className="text-destructive" onClick={() => setConfirmOpen(true)}>
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Owner</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs">{project.owner.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{project.owner.name}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Timeline</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-1.5 text-sm">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            {project.startDate ? format(new Date(project.startDate), "MMM d, yyyy") : "No start date"}
            {" – "}
            {project.dueDate ? format(new Date(project.dueDate), "MMM d, yyyy") : "No due date"}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Members ({project.members.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="flex -space-x-2">
            {project.members.map((member) => (
              <Avatar key={member.id} className="h-7 w-7 border-2 border-background" title={member.name}>
                <AvatarFallback className="text-xs">{member.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            ))}
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Tasks</h2>
          {canManage && (
            <Button size="sm" onClick={() => setCreateTaskOpen(true)}>
              <Plus className="h-4 w-4" />
              New task
            </Button>
          )}
        </div>

        {tasksLoading ? (
          <div className="flex justify-center py-12">
            <Loader label="Loading tasks..." />
          </div>
        ) : (
          <TaskBoard tasks={tasksData?.tasks ?? []} />
        )}
      </div>

      <ProjectFormDialog open={editOpen} onOpenChange={setEditOpen} project={project} />
      <TaskFormDialog open={createTaskOpen} onOpenChange={setCreateTaskOpen} fixedProjectId={projectId} />
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete project?"
        description={`This will permanently delete "${project.name}" and all of its tasks.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
      />
    </div>
  );
}
