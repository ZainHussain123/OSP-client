"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MultiSelectUsers } from "@/components/common/MultiSelectUsers";
import { useCreateProject, useUpdateProject } from "@/hooks/use-projects";
import { useUsers } from "@/hooks/use-users";
import { extractErrorMessage } from "@/lib/api-client";
import { PROJECT_PRIORITY_OPTIONS, PROJECT_STATUS_LABELS, PROJECT_STATUS_OPTIONS, PRIORITY_LABELS } from "@/lib/constants";
import type { Project, ProjectPriority, ProjectStatus } from "@/types";

interface ProjectFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project?: Project;
}

export function ProjectFormDialog({ open, onOpenChange, project }: ProjectFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {open && (
          <ProjectFormContent
            key={project?.id ?? "create"}
            project={project}
            onDone={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function ProjectFormContent({ project, onDone }: { project?: Project; onDone: () => void }) {
  const isEdit = Boolean(project);
  const { data: usersData } = useUsers({ limit: 100 });
  const createProject = useCreateProject();
  const updateProject = useUpdateProject(project?.id ?? "");

  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [status, setStatus] = useState<ProjectStatus>(project?.status ?? "planning");
  const [priority, setPriority] = useState<ProjectPriority>(project?.priority ?? "medium");
  const [members, setMembers] = useState<string[]>(project?.members.map((m) => m.id) ?? []);
  const [startDate, setStartDate] = useState(project?.startDate ? project.startDate.slice(0, 10) : "");
  const [dueDate, setDueDate] = useState(project?.dueDate ? project.dueDate.slice(0, 10) : "");
  const [error, setError] = useState<string | null>(null);

  const isSubmitting = createProject.isPending || updateProject.isPending;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const payload = {
      name,
      description,
      status,
      priority,
      members,
      startDate: startDate || undefined,
      dueDate: dueDate || undefined,
    };

    try {
      if (isEdit) {
        await updateProject.mutateAsync(payload);
        toast.success("Project updated");
      } else {
        await createProject.mutateAsync(payload);
        toast.success("Project created");
      }
      onDone();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>{isEdit ? "Edit project" : "New project"}</DialogTitle>
        <DialogDescription>
          {isEdit ? "Update the project details below." : "Set up a new project for your team."}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-4">
        {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

        <div className="space-y-2">
          <Label htmlFor="project-name">Name</Label>
          <Input id="project-name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-description">Description</Label>
          <Textarea
            id="project-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={(v) => setStatus((v as ProjectStatus) ?? status)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROJECT_STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {PROJECT_STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Priority</Label>
            <Select value={priority} onValueChange={(v) => setPriority((v as ProjectPriority) ?? priority)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROJECT_PRIORITY_OPTIONS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="project-start">Start date</Label>
            <Input
              id="project-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="project-due">Due date</Label>
            <Input id="project-due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Members</Label>
          <MultiSelectUsers users={usersData?.users ?? []} selectedIds={members} onChange={setMembers} />
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : isEdit ? "Save changes" : "Create project"}
        </Button>
      </DialogFooter>
    </form>
  );
}
