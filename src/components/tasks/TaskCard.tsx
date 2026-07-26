"use client";

import { useState } from "react";
import Link from "next/link";
import { format, isPast } from "date-fns";
import { CalendarDays, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { TaskFormDialog } from "./TaskFormDialog";
import { useAuth } from "@/context/AuthContext";
import { useDeleteTask, useUpdateTaskStatus } from "@/hooks/use-tasks";
import { canManageTask, isTaskAssignee } from "@/lib/permissions";
import { extractErrorMessage } from "@/lib/api-client";
import { PRIORITY_BADGE, PRIORITY_LABELS, TASK_STATUS_LABELS, TASK_STATUS_OPTIONS } from "@/lib/constants";
import { toast } from "sonner";
import type { Task, TaskStatus } from "@/types";

export function TaskCard({ task }: { task: Task }) {
  const { user } = useAuth();
  const updateStatus = useUpdateTaskStatus();
  const deleteTask = useDeleteTask();
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const canManage = canManageTask(user, task);
  const canChangeStatus = canManage || isTaskAssignee(user, task);
  const overdue = task.dueDate && task.status !== "done" && isPast(new Date(task.dueDate));

  async function handleStatusChange(status: TaskStatus | null) {
    if (!status) return;
    try {
      await updateStatus.mutateAsync({ id: task.id, status });
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  async function handleDelete() {
    try {
      await deleteTask.mutateAsync(task.id);
      toast.success("Task deleted");
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{task.title}</p>
            <Link
              href={`/projects/${task.project.id}`}
              className="truncate text-xs text-muted-foreground hover:underline"
            >
              {task.project.name}
            </Link>
          </div>
          {canManage && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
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
        </div>

        {task.description && <p className="line-clamp-2 text-xs text-muted-foreground">{task.description}</p>}

        <div className="flex flex-wrap items-center gap-2">
          <Badge className={PRIORITY_BADGE[task.priority]} variant="secondary">
            {PRIORITY_LABELS[task.priority]}
          </Badge>
          {task.dueDate && (
            <span className={`flex items-center gap-1 text-xs ${overdue ? "text-destructive" : "text-muted-foreground"}`}>
              <CalendarDays className="h-3 w-3" />
              {format(new Date(task.dueDate), "MMM d")}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          {task.assignee ? (
            <div className="flex items-center gap-1.5">
              <Avatar className="h-5 w-5">
                <AvatarFallback className="text-[9px]">
                  {task.assignee.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="truncate text-xs text-muted-foreground">{task.assignee.name}</span>
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">Unassigned</span>
          )}

          {canChangeStatus ? (
            <Select value={task.status} onValueChange={handleStatusChange}>
              <SelectTrigger size="sm" className="h-7 w-auto text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TASK_STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s} className="text-xs">
                    {TASK_STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Badge variant="outline">{TASK_STATUS_LABELS[task.status]}</Badge>
          )}
        </div>
      </CardContent>

      <TaskFormDialog open={editOpen} onOpenChange={setEditOpen} task={task} />
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete task?"
        description={`This will permanently delete "${task.title}".`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
      />
    </Card>
  );
}
