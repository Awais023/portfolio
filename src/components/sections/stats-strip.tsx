import { Container } from "@/components/ui/container";

export type Stat = { label: string; value: string };

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="border-b border-border bg-card">
      <Container>
        <dl className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-8 text-center">
              <dd className="font-display text-3xl font-bold text-primary">
                {stat.value}
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
