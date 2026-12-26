import type {
  Achievement,
  Certification,
  Education,
  Experience,
  JourneyItem,
  Profile,
  Project,
  SectionVisibility,
  Skill,
  SkillCategory,
} from "@/types";

// Row types are loose on purpose; the DB constraints guarantee the values
/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;

export function toProfile(r: Row): Profile {
  return {
    fullName: r.full_name,
    headline: r.headline,
    currentRole: r.current_title,
    currentCompany: r.current_company,
    location: r.location,
    email: r.email,
    shortBio: r.short_bio,
    summary: r.summary,
    philosophy: r.philosophy,
    interests: r.interests ?? [],
    careerStartYear: r.career_start_year,
    domains: r.domains ?? [],
    avatarUrl: r.avatar_url,
    cvUrl: r.cv_url,
    links: {
      linkedin: r.linkedin_url,
      github: r.github_url,
      website: r.website_url,
    },
    isSample: r.is_sample,
  };
}

export function toSectionVisibility(r: Row): SectionVisibility {
  return {
    about: r.about,
    experience: r.experience,
    education: r.education,
    skills: r.skills,
    projects: r.projects,
    achievements: r.achievements,
    certifications: r.certifications,
    journey: r.journey,
    contact: r.contact,
  };
}

export function toExperience(r: Row): Experience {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    company: r.company,
    logoUrl: r.logo_url,
    title: r.title,
    employmentType: r.employment_type,
    startDate: r.start_date,
    endDate: r.end_date,
    location: r.location,
    summary: r.summary,
    responsibilities: r.responsibilities ?? [],
    technologies: r.technologies ?? [],
    projects: r.projects ?? [],
    contributions: r.contributions ?? [],
    achievements: r.achievements ?? [],
  };
}

export function toEducation(r: Row): Education {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    institution: r.institution,
    degree: r.degree,
    field: r.field,
    startDate: r.start_date,
    endDate: r.end_date,
    location: r.location,
    details: r.details,
    coursework: r.coursework ?? [],
    projects: r.projects ?? [],
    achievements: r.achievements ?? [],
  };
}

export function toSkillCategory(r: Row): SkillCategory {
  const skills: Skill[] = ((r.skills ?? []) as Row[])
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => ({ id: s.id, name: s.name, level: s.level }));

  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    name: r.name,
    order: r.sort_order,
    skills,
  };
}

export function toProject(r: Row): Project {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    slug: r.slug,
    title: r.title,
    thumbnailUrl: r.thumbnail_url,
    shortDescription: r.short_description,
    overview: r.overview,
    problem: r.problem,
    solution: r.solution,
    technologies: r.technologies ?? [],
    role: r.role,
    features: r.features ?? [],
    challenges: r.challenges ?? [],
    repoUrl: r.repo_url,
    demoUrl: r.demo_url,
    status: r.status,
    category: r.category,
    featured: r.featured,
    startDate: r.start_date,
  };
}

export function toAchievement(r: Row): Achievement {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    type: r.type,
    title: r.title,
    description: r.description,
    issuer: r.issuer,
    date: r.date,
  };
}

export function toCertification(r: Row): Certification {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    kind: r.kind,
    name: r.name,
    provider: r.provider,
    status: r.status,
    completedDate: r.completed_date,
    credentialUrl: r.credential_url,
    imageUrl: r.image_url,
  };
}

export function toJourneyItem(r: Row): JourneyItem {
  return {
    id: r.id,
    visible: r.visible,
    isSample: r.is_sample,
    stage: r.stage,
    title: r.title,
    description: r.description,
    timeframe: r.timeframe,
    tags: r.tags ?? [],
    order: r.sort_order,
  };
}
