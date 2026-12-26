import {
  getProfile,
  getProjects,
  getFeaturedProjects,
  getExperience,
  getSkillCategories,
} from "@/data";
import { yearsSince } from "@/lib/format";
import { Hero } from "@/components/sections/hero";
import { StatsStrip, type Stat } from "@/components/sections/stats-strip";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CareerHighlights } from "@/components/sections/career-highlights";
import { SkillsSnapshot } from "@/components/sections/skills-snapshot";
import { Cta } from "@/components/sections/cta";

export default async function HomePage() {
  // Fetch everything in parallel instead of one after another
  const [profile, allProjects, featured, experience, categories] =
    await Promise.all([
      getProfile(),
      getProjects(),
      getFeaturedProjects(),
      getExperience(),
      getSkillCategories(),
    ]);

  const years = yearsSince(profile.careerStartYear);
  const skillCount = categories.reduce((n, c) => n + c.skills.length, 0);

  // Only show stats we actually have data for
  const stats: Stat[] = [
    ...(years !== null
      ? [{ label: "Years of experience", value: `${years}+` }]
      : []),
    { label: "Projects", value: String(allProjects.length) },
    { label: "Technical domains", value: String(profile.domains.length) },
    { label: "Tools & technologies", value: String(skillCount) },
  ];

  return (
    <>
      <Hero profile={profile} />
      <StatsStrip stats={stats} />
      <FeaturedProjects projects={featured} />
      <CareerHighlights experience={experience} />
      <SkillsSnapshot categories={categories} />
      <Cta />
    </>
  );
}
