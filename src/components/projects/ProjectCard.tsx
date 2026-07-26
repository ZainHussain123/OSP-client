"use client";

import Link from "next/link";
import { useState } from "react";
import { format } from "date-fns";
import { CalendarDays, MoreVertical, Pencil, Trash2, Users as UsersIcon } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { ProjectFormDialog } from "./ProjectFormDialog";
import { useAuth } from "@/context/AuthContext";
import { useDeleteProject } from "@/hooks/use-projects";
import { canManageProject } from "@/lib/permissions";
import { PROJECT_STATUS_BADGE, PROJECT_STATUS_LABELS, PRIORITY_BADGE, PRIORITY_LABELS } from "@/lib/constants";
import { extractErrorMessage } from "@/lib/api-client";
import { toast } from "sonner";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  const { user } = useAuth();
  const deleteProject = useDeleteProject();
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const canManage = canManageProject(user, project);

  async function handleDelete() {
    try {
      await deleteProject.mutateAsync(project.id);
      toast.success("Project deleted");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="min-w-0">
          <Link href={`/projects/${project.id}`} className="font-semibold hover:underline">
            {project.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {project.description || "No description provided."}
          </p>
        </div>
        {canManage && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon" className="shrink-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEditOpen(true)}>
                <Pencil className="h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onClick={() => setConfirmOpen(true)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </CardHeader>

      <CardContent className="flex flex-wrap gap-2">
        <Badge className={PROJECT_STATUS_BADGE[project.status]} variant="secondary">
          {PROJECT_STATUS_LABELS[project.status]}
        </Badge>
        <Badge className={PRIORITY_BADGE[project.priority]} variant="secondary">
          {PRIORITY_LABELS[project.priority]} priority
        </Badge>
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between border-t pt-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <UsersIcon className="h-3.5 w-3.5" />
          <div className="flex -space-x-2">
            {project.members.slice(0, 4).map((member) => (
              <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                <AvatarFallback className="text-[10px]">
                  {member.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
          {project.members.length > 4 && <span>+{project.members.length - 4}</span>}
        </div>
        {project.dueDate && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            {format(new Date(project.dueDate), "MMM d, yyyy")}
          </div>
        )}
      </CardFooter>

      <ProjectFormDialog open={editOpen} onOpenChange={setEditOpen} project={project} />
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete project?"
        description={`This will permanently delete "${project.name}" and all of its tasks.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
      />
    </Card>
  );
}
