/** Every homepage section id. Add a new id here when introducing a new section. */
export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "certifications"
  | "projects"
  | "github"
  | "contact";

export interface SectionConfig {
  id: SectionId;
  /** Short label used in navigation. */
  label: string;
  enabled: boolean;
  showInNav: boolean;
}

export type SocialId = "github" | "linkedin" | "facebook" | "instagram" | "messenger";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
  enabled: boolean;
  showInFooter: boolean;
}

export interface Highlight {
  title: string;
  text: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  academicStatus: string;
  availability: string;
  image: { src: string; alt: string; isPlaceholder: boolean };
  resume: { href: string; fileName: string };
  bio: string[];
  highlights: Highlight[];
  interests: string[];
  strengths: string[];
}

/** Proficiency labels. Only assign after reviewing real project evidence. */
export type ProficiencyLevel = "Proficient" | "Intermediate" | "Basic" | "Currently Learning";

export interface Skill {
  name: string;
  /** Leave undefined until the level is confirmed; no label is rendered. */
  level?: ProficiencyLevel;
  /** Path to the skill's SVG icon in /public. */
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export type TimelineType = "education" | "experience" | "milestone";

export interface TimelineEntry {
  id: string;
  type: TimelineType;
  title: string;
  organization?: string;
  period: string;
  description?: string;
}


export interface CertificationCategory {
  id: string;
  title: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: number;
  categoryId: string;
  credentialId?: string;
  /** Public verification URL. Only use verified links. */
  verifyUrl?: string;
  /** Optional description or verification note. */
  note?: string;
  /** Optional certificate image path under /public. */
  image?: string;
}


export interface ProjectLinks {
  live?: string;
  repo?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role?: string;
  /** "showcase" renders a large row; "grid" renders a compact card. */
  layout: "showcase" | "grid";
  /** Path under /public. Null renders a clearly temporary placeholder. */
  image: string | null;
  imageAlt: string;
  /** Verified technologies only. These are rendered. */
  tags: string[];
  /** Candidate technologies awaiting verification. These are NOT rendered. */
  unverifiedTags?: string[];
  links: ProjectLinks;
}

export interface ArchiveCollection {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  required: boolean;
  minLength?: number;
  maxLength: number;
  autoComplete?: string;
  placeholder?: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionData {
  total: number;
  days: ContributionDay[];
}

export interface MarkdownParagraph {
  type: "p";
  text: string;
}

export interface MarkdownList {
  type: "ul";
  items: string[];
}

export type MarkdownBlock = MarkdownParagraph | MarkdownList;

export interface AnalyticsConfig {
  enabled: boolean;
  provider: "ga4" | "plausible";
  id: string | undefined;
}
