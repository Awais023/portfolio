import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Experience } from "@/types";
import { formatRange } from "@/lib/format";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export function CareerHighlights({ experience }: { experience: Experience[] }) {
  if (experience.length === 0) return null;

  return (
    <Section className="border-y border-border bg-card">
      <SectionHeading eyebrow="Career" title="Recent experience" />

      <ol className="relative ml-3 space-y-10 border-l border-border">
        {experience.slice(0, 3).map((job, i) => (
          <li key={job.id} className="relative pl-8">
            {/* Timeline dot */}
            <span
              aria-hidden
              className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background"
            />
            <Reveal delay={i * 0.08}>
              <p className="text-sm text-muted-foreground">
                {formatRange(job.startDate, job.endDate)}
                {job.location && ` · ${job.location}`}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">
                {job.title}
              </h3>
              <p className="text-primary">{job.company}</p>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {job.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Link
        href="/experience"
        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        Full experience <ArrowRight size={16} />
      </Link>
    </Section>
  );
}
