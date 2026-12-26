import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import type { Profile } from "@/types";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export function Hero({ profile }: { profile: Profile }) {
  const initials = profile.fullName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            {profile.headline}
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m {profile.fullName}
          </h1>

          {profile.currentRole && (
            <p className="mt-4 text-lg font-medium">
              {profile.currentRole}
              {profile.currentCompany && (
                <span className="text-muted-foreground">
                  {" "}
                  at {profile.currentCompany}
                </span>
              )}
            </p>
          )}

          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            {profile.shortBio}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.domains.map((domain) => (
              <Badge key={domain}>{domain}</Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className={buttonStyles("primary", "lg")}>
              View projects <ArrowRight size={18} />
            </Link>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className={buttonStyles("secondary", "lg")}
              >
                <Download size={18} /> Download CV
              </a>
            )}
            <Link href="/contact" className={buttonStyles("ghost", "lg")}>
              <Mail size={18} /> Contact
            </Link>
          </div>

          <div className="mt-6 flex gap-5 text-sm text-muted-foreground">
            {profile.links.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
            )}
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-foreground"
              >
                Email
              </a>
            )}
          </div>
        </div>

        {/* Profile picture area */}
        <div className="mx-auto w-full max-w-xs">
          <div className="rounded-3xl bg-linear-to-br from-primary/40 via-primary-soft to-transparent p-1.5">
            <div className="relative aspect-square overflow-hidden rounded-[1.35rem] bg-card">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={`Portrait of ${profile.fullName}`}
                  fill
                  priority
                  sizes="320px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-display text-6xl font-bold text-primary">
                  {initials}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
