import type { SkillCategory } from "@/types";
import { Card } from "@/components/ui/card";
import { LevelDots } from "@/components/ui/level-dots";

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <Card className="h-full">
      <h2 className="mb-4 font-display text-lg font-semibold">
        {category.name}
      </h2>
      <ul className="space-y-3">
        {category.skills.map((skill) => (
          <li
            key={skill.id}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span>{skill.name}</span>
            <LevelDots level={skill.level} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
