export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  subServices?: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number; // 1–5
  category: "language" | "framework" | "tool" | "other";
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string; // ISO string
  excerpt: string;
  tags: string[];
  content: string; // Markdown or HTML
  readingTime: number; // minutes
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}
