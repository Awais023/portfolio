import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SkillCategory } from "@/types";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function SkillsSnapshot({
  categories,
}: {
  categories: SkillCategory[];
}) {
  if (categories.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow="Toolbox"
        title="Technical skills"
        description="The technologies and tools I work with."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal key={category.id} delay={i * 0.04}>
            <Card className="h-full p-5">
              <h3 className="mb-3 font-display text-base font-semibold">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <Badge key={skill.id}>{skill.name}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Link
        href="/skills"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        Explore all skills <ArrowRight size={16} />
      </Link>
    </Section>
  );
}
