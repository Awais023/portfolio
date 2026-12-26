import type { Metadata } from "next";
import { getJourney } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { JourneyRoadmap } from "@/components/sections/journey-roadmap";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Career Journey" };

export default async function JourneyPage() {
  await requireSection("journey");
  const items = await getJourney();

  return (
    <>
      <PageHeader
        title="Career journey and goals"
        description="Where I started, what I focus on now, and where I'm heading."
      />
      <SampleBanner show={items.some((j) => j.isSample)} />
      <Section>
        {items.length === 0 ? (
          <p className="text-muted-foreground">Nothing added yet.</p>
        ) : (
          <JourneyRoadmap items={items} />
        )}
      </Section>
    </>
  );
}
