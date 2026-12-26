import type { Education } from "@/types";
import { formatRange } from "@/lib/format";
import { BulletList } from "@/components/ui/bullet-list";
import { Badge } from "@/components/ui/badge";

function DetailGroup({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold">{title}</h4>
      <BulletList items={items} />
    </div>
  );
}

export function EducationItem({ edu }: { edu: Education }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <p className="text-sm text-muted-foreground">
        {formatRange(edu.startDate, edu.endDate)}
        {edu.location && ` · ${edu.location}`}
      </p>
      <h3 className="mt-1 font-display text-xl font-semibold">{edu.degree}</h3>
      <p className="text-primary">
        {edu.field} · {edu.institution}
      </p>
      {edu.details && (
        <p className="mt-2 text-sm text-muted-foreground">{edu.details}</p>
      )}

      {edu.coursework.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold">Relevant coursework</h4>
          <div className="flex flex-wrap gap-1.5">
            {edu.coursework.map((course) => (
              <Badge key={course}>{course}</Badge>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 space-y-4">
        <DetailGroup title="Academic projects" items={edu.projects} />
        <DetailGroup title="Achievements" items={edu.achievements} />
      </div>
    </div>
  );
}
