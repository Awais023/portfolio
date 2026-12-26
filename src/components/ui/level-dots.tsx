import { cn } from "@/lib/utils";

export function LevelDots({ level }: { level: number | null }) {
  if (level === null) return null;

  return (
    <span
      role="img"
      aria-label={`Proficiency ${level} out of 5`}
      className="flex gap-1"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            i < level ? "bg-primary" : "bg-border",
          )}
        />
      ))}
    </span>
  );
}
