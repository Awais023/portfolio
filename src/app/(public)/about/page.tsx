import type { Metadata } from "next";
import { getProfile, getJourney } from "@/data";
import { yearsSince } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { requireSection } from "@/lib/sections";
export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  await requireSection("about");
  const [profile, journey] = await Promise.all([getProfile(), getJourney()]);
  const years = yearsSince(profile.careerStartYear);
  const exploring = journey.filter((j) => j.stage === "exploring");

  return (
    <>
      <PageHeader title="About me" description={profile.shortBio} />
      <SampleBanner show={Boolean(profile.isSample)} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-bold">Introduction</h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
                {profile.summary}
              </p>
            </div>
            {profile.philosophy && (
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Professional philosophy
                </h2>
                <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
                  {profile.philosophy}
                </p>
              </div>
            )}

            {profile.interests.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold">Interests</h2>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {profile.interests.map((i) => (
                    <Badge key={i}>{i}</Badge>
                  ))}
                </div>
              </div>
            )}
            {exploring.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold">
                  What I&apos;m exploring
                </h2>
                <div className="mt-4 space-y-4">
                  {exploring.map((item) => (
                    <div key={item.id}>
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick facts sidebar */}
          <aside>
            <Card className="space-y-5">
              <h2 className="font-display text-lg font-semibold">
                Quick facts
              </h2>
              <dl className="space-y-4 text-sm">
                {profile.currentRole && (
                  <div>
                    <dt className="text-muted-foreground">Current role</dt>
                    <dd className="font-medium">{profile.currentRole}</dd>
                  </div>
                )}
                {profile.location && (
                  <div>
                    <dt className="text-muted-foreground">Location</dt>
                    <dd className="font-medium">{profile.location}</dd>
                  </div>
                )}
                {years !== null && (
                  <div>
                    <dt className="text-muted-foreground">Experience</dt>
                    <dd className="font-medium">{years}+ years</dd>
                  </div>
                )}
                <div>
                  <dt className="mb-2 text-muted-foreground">Key domains</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {profile.domains.map((d) => (
                      <Badge key={d}>{d}</Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
