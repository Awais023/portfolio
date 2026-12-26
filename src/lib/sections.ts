import { notFound } from "next/navigation";
import { getSectionVisibility } from "@/data";
import type { SectionKey } from "@/types";

export async function requireSection(key: SectionKey) {
  const visibility = await getSectionVisibility();
  if (!visibility[key]) notFound();
}
