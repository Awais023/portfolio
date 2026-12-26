import type { ReactNode } from "react";

export function Timeline({
  items,
}: {
  items: { id: string; content: ReactNode }[];
}) {
  return (
    <ol className="relative ml-3 space-y-8 border-l border-border">
      {items.map((item) => (
        <li key={item.id} className="relative pl-8">
          <span
            aria-hidden
            className="absolute -left-[7px] top-8 h-3 w-3 rounded-full border-2 border-primary bg-background"
          />
          {item.content}
        </li>
      ))}
    </ol>
  );
}
