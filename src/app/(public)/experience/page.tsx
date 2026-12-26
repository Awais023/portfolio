import type { Metadata } from "next";
import { getExperience } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { Timeline } from "@/components/sections/timeline";
import { ExperienceItem } from "@/components/sections/experience-item";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Experience" };

export default async function ExperiencePage() {
  await requireSection("experience");
  const experience = await getExperience();

  return (
    <>
      <PageHeader
        title="Professional experience"
        description="My career so far. Click a role to see the details."
      />
      <SampleBanner show={experience.some((e) => e.isSample)} />

      <Section>
        {experience.length === 0 ? (
          <p className="text-muted-foreground">No experience added yet.</p>
        ) : (
          <Timeline
            items={experience.map((job, i) => ({
              id: job.id,
              content: <ExperienceItem job={job} defaultOpen={i === 0} />,
            }))}
          />
        )}
      </Section>
    </>
  );
}
