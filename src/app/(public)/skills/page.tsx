import type { Metadata } from "next";
import { getSkillCategories } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SkillCategoryCard } from "@/components/sections/skill-category-card";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Skills" };

export default async function SkillsPage() {
  await requireSection("skills");
  const categories = await getSkillCategories();

  return (
    <>
      <PageHeader
        title="Technical skills"
        description="The technologies, tools, and practices I work with."
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.04}>
              <SkillCategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
