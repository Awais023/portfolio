import { Award, Handshake, Lightbulb, Flag, Star } from "lucide-react";
import type { Achievement, AchievementType } from "@/types";
import { formatDate } from "@/lib/format";
import { Card } from "@/components/ui/card";

const typeMeta: Record<AchievementType, { label: string; icon: typeof Award }> =
  {
    recognition: { label: "Recognition", icon: Star },
    award: { label: "Award", icon: Award },
    "client-appreciation": { label: "Client appreciation", icon: Handshake },
    innovation: { label: "Innovation", icon: Lightbulb },
    milestone: { label: "Milestone", icon: Flag },
  };

export function AchievementCard({ item }: { item: Achievement }) {
  const { label, icon: Icon } = typeMeta[item.type];

  return (
    <Card className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <Icon size={20} aria-hidden />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">
          {label} · {formatDate(item.date)}
          {item.issuer && ` · ${item.issuer}`}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold">
          {item.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
      </div>
    </Card>
  );
}
