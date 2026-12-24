export interface Skill {
  name: { en: string; fr: string };
  category: 'frontend' | 'backend' | 'tools' | 'languages';
  /** Ids of the projects (see PROJECTS) where this skill was used. */
  usedIn: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  location?: string;
  description: string[];
  type: 'work' | 'education';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  /** Optional screenshot (e.g. "/projects/jeb.png" in public/). A themed placeholder is shown otherwise. */
  imageUrl?: string;
  /** Source code link (GitHub…). The "Code" button is hidden when absent. */
  repoUrl?: string;
  /** Live demo link. The "Demo" button is hidden when absent. */
  demoUrl?: string;
  type: 'web' | 'api' | 'system';
  /** Symbol shown in the hover preview when there is no imageUrl. */
  glyph: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}