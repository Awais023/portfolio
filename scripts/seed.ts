import { config } from "dotenv";
config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import { profile } from "../src/data/profile";
import { experience } from "../src/data/experience";
import { education } from "../src/data/education";
import { skillCategories } from "../src/data/skills";
import { projects } from "../src/data/projects";
import { achievements } from "../src/data/achievements";
import { certifications } from "../src/data/certifications";
import { journey } from "../src/data/journey";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Missing Supabase env vars in .env.local");

const db = createClient(url, key, { auth: { persistSession: false } });

function check(label: string, error: { message: string } | null) {
  if (error) {
    console.error(`FAILED: ${label}: ${error.message}`);
    process.exit(1);
  }
  console.log(`ok: ${label}`);
}

async function main() {
  // Refuse to run twice, which would create duplicates
  const { count } = await db
    .from("experience")
    .select("*", { count: "exact", head: true });
  if (count && count > 0) {
    console.log("Database already has data. Seed skipped.");
    return;
  }

  check(
    "profile",
    (
      await db
        .from("profile")
        .update({
          full_name: profile.fullName,
          headline: profile.headline,
          current_title: profile.currentRole,
          current_company: profile.currentCompany,
          location: profile.location,
          email: profile.email,
          short_bio: profile.shortBio,
          summary: profile.summary,
          philosophy: profile.philosophy,
          interests: profile.interests,
          career_start_year: profile.careerStartYear,
          domains: profile.domains,
          avatar_url: profile.avatarUrl,
          cv_url: profile.cvUrl,
          linkedin_url: profile.links.linkedin,
          github_url: profile.links.github,
          website_url: profile.links.website,
          is_sample: true,
        })
        .eq("id", 1)
    ).error,
  );

  check(
    "experience",
    (
      await db.from("experience").insert(
        experience.map((e) => ({
          visible: e.visible,
          is_sample: true,
          company: e.company,
          logo_url: e.logoUrl,
          title: e.title,
          employment_type: e.employmentType,
          start_date: e.startDate,
          end_date: e.endDate,
          location: e.location,
          summary: e.summary,
          responsibilities: e.responsibilities,
          technologies: e.technologies,
          projects: e.projects,
          contributions: e.contributions,
          achievements: e.achievements,
        })),
      )
    ).error,
  );

  check(
    "education",
    (
      await db.from("education").insert(
        education.map((e) => ({
          visible: e.visible,
          is_sample: true,
          institution: e.institution,
          degree: e.degree,
          field: e.field,
          start_date: e.startDate,
          end_date: e.endDate,
          location: e.location,
          details: e.details,
          coursework: e.coursework,
          projects: e.projects,
          achievements: e.achievements,
        })),
      )
    ).error,
  );

  // Skills: insert each category, then its skills with the new category id
  for (const cat of skillCategories) {
    const { data, error } = await db
      .from("skill_categories")
      .insert({
        visible: cat.visible,
        is_sample: true,
        name: cat.name,
        sort_order: cat.order,
      })
      .select("id")
      .single();
    check(`category ${cat.name}`, error);

    check(
      `skills of ${cat.name}`,
      (
        await db.from("skills").insert(
          cat.skills.map((s, i) => ({
            category_id: data!.id,
            name: s.name,
            level: s.level,
            sort_order: i,
          })),
        )
      ).error,
    );
  }

  check(
    "projects",
    (
      await db.from("projects").insert(
        projects.map((p) => ({
          visible: p.visible,
          is_sample: true,
          slug: p.slug,
          title: p.title,
          thumbnail_url: p.thumbnailUrl,
          short_description: p.shortDescription,
          overview: p.overview,
          problem: p.problem,
          solution: p.solution,
          technologies: p.technologies,
          role: p.role,
          features: p.features,
          challenges: p.challenges,
          repo_url: p.repoUrl,
          demo_url: p.demoUrl,
          status: p.status,
          category: p.category,
          featured: p.featured,
          start_date: p.startDate,
        })),
      )
    ).error,
  );

  check(
    "achievements",
    (
      await db.from("achievements").insert(
        achievements.map((a) => ({
          visible: a.visible,
          is_sample: true,
          type: a.type,
          title: a.title,
          description: a.description,
          issuer: a.issuer,
          date: a.date,
        })),
      )
    ).error,
  );

  check(
    "certifications",
    (
      await db.from("certifications").insert(
        certifications.map((c) => ({
          visible: c.visible,
          is_sample: true,
          kind: c.kind,
          name: c.name,
          provider: c.provider,
          status: c.status,
          completed_date: c.completedDate,
          credential_url: c.credentialUrl,
          image_url: c.imageUrl,
        })),
      )
    ).error,
  );

  check(
    "journey",
    (
      await db.from("journey_items").insert(
        journey.map((j) => ({
          visible: j.visible,
          is_sample: true,
          stage: j.stage,
          title: j.title,
          description: j.description,
          timeframe: j.timeframe,
          tags: j.tags,
          sort_order: j.order,
        })),
      )
    ).error,
  );

  console.log("Seed complete.");
}

main();
