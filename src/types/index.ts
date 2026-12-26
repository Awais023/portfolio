/** "YYYY-MM" or "YYYY-MM-DD". ISO strings sort correctly as plain text. */
export type ISODate = string;

/** Fields every record shares */
interface BaseRecord {
  id: string;
  visible: boolean; // hide a record from the public site without deleting it
  isSample?: boolean; // true = placeholder content, to be replaced
}

/* ---------- Profile ---------- */

export interface SocialLinks {
  linkedin: string | null;
  github: string | null;
  website: string | null;
}

export interface Profile {
  fullName: string;
  headline: string; // e.g. "Software Quality Engineer"
  currentRole: string | null;
  currentCompany: string | null;
  location: string | null;
  email: string | null;
  shortBio: string; // 1-2 sentences for the hero
  summary: string; // longer professional summary
  philosophy: string; // NEW
  interests: string[]; // NEW
  careerStartYear: number | null; // years of experience is computed from this
  domains: string[]; // key technical domains
  avatarUrl: string | null;
  cvUrl: string | null;
  links: SocialLinks;
  isSample?: boolean;
}

/* ---------- Experience ---------- */

export type EmploymentType =
  | "full-time"
  | "part-time"
  | "contract"
  | "internship"
  | "freelance";

export interface Experience extends BaseRecord {
  company: string;
  logoUrl: string | null;
  title: string;
  employmentType: EmploymentType;
  startDate: ISODate;
  endDate: ISODate | null; // null = current job
  location: string | null;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  projects: string[];
  contributions: string[];
  achievements: string[];
}

/* ---------- Education ---------- */

export interface Education extends BaseRecord {
  institution: string;
  degree: string;
  field: string;
  startDate: ISODate;
  endDate: ISODate | null;
  location: string | null;
  details: string | null;
  coursework: string[];
  projects: string[];
  achievements: string[];
}

/* ---------- Skills ---------- */

export interface Skill {
  id: string;
  name: string;
  /** 1-5. null = not rated. Never filled in by default, you set it yourself. */
  level: number | null;
}

export interface SkillCategory extends BaseRecord {
  name: string;
  order: number;
  skills: Skill[];
}

/* ---------- Projects ---------- */

export type ProjectCategory =
  | "Test Automation"
  | "Web Development"
  | "Cloud Engineering"
  | "AI and Automation"
  | "Personal"
  | "Academic";

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "planned"
  | "archived";

export interface Project extends BaseRecord {
  slug: string; // used in the URL: /projects/<slug>
  title: string;
  thumbnailUrl: string | null;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  role: string;
  features: string[];
  challenges: string[]; // challenges and learnings
  repoUrl: string | null;
  demoUrl: string | null;
  status: ProjectStatus;
  category: ProjectCategory;
  featured: boolean;
  startDate: ISODate | null;
}

/* ---------- Achievements ---------- */

export type AchievementType =
  | "recognition"
  | "award"
  | "client-appreciation"
  | "innovation"
  | "milestone";

export interface Achievement extends BaseRecord {
  type: AchievementType;
  title: string;
  description: string;
  issuer: string | null;
  date: ISODate;
}

/* ---------- Certifications and learning ---------- */

export type LearningKind = "certification" | "course" | "workshop" | "training";

export interface Certification extends BaseRecord {
  kind: LearningKind;
  name: string;
  provider: string;
  status: "completed" | "in-progress";
  completedDate: ISODate | null; // null while in progress
  credentialUrl: string | null;
  imageUrl: string | null;
}

/* ---------- Career journey and goals ---------- */

export type JourneyStage = "past" | "current" | "exploring" | "goal";

export interface JourneyItem extends BaseRecord {
  stage: JourneyStage;
  title: string;
  description: string;
  timeframe: string | null; // free text, e.g. "2027" or "Next 12 months"
  tags: string[];
  order: number;
}

/* ---------- Section visibility ---------- */

export type SectionKey =
  | "about"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "achievements"
  | "certifications"
  | "journey"
  | "contact";

export type SectionVisibility = Record<SectionKey, boolean>;
