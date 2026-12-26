import { createPublicClient } from "@/lib/supabase/public";
import {
  toAchievement,
  toCertification,
  toEducation,
  toExperience,
  toJourneyItem,
  toProfile,
  toProject,
  toSectionVisibility,
  toSkillCategory,
} from "@/lib/supabase/mappers";
import type {
  Achievement,
  Certification,
  Education,
  Experience,
  JourneyItem,
  Profile,
  Project,
  SectionVisibility,
  SkillCategory,
} from "@/types";

function fail(what: string, message: string): never {
  throw new Error(`Failed to load ${what}: ${message}`);
}

export async function getProfile(): Promise<Profile> {
  const { data, error } = await createPublicClient()
    .from("profile")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) fail("profile", error.message);
  return toProfile(data);
}

export async function getSectionVisibility(): Promise<SectionVisibility> {
  const { data, error } = await createPublicClient()
    .from("section_visibility")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) fail("section visibility", error.message);
  return toSectionVisibility(data);
}

export async function getExperience(): Promise<Experience[]> {
  const { data, error } = await createPublicClient()
    .from("experience")
    .select("*")
    .eq("visible", true)
    .order("start_date", { ascending: false });
  if (error) fail("experience", error.message);
  return data.map(toExperience);
}

export async function getEducation(): Promise<Education[]> {
  const { data, error } = await createPublicClient()
    .from("education")
    .select("*")
    .eq("visible", true)
    .order("start_date", { ascending: false });
  if (error) fail("education", error.message);
  return data.map(toEducation);
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  const { data, error } = await createPublicClient()
    .from("skill_categories")
    .select("*, skills(*)")
    .eq("visible", true)
    .order("sort_order", { ascending: true });
  if (error) fail("skills", error.message);
  return data.map(toSkillCategory);
}

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await createPublicClient()
    .from("projects")
    .select("*")
    .eq("visible", true)
    .order("created_at", { ascending: true });
  if (error) fail("projects", error.message);
  return data.map(toProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const { data, error } = await createPublicClient()
    .from("projects")
    .select("*")
    .eq("visible", true)
    .eq("featured", true)
    .order("created_at", { ascending: true });
  if (error) fail("featured projects", error.message);
  return data.map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const { data, error } = await createPublicClient()
    .from("projects")
    .select("*")
    .eq("visible", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) fail("project", error.message);
  return data ? toProject(data) : null;
}

export async function getAchievements(): Promise<Achievement[]> {
  const { data, error } = await createPublicClient()
    .from("achievements")
    .select("*")
    .eq("visible", true)
    .order("date", { ascending: false });
  if (error) fail("achievements", error.message);
  return data.map(toAchievement);
}

export async function getCertifications(): Promise<Certification[]> {
  const { data, error } = await createPublicClient()
    .from("certifications")
    .select("*")
    .eq("visible", true)
    .order("created_at", { ascending: true });
  if (error) fail("certifications", error.message);
  return data.map(toCertification);
}

export async function getJourney(): Promise<JourneyItem[]> {
  const { data, error } = await createPublicClient()
    .from("journey_items")
    .select("*")
    .eq("visible", true)
    .order("sort_order", { ascending: true });
  if (error) fail("journey", error.message);
  return data.map(toJourneyItem);
}
