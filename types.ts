export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'security' | 'tools';
  level: number;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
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
  type: 'web' | 'security' | 'system';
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