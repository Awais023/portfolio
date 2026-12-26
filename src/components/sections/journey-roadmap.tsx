import type { JourneyItem, JourneyStage } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

const stageMeta: Record<JourneyStage, { label: string; dot: string }> = {
  past: { label: "Where I've been", dot: "bg-muted-foreground" },
  current: { label: "Current focus", dot: "bg-primary" },
  exploring: { label: "Exploring", dot: "bg-primary/60" },
  goal: {
    label: "Where I'm heading",
    dot: "border-2 border-primary bg-background",
  },
};

export function JourneyRoadmap({ items }: { items: JourneyItem[] }) {
  return (
    <ol className="relative ml-4 space-y-10 border-l-2 border-dashed border-border">
      {items.map((item, i) => {
        const meta = stageMeta[item.stage];
        return (
          <li key={item.id} className="relative pl-10">
            <span
              aria-hidden
              className={cn(
                "absolute -left-[9px] top-1.5 h-4 w-4 rounded-full",
                meta.dot,
              )}
            />
            <Reveal delay={i * 0.06}>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {meta.label}
                {item.timeframe && (
                  <span className="font-normal normal-case tracking-normal text-muted-foreground">
                    {" "}
                    · {item.timeframe}
                  </span>
                )}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {item.description}
              </p>
              {item.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              )}
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
