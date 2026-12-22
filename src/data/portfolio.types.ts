export interface ContactLink {
  label: string;
  href: string;
  /** Short public handle shown beside the label, e.g. "@stvdn". */
  handle?: string;
}

export interface JobEntry {
  title: string;
  company: string;
  dateRange: string;
  location: string;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  university: string;
  degree: string;
  dateRange?: string;
  minor?: string;
}

export type ProjectLinkKind = "live" | "code";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

export interface Project {
  title: string;
  description: string;
  techTags?: string[];
  links?: ProjectLink[];
}

export interface PortfolioData {
  name: string;
  role: string;
  roleAlternatives: [string, string];
  bio: string;
  /** Used for the contact form's mailto fallback; not listed on the page. */
  email: string;
  contactLinks: ContactLink[];
  experience: JobEntry[];
  skills: SkillCategory[];
  education: Education[];
  projects: Project[];
  certifications: string[];
}
