/* eslint-disable @typescript-eslint/no-empty-object-type */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// ─── Tech Tag ───
export interface TechTag {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'design' | 'mobile' | 'ai';
  color: string;
}

// ─── Metric ───
export interface Metric {
  value: number;
  suffix: string;
  label_id: string;
  label_en: string;
}

// ─── Build Process Phase ───
export interface BuildPhase {
  phase_id: string;
  phase_en: string;
  duration: string;
  desc_id: string;
  desc_en: string;
}

// ─── Challenge Item ───
export interface ChallengeItem {
  title_id: string;
  title_en: string;
  solution_id: string;
  solution_en: string;
}

// ─── Screenshot ───
export interface Screenshot {
  title: string;
  color: string;
  url: string;
}

// ─── Education Sub-types ───
export interface EducationCourse {
  name_id: string;
  name_en: string;
}

export interface EducationAchievement {
  icon: string;
  text_id: string;
  text_en: string;
}

export interface EducationThesis {
  title?: string;
  desc_id?: string;
  desc_en?: string;
  tech?: string[];
}

export interface EducationActivity {
  text_id: string;
  text_en: string;
}

// ─── Social Links ───
export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  whatsapp: string;
}

// ─── Hero Bio ───
export interface HeroBio {
  id: string;
  en: string;
}

