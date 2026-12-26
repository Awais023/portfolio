"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Experience, EmploymentType } from "@/types";
import { cn } from "@/lib/utils";
import { formatRange } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";

const typeLabels: Record<EmploymentType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
  freelance: "Freelance",
};

function DetailGroup({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold">{title}</h4>
      <BulletList items={items} />
    </div>
  );
}

export function ExperienceItem({
  job,
  defaultOpen = false,
}: {
  job: Experience;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  const hasDetails =
    job.responsibilities.length > 0 ||
    job.projects.length > 0 ||
    job.contributions.length > 0 ||
    job.achievements.length > 0;

  return (
    <div className="rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        disabled={!hasDetails}
        className="flex w-full items-start justify-between gap-4 rounded-xl p-6 text-left disabled:cursor-default"
      >
        <div>
          <p className="text-sm text-muted-foreground">
            {formatRange(job.startDate, job.endDate)} ·{" "}
            {typeLabels[job.employmentType]}
            {job.location && ` · ${job.location}`}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold">
            {job.title}
          </h3>
          <p className="text-primary">{job.company}</p>
          <p className="mt-2 text-sm text-muted-foreground">{job.summary}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
        {hasDetails && (
          <ChevronDown
            size={20}
            className={cn(
              "mt-1 shrink-0 text-muted-foreground transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        )}
      </button>

      {/* Animated expand: a grid row going from 0fr to 1fr */}
      <div
        id={panelId}
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-5 border-t border-border p-6">
            <DetailGroup
              title="Responsibilities"
              items={job.responsibilities}
            />
            <DetailGroup title="Projects and products" items={job.projects} />
            <DetailGroup
              title="Major contributions"
              items={job.contributions}
            />
            <DetailGroup
              title="Achievements and impact"
              items={job.achievements}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
