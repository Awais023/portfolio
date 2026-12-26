import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Certification, LearningKind } from "@/types";
import { formatDate } from "@/lib/format";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const kindLabels: Record<LearningKind, string> = {
  certification: "Certification",
  course: "Course",
  workshop: "Workshop",
  training: "Training",
};

export function CertificationCard({ item }: { item: Certification }) {
  return (
    <Card className="flex h-full flex-col gap-3 p-5">
      {item.imageUrl && (
        <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
          <Image
            src={item.imageUrl}
            alt={`${item.name} certificate`}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <Badge className="w-fit">{kindLabels[item.kind]}</Badge>
      <h3 className="font-display text-lg font-semibold">{item.name}</h3>
      <p className="text-sm text-muted-foreground">{item.provider}</p>
      <p className="text-sm text-muted-foreground">
        {item.status === "completed" && item.completedDate
          ? `Completed ${formatDate(item.completedDate)}`
          : "In progress"}
      </p>
      {item.credentialUrl && (
        <a
          href={item.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          View credential <ExternalLink size={14} />
        </a>
      )}
    </Card>
  );
}
