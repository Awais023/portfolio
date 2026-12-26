import type { Metadata } from "next";
import { getCertifications } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section, SectionHeading } from "@/components/ui/section";
import { CertificationCard } from "@/components/sections/certification-card";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Certifications" };

export default async function CertificationsPage() {
  await requireSection("certifications");
  const items = await getCertifications();
  const completed = items.filter((c) => c.status === "completed");
  const inProgress = items.filter((c) => c.status === "in-progress");

  return (
    <>
      <PageHeader
        title="Certifications and learning"
        description="Credentials, courses, and skills I'm currently developing."
      />
      <SampleBanner show={items.some((c) => c.isSample)} />

      {completed.length > 0 && (
        <Section>
          <SectionHeading title="Completed" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((c) => (
              <CertificationCard key={c.id} item={c} />
            ))}
          </div>
        </Section>
      )}

      {inProgress.length > 0 && (
        <Section className="pt-0">
          <SectionHeading title="Currently learning" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inProgress.map((c) => (
              <CertificationCard key={c.id} item={c} />
            ))}
          </div>
        </Section>
      )}

      {items.length === 0 && (
        <Section>
          <p className="text-muted-foreground">Nothing added yet.</p>
        </Section>
      )}
    </>
  );
}
