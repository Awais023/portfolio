import { Container } from "@/components/ui/container";

export function SampleBanner({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10">
      <Container className="py-2 text-center text-sm text-amber-700 dark:text-amber-300">
        This page is showing sample placeholder content, not real information.
      </Container>
    </div>
  );
}
