// ─── Supabase Database Schema ────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  progress: number; // 0–100
  icon_name: string; // Lucide icon name
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      courses: {
        Row: Course;
        Insert: Omit<Course, "id" | "created_at">;
        Update: Partial<Omit<Course, "id" | "created_at">>;
      };
    };
  };
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string; // Lucide icon name
  href: string;
  badge?: number;
}

// ─── Activity / Contribution Graph ───────────────────────────────────────────

export interface ActivityDay {
  date: string; // ISO date string
  count: number; // 0–4 intensity
}

// ─── User / Profile ───────────────────────────────────────────────────────────

export interface UserProfile {
  name: string;
  avatar?: string;
  streak: number;
  totalXP: number;
  level: number;
  completedCourses: number;
}

// ─── Bento Tile ───────────────────────────────────────────────────────────────

export type BentoSize = "hero" | "standard" | "wide" | "tall";

export interface BentoTile {
  id: string;
  size: BentoSize;
  component: string;
}