// ─── Database Schema ───
export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          slug: string;
          order_index: number;
          featured: boolean;
          status: 'completed' | 'in_progress' | 'maintained';
          category: 'fullstack' | 'frontend' | 'backend' | 'mobile' | 'ai';
          name: string;
          subtitle_id: string | null;
          subtitle_en: string | null;
          short_desc_id: string | null;
          short_desc_en: string | null;
          challenge_id: string | null;
          challenge_en: string | null;
          solution_id: string | null;
          solution_en: string | null;
          outcome_id: string | null;
          outcome_en: string | null;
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
        };
        Insert: {
          id?: string;
          slug: string;
          order_index?: number;
          featured?: boolean;
          status?: 'completed' | 'in_progress' | 'maintained';
          category?: 'fullstack' | 'frontend' | 'backend' | 'mobile' | 'ai';
          name: string;
          subtitle_id?: string | null;
          subtitle_en?: string | null;
          short_desc_id?: string | null;
          short_desc_en?: string | null;
          challenge_id?: string | null;
          challenge_en?: string | null;
          solution_id?: string | null;
          solution_en?: string | null;
          outcome_id?: string | null;
          outcome_en?: string | null;
          link_official?: string | null;
          link_demo?: string | null;
          link_github?: string | null;
          role?: string;
          timeline?: string | null;
          team_size?: string;
          client?: string;
          cover_image?: string | null;
          screenshots?: Screenshot[];
          tech_tags?: TechTag[];
          metrics?: Metric[];
          build_process?: BuildPhase[];
          challenges?: ChallengeItem[];
          related_slugs?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          order_index?: number;
          featured?: boolean;
          status?: 'completed' | 'in_progress' | 'maintained';
          category?: 'fullstack' | 'frontend' | 'backend' | 'mobile' | 'ai';
          name?: string;
          subtitle_id?: string | null;
          subtitle_en?: string | null;
          short_desc_id?: string | null;
          short_desc_en?: string | null;
          challenge_id?: string | null;
          challenge_en?: string | null;
          solution_id?: string | null;
          solution_en?: string | null;
          outcome_id?: string | null;
          outcome_en?: string | null;
          link_official?: string | null;
          link_demo?: string | null;
          link_github?: string | null;
          role?: string;
          timeline?: string | null;
          team_size?: string;
          client?: string;
          cover_image?: string | null;
          screenshots?: Screenshot[];
          tech_tags?: TechTag[];
          metrics?: Metric[];
          build_process?: BuildPhase[];
          challenges?: ChallengeItem[];
          related_slugs?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          id: string;
          order_index: number;
          type: 'mastered' | 'learning' | 'tool';
          category: 'frontend' | 'backend' | 'database' | 'devops' | 'design' | 'mobile' | 'ai';
          name: string;
          experience: string | null;
          proficiency: number;
          confidence: 'expert' | 'proficient' | 'comfortable';
          use_case_id: string | null;
          use_case_en: string | null;
          progress: 'just_started' | 'getting_comfortable' | 'almost_there';
          why_id: string | null;
          why_en: string | null;
          resource: string | null;
          timeline: string | null;
          icon_url: string | null;
          color: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_index?: number;
          type?: 'mastered' | 'learning' | 'tool';
          category?: 'frontend' | 'backend' | 'database' | 'devops' | 'design' | 'mobile' | 'ai';
          name: string;
          experience?: string | null;
          proficiency?: number;
          confidence?: 'expert' | 'proficient' | 'comfortable';
          use_case_id?: string | null;
          use_case_en?: string | null;
          progress?: 'just_started' | 'getting_comfortable' | 'almost_there';
          why_id?: string | null;
          why_en?: string | null;
          resource?: string | null;
          timeline?: string | null;
          icon_url?: string | null;
          color?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_index?: number;
          type?: 'mastered' | 'learning' | 'tool';
          category?: 'frontend' | 'backend' | 'database' | 'devops' | 'design' | 'mobile' | 'ai';
          name?: string;
          experience?: string | null;
          proficiency?: number;
          confidence?: 'expert' | 'proficient' | 'comfortable';
          use_case_id?: string | null;
          use_case_en?: string | null;
          progress?: 'just_started' | 'getting_comfortable' | 'almost_there';
          why_id?: string | null;
          why_en?: string | null;
          resource?: string | null;
          timeline?: string | null;
          icon_url?: string | null;
          color?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      certificates: {
        Row: {
          id: string;
          order_index: number;
          category: 'webdev' | 'cloud' | 'ai' | 'design' | 'academic' | 'other';
          name_id: string;
          name_en: string | null;
          issuer: string;
          issuer_color: string;
          date_issued: string | null;
          has_expiry: boolean;
          expiry_date: string | null;
          credential_id: string | null;
          verify_url: string | null;
          desc_id: string | null;
          desc_en: string | null;
          skills_covered: string[];
          certificate_image: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_index?: number;
          category?: 'webdev' | 'cloud' | 'ai' | 'design' | 'academic' | 'other';
          name_id: string;
          name_en?: string | null;
          issuer: string;
          issuer_color?: string;
          date_issued?: string | null;
          has_expiry?: boolean;
          expiry_date?: string | null;
          credential_id?: string | null;
          verify_url?: string | null;
          desc_id?: string | null;
          desc_en?: string | null;
          skills_covered?: string[];
          certificate_image?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_index?: number;
          category?: 'webdev' | 'cloud' | 'ai' | 'design' | 'academic' | 'other';
          name_id?: string;
          name_en?: string | null;
          issuer?: string;
          issuer_color?: string;
          date_issued?: string | null;
          has_expiry?: boolean;
          expiry_date?: string | null;
          credential_id?: string | null;
          verify_url?: string | null;
          desc_id?: string | null;
          desc_en?: string | null;
          skills_covered?: string[];
          certificate_image?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      courses: {
        Row: {
          id: string;
          order_index: number;
          name_id: string;
          name_en: string | null;
          platform: string;
          status: 'completed' | 'in_progress' | 'planned';
          duration: string | null;
          has_certificate: boolean;
          resource_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_index?: number;
          name_id: string;
          name_en?: string | null;
          platform: string;
          status?: 'completed' | 'in_progress' | 'planned';
          duration?: string | null;
          has_certificate?: boolean;
          resource_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_index?: number;
          name_id?: string;
          name_en?: string | null;
          platform?: string;
          status?: 'completed' | 'in_progress' | 'planned';
          duration?: string | null;
          has_certificate?: boolean;
          resource_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      education: {
        Row: {
          id: string;
          order_index: number;
          institution: string;
          degree_id: string | null;
          degree_en: string | null;
          level: string | null;
          period_start: string | null;
          period_end: string | null;
          status: 'graduated' | 'ongoing';
          location: string | null;
          gpa: string | null;
          logo_url: string | null;
          courses: EducationCourse[];
          achievements: EducationAchievement[];
          thesis: EducationThesis;
          activities: EducationActivity[];
          created_at: string;
        };
        Insert: {
          id?: string;
          order_index?: number;
          institution: string;
          degree_id?: string | null;
          degree_en?: string | null;
          level?: string | null;
          period_start?: string | null;
          period_end?: string | null;
          status?: 'graduated' | 'ongoing';
          location?: string | null;
          gpa?: string | null;
          logo_url?: string | null;
          courses?: EducationCourse[];
          achievements?: EducationAchievement[];
          thesis?: EducationThesis;
          activities?: EducationActivity[];
          created_at?: string;
        };
        Update: {
          id?: string;
          order_index?: number;
          institution?: string;
          degree_id?: string | null;
          degree_en?: string | null;
          level?: string | null;
          period_start?: string | null;
          period_end?: string | null;
          status?: 'graduated' | 'ongoing';
          location?: string | null;
          gpa?: string | null;
          logo_url?: string | null;
          courses?: EducationCourse[];
          achievements?: EducationAchievement[];
          thesis?: EducationThesis;
          activities?: EducationActivity[];
          created_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
