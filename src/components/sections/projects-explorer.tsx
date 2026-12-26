"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";
import { filterProjects } from "@/lib/project-filters";
import { ProjectCard } from "@/components/sections/project-card";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [technology, setTechnology] = useState<string | "All">("All");
  const [query, setQuery] = useState("");

  // Only offer filters that actually have projects
  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    [projects],
  );
  const technologies = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.technologies))).sort(),
    [projects],
  );

  const filtered = useMemo(
    () => filterProjects(projects, { category, technology, query }),
    [projects, category, technology, query],
  );

  const hasFilters = category !== "All" || technology !== "All" || query !== "";

  return (
    <div>
      {/* Search + technology dropdown */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            aria-hidden
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="h-10 w-full rounded-lg border border-border bg-card pl-10 pr-3 text-sm placeholder:text-muted-foreground"
          />
        </div>
        <select
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
          aria-label="Filter by technology"
          className="h-10 rounded-lg border border-border bg-card px-3 text-sm"
        >
          <option value="All">All technologies</option>
          {technologies.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>

      {/* Category pills */}
      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              category === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setTechnology("All");
              setQuery("");
            }}
            className="ml-3 text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">
          No projects match your filters.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
