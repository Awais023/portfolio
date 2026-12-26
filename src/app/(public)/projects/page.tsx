import type { Metadata } from "next";
import { getProjects } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireSection("projects");
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        title="Projects"
        description="Technical and personal projects. Filter by category or technology, or search."
      />
      <SampleBanner show={projects.some((p) => p.isSample)} />
      <Section>
        <ProjectsExplorer projects={projects} />
      </Section>
    </>
  );
}
