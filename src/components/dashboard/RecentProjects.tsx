import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { PROJECT_STATUS_BADGE, PROJECT_STATUS_LABELS } from "@/lib/constants";
import type { Project } from "@/types";

export function RecentProjects({ projects }: { projects: Project[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent projects</CardTitle>
      </CardHeader>
      <CardContent>
        {projects.length === 0 ? (
          <EmptyState icon={FolderKanban} title="No projects yet" />
        ) : (
          <ul className="divide-y">
            {projects.map((project) => (
              <li key={project.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <Link href={`/projects/${project.id}`} className="truncate text-sm font-medium hover:underline">
                    {project.name}
                  </Link>
                  <p className="truncate text-xs text-muted-foreground">Owner: {project.owner.name}</p>
                </div>
                <Badge className={PROJECT_STATUS_BADGE[project.status]} variant="secondary">
                  {PROJECT_STATUS_LABELS[project.status]}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
