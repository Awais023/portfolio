import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const statusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
  archived: "Archived",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/50"
    >
      <div className="relative aspect-video bg-muted">
        {project.thumbnailUrl ? (
          <Image
            src={project.thumbnailUrl}
            alt={`${project.title} thumbnail`}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-primary-soft to-muted text-sm text-muted-foreground">
            {project.category}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{project.category}</span>
          <span>{statusLabels[project.status]}</span>
        </div>

        <h3 className="flex items-start justify-between gap-2 font-display text-lg font-semibold">
          {project.title}
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
          />
        </h3>

        <p className="mt-2 flex-1 text-sm text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
