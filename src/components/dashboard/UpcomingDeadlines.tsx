import Link from "next/link";
import { format } from "date-fns";
import { CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { TASK_STATUS_BADGE, TASK_STATUS_LABELS } from "@/lib/constants";
import type { Task } from "@/types";

export function UpcomingDeadlines({ tasks }: { tasks: Task[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Upcoming deadlines</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
          <EmptyState icon={CalendarClock} title="Nothing due in the next 7 days" />
        ) : (
          <ul className="divide-y">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <Link href={`/tasks?taskId=${task.id}`} className="truncate text-sm font-medium hover:underline">
                    {task.title}
                  </Link>
                  <p className="truncate text-xs text-muted-foreground">{task.project.name}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Badge className={TASK_STATUS_BADGE[task.status]} variant="secondary">
                    {TASK_STATUS_LABELS[task.status]}
                  </Badge>
                  {task.dueDate && (
                    <span className="text-xs text-muted-foreground">{format(new Date(task.dueDate), "MMM d")}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
