import type { Metadata } from "next";
import { getEducation } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { Timeline } from "@/components/sections/timeline";
import { EducationItem } from "@/components/sections/education-item";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Education" };

export default async function EducationPage() {
  await requireSection("education");
  const education = await getEducation();

  return (
    <>
      <PageHeader
        title="Education"
        description="My academic background and learning foundation."
      />
      <SampleBanner show={education.some((e) => e.isSample)} />

      <Section>
        {education.length === 0 ? (
          <p className="text-muted-foreground">No education added yet.</p>
        ) : (
          <Timeline
            items={education.map((edu) => ({
              id: edu.id,
              content: <EducationItem edu={edu} />,
            }))}
          />
        )}
      </Section>
    </>
  );
}
