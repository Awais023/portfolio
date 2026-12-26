import type { Project, ProjectCategory } from "@/types";

export function filterProjects(
  projects: Project[],
  opts: {
    category: ProjectCategory | "All";
    technology: string | "All";
    query: string;
  },
): Project[] {
  const q = opts.query.trim().toLowerCase();

  return projects.filter((p) => {
    if (opts.category !== "All" && p.category !== opts.category) return false;
    if (opts.technology !== "All" && !p.technologies.includes(opts.technology))
      return false;
    if (!q) return true;

    const haystack = [
      p.title,
      p.shortDescription,
      p.overview,
      p.category,
      ...p.technologies,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}
