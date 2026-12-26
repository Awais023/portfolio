import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/sections/project-card";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow="Featured work"
        title="Projects I'm proud of"
        description="A selection of technical and personal projects."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <Link
        href="/projects"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        See all projects <ArrowRight size={16} />
      </Link>
    </Section>
  );
}
