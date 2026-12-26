import type { Metadata } from "next";
import { getAchievements } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { Timeline } from "@/components/sections/timeline";
import { AchievementCard } from "@/components/sections/achievement-card";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Achievements" };

export default async function AchievementsPage() {
  await requireSection("achievements");
  const items = await getAchievements();

  return (
    <>
      <PageHeader
        title="Achievements and recognition"
        description="Awards, recognition, and professional milestones."
      />
      <SampleBanner show={items.some((a) => a.isSample)} />
      <Section>
        {items.length === 0 ? (
          <p className="text-muted-foreground">No achievements added yet.</p>
        ) : (
          <Timeline
            items={items.map((a) => ({
              id: a.id,
              content: <AchievementCard item={a} />,
            }))}
          />
        )}
      </Section>
    </>
  );
}
