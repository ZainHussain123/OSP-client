import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as taskService from "@/services/task.service";
import type { TaskInput, TaskListParams } from "@/services/task.service";
import type { TaskStatus } from "@/types";

export function useTasks(params: TaskListParams) {
  return useQuery({
    queryKey: ["tasks", params],
    queryFn: () => taskService.listTasks(params),
  });
}

export function useTask(id: string | undefined) {
  return useQuery({
    queryKey: ["tasks", id],
    queryFn: () => taskService.getTask(id!),
    enabled: Boolean(id),
  });
}

function useInvalidateTasks() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard"] });
  };
}

export function useCreateTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (input: TaskInput) => taskService.createTask(input),
    onSuccess: invalidate,
  });
}

export function useUpdateTask(id: string) {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (input: Partial<TaskInput>) => taskService.updateTask(id, input),
    onSuccess: invalidate,
  });
}

export function useUpdateTaskStatus() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) =>
      taskService.updateTaskStatus(id, status),
    onSuccess: invalidate,
  });
}

export function useDeleteTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: invalidate,
  });
}
