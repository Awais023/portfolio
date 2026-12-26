import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="pb-8 pt-4">
      <Container>
        <div className="rounded-2xl border border-border bg-linear-to-br from-primary-soft to-card px-8 py-14 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Open to professional conversations, collaboration, and new
            opportunities in quality engineering, cloud, and automation.
          </p>
          <Link
            href="/contact"
            className={buttonStyles("primary", "lg", "mt-8")}
          >
            <Mail size={18} /> Get in touch
          </Link>
        </div>
      </Container>
    </section>
  );
}
