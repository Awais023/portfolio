import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/data";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { SampleBanner } from "@/components/ui/sample-banner";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";
import { buttonStyles } from "@/components/ui/button";
import { requireSection } from "@/lib/sections";

type Props = { params: Promise<{ slug: string }> };

// Pre-build a page for every project at build time
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
    },
  };
}

const statusLabels = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
  archived: "Archived",
};

function TextBlock({ title, text }: { title: string; text: string }) {
  if (!text) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
        {text}
      </p>
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <BulletList items={items} className="mt-3" />
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  await requireSection("projects");
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <SampleBanner show={Boolean(project.isSample)} />

      <Container className="py-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>{project.category}</span>
            <span aria-hidden>·</span>
            <span>{statusLabels[project.status]}</span>
            {project.startDate && (
              <>
                <span aria-hidden>·</span>
                <span>Started {formatDate(project.startDate)}</span>
              </>
            )}
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles("secondary")}
              >
                View repository <ExternalLink size={16} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles("primary")}
              >
                Live demo <ExternalLink size={16} />
              </a>
            )}
          </div>
        </header>

        <div className="relative mt-10 aspect-video max-w-4xl overflow-hidden rounded-2xl border border-border bg-muted">
          {project.thumbnailUrl ? (
            <Image
              src={project.thumbnailUrl}
              alt={`${project.title} screenshot`}
              fill
              priority
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-linear-to-br from-primary-soft to-muted text-muted-foreground">
              No image yet
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <TextBlock title="Overview" text={project.overview} />
            <TextBlock title="The problem" text={project.problem} />
            <TextBlock title="The solution" text={project.solution} />
            <ListBlock title="Key features" items={project.features} />
            <ListBlock
              title="Challenges and learnings"
              items={project.challenges}
            />
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="mb-3 text-sm font-semibold">Technologies</h2>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold">My role</h2>
              <p className="text-sm text-muted-foreground">{project.role}</p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
