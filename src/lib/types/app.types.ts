import type { Database, TechTag, Metric, Screenshot, BuildPhase, ChallengeItem } from './database.types';

// ─── Locale-mapped Project ───
export interface ProjectLocale {
  id: string;
  slug: string;
  order_index: number;
  featured: boolean;
  status: 'completed' | 'in_progress' | 'maintained';
  category: 'fullstack' | 'frontend' | 'backend' | 'mobile' | 'ai';
  name: string;
  subtitle: string | null;
  shortDesc: string | null;
  challenge: string | null;
  solution: string | null;
  outcome: string | null;
  link_official: string | null;
  link_demo: string | null;
  link_github: string | null;
  role: string;
  timeline: string | null;
  team_size: string;
  client: string;
  cover_image: string | null;
  screenshots: Screenshot[];
  tech_tags: TechTag[];
  metrics: Metric[];
  build_process: BuildPhase[];
  challenges: ChallengeItem[];
  related_slugs: string[];
  created_at: string;
  updated_at: string;
}

// ─── Locale-mapped Skill ───
export interface SkillLocale {
  id: string;
  order_index: number;
  type: 'mastered' | 'learning' | 'tool';
  category: string;
  name: string;
  experience: string | null;
  proficiency: number;
  confidence: string;
  use_case: string | null;
  progress: string;
  why: string | null;
  resource: string | null;
  timeline: string | null;
  icon_url: string | null;
  color: string;
}

// ─── Locale-mapped Certificate ───
export interface CertificateLocale {
  id: string;
  order_index: number;
  category: string;
  name: string;
  issuer: string;
  issuer_color: string;
  date_issued: string | null;
  has_expiry: boolean;
  expiry_date: string | null;
  credential_id: string | null;
  verify_url: string | null;
  description: string | null;
  skills_covered: string[];
  certificate_image: string | null;
}

// ─── Locale-mapped Course ───
export interface CourseLocale {
  id: string;
  order_index: number;
  name: string;
  platform: string;
  status: string;
  duration: string | null;
  has_certificate: boolean;
  resource_url: string | null;
}

// ─── Locale-mapped Education ───
export interface EducationLocale {
  id: string;
  order_index: number;
  institution: string;
  degree: string | null;
  level: string | null;
  period_start: string | null;
  period_end: string | null;
  status: string;
  location: string | null;
  gpa: string | null;
  logo_url: string | null;
  courses: { name: string }[];
  achievements: { icon: string; text: string }[];
  thesis: { title?: string; description?: string; tech?: string[] };
  activities: { text: string }[];
}

// ─── Utility Types ───
export type Locale = 'id' | 'en';

export type ProjectRow = Database['public']['Tables']['projects']['Row'];
export type SkillRow = Database['public']['Tables']['skills']['Row'];
export type CertificateRow = Database['public']['Tables']['certificates']['Row'];
export type CourseRow = Database['public']['Tables']['courses']['Row'];
export type EducationRow = Database['public']['Tables']['education']['Row'];
export type SettingsRow = Database['public']['Tables']['site_settings']['Row'];
