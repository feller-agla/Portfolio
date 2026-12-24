import { ExperienceItem, Project, Skill, SocialLink } from './types';

// Content source: CV "CV_Pro_Albéric Feller Junior_Agla.pdf" (December 2026).

export const PROFILE = {
  name: "Feller AGLA",
  email: "albericagla@yahoo.com",
  phone: "07 46 13 86 48",
  location: "Gagny, Île-de-France",
  en: {
    title: "MSc (M1) student at EPITECH International, specialising in software development",
    subtitle: "Full Stack Developer",
    bio: "Master of Science student at EPITECH, I build dynamic interfaces and complete web applications with React, Next.js and TypeScript, wired to REST APIs. Autonomous and at ease in agile teams, I am looking for a work-study internship as a Full Stack developer.",
    cvText: `
      Albéric Feller Junior AGLA ("Feller AGLA"). Looking for a work-study internship as a Full Stack Developer.
      Email: albericagla@yahoo.com. Phone: 07 46 13 86 48. Based in Gagny (93220), Île-de-France. Remote or on-site.

      Profile: Master of Science (M1) student at EPITECH International, specialising in software development. Experienced with React, Next.js and TypeScript, builds dynamic interfaces and complete web applications connected to REST APIs. Autonomous and comfortable in agile environments.

      Professional experience:
      - Web Developer Intern, NovaTech Vision, Paris (April 2026 - July 2026): design and development of web applications within a technical team; front-end and back-end feature integration, code reviews and application testing.
      - Web & Mobile Developer, CMarket (July 2024 - November 2024): development of a mobile application and contribution to an e-commerce web platform; worked in a multidisciplinary team turning business needs into technical features.

      Academic & Full Stack projects:
      - JEB Incubator Platform, EPITECH (September 2025): complete interface of an incubation platform in Next.js / TypeScript; filterable startup catalogue, dynamic pages (news, opportunities, profiles), file-system routing and parameterised routes; reusable components, strictly typed entities (startups, events, users), client-side authentication with roles, bilingual FR/EN.
      - TIME MANAGER back-end application, EPITECH (September 2026 - November 2026): complete back-end API in Elixir / Phoenix, user management and data persistence.
      - Earlier EPITECH projects: Unix shell in C, Arcade engine in C++, image compressor in Haskell.

      Education:
      - Master of Science (M1) in Computer Science, EPITECH International, Paris (September 2026 - June 2028).
      - Bachelor in Computer Science Expertise, EPITECH, Paris (September 2023 - August 2026).

      Technical skills:
      - Front-end: React, Next.js, TypeScript, dynamic routing, responsive design, state management (custom hooks, useMemo), accessibility.
      - Back-end & API: Node.js, REST APIs, databases (PostgreSQL / MongoDB), Elixir / Phoenix.
      - Tools & collaboration: Git / GitHub, Vercel, Render, code reviews, AI tools for development (Copilot, Antigravity, Claude).
      - Other languages: Python, C, C++, Haskell.

      Languages: French, English.
      Strengths: sociability, team spirit, kindness.
      Interests: dance, music, travel.
      References: available on request.
    `
  },
  fr: {
    title: "Étudiant en Master of Science (M1) à EPITECH International, spécialisé en développement logiciel",
    subtitle: "Développeur Full Stack",
    bio: "Étudiant en Master of Science à EPITECH, je conçois des interfaces dynamiques et des applications web complètes avec React, Next.js et TypeScript, en lien avec des API REST. Autonome et à l'aise en équipe agile, je recherche un stage alterné de développeur Full Stack.",
    cvText: `
      Albéric Feller Junior AGLA (« Feller AGLA »). Recherche un stage alterné de Développeur Full Stack.
      Email : albericagla@yahoo.com. Téléphone : 07 46 13 86 48. Basé à Gagny (93220), Île-de-France. Télétravail ou présentiel.

      Profil : étudiant en Master of Science (M1) à EPITECH International, spécialisé en développement logiciel. Expérimenté sur React, Next.js et TypeScript, il conçoit des interfaces dynamiques et des applications web complètes en lien avec des API REST. Autonome et à l'aise dans des environnements agiles.

      Expériences professionnelles :
      - Stagiaire Développeur Web, NovaTech Vision, Paris (avril 2026 - juillet 2026) : conception et développement d'applications web au sein d'une équipe technique ; intégration de fonctionnalités front-end et back-end, revues de code et tests applicatifs.
      - Développeur Web & Mobile, CMarket (juillet 2024 - novembre 2024) : développement d'une application mobile et participation à une plateforme web e-commerce ; travail en équipe multidisciplinaire pour traduire les besoins métiers en fonctionnalités techniques.

      Projets académiques & Full Stack :
      - Plateforme JEB Incubateur, EPITECH (septembre 2025) : interface complète d'une plateforme d'incubation en Next.js / TypeScript ; catalogue de startups filtrable, pages dynamiques (news, opportunités, profils), routage file-system et routes paramétrées ; composants réutilisables, typage strict des entités (startups, events, users), authentification côté client avec gestion des rôles, support bilingue FR/EN.
      - Application backend TIME MANAGER, EPITECH (septembre 2026 - novembre 2026) : API back-end complète en Elixir / Phoenix, gestion des utilisateurs et persistance des données.
      - Projets EPITECH antérieurs : shell Unix en C, moteur Arcade en C++, compresseur d'images en Haskell.

      Formations :
      - Master of Science (M1) en Informatique, EPITECH International, Paris (septembre 2026 - juin 2028).
      - Cycle Bachelor en Expertise Informatique, EPITECH, Paris (septembre 2023 - août 2026).

      Compétences techniques :
      - Front-end : React, Next.js, TypeScript, routing dynamique, design responsive, gestion d'état (hooks personnalisés, useMemo), accessibilité.
      - Back-end & API : Node.js, API REST, bases de données (PostgreSQL / MongoDB), Elixir / Phoenix.
      - Outils & collaboration : Git / GitHub, Vercel, Render, revues de code, outils d'IA pour le développement (Copilot, Antigravity, Claude).
      - Autres langages : Python, C, C++, Haskell.

      Langues : français, anglais.
      Atouts : sociabilité, esprit d'équipe, bienveillance.
      Centres d'intérêt : danse, musique, voyage.
      Références : disponibles sur demande.
    `
  }
};

export const SKILLS: Skill[] = [
  { name: { en: "React & Next.js", fr: "React & Next.js" }, category: "frontend", usedIn: ["proj-jeb"] },
  { name: { en: "TypeScript", fr: "TypeScript" }, category: "frontend", usedIn: ["proj-jeb"] },
  { name: { en: "Responsive & accessibility", fr: "Responsive & accessibilité" }, category: "frontend", usedIn: ["proj-jeb"] },
  { name: { en: "Elixir / Phoenix", fr: "Elixir / Phoenix" }, category: "backend", usedIn: ["proj-time"] },
  { name: { en: "Node.js & REST APIs", fr: "Node.js & API REST" }, category: "backend", usedIn: [] },
  { name: { en: "PostgreSQL / MongoDB", fr: "PostgreSQL / MongoDB" }, category: "backend", usedIn: [] },
  { name: { en: "Git / GitHub", fr: "Git / GitHub" }, category: "tools", usedIn: [] },
  { name: { en: "Vercel / Render", fr: "Vercel / Render" }, category: "tools", usedIn: [] },
  { name: { en: "Code reviews & AI tools", fr: "Revues de code & outils IA" }, category: "tools", usedIn: [] },
  { name: { en: "C / C++", fr: "C / C++" }, category: "languages", usedIn: ["proj-shell", "proj-arcade"] },
  { name: { en: "Haskell", fr: "Haskell" }, category: "languages", usedIn: ["proj-haskell"] },
  { name: { en: "Python", fr: "Python" }, category: "languages", usedIn: [] },
];

export const EXPERIENCE: Record<'en' | 'fr', ExperienceItem[]> = {
  en: [
    {
      id: "edu-msc",
      title: "Master of Science (M1) in Computer Science",
      company: "EPITECH International",
      period: "Sept. 2026 - June 2028",
      location: "Paris, France",
      type: "education",
      description: ["Specialisation in software development.", "Looking for a work-study internship alongside the programme."]
    },
    {
      id: "exp-novatech",
      title: "Web Developer Intern",
      company: "NovaTech Vision",
      period: "Apr. 2026 - July 2026",
      location: "Paris, France",
      type: "work",
      description: [
        "Design and development of web applications within a technical team.",
        "Front-end and back-end feature integration, code reviews and application testing."
      ]
    },
    {
      id: "exp-cmarket",
      title: "Web & Mobile Developer",
      company: "CMarket",
      period: "July 2024 - Nov. 2024",
      location: "Cotonou, Benin",
      type: "work",
      description: [
        "Development of a mobile application and contribution to an e-commerce web platform.",
        "Worked in a multidisciplinary team to turn business needs into technical features."
      ]
    },
    {
      id: "edu-bachelor",
      title: "Bachelor in Computer Science Expertise",
      company: "EPITECH",
      period: "Sept. 2023 - Aug. 2026",
      location: "Paris, France",
      type: "education",
      description: ["Project-based learning: C, C++, Haskell, then web and full stack development."]
    }
  ],
  fr: [
    {
      id: "edu-msc",
      title: "Master of Science (M1) en Informatique",
      company: "EPITECH International",
      period: "Sept. 2026 - juin 2028",
      location: "Paris, France",
      type: "education",
      description: ["Spécialisation en développement logiciel.", "Recherche d'un stage alterné en parallèle du cursus."]
    },
    {
      id: "exp-novatech",
      title: "Stagiaire Développeur Web",
      company: "NovaTech Vision",
      period: "Avr. 2026 - juil. 2026",
      location: "Paris, France",
      type: "work",
      description: [
        "Conception et développement d'applications web au sein d'une équipe technique.",
        "Intégration de fonctionnalités front-end et back-end, revues de code et participation aux tests applicatifs."
      ]
    },
    {
      id: "exp-cmarket",
      title: "Développeur Web & Mobile",
      company: "CMarket",
      period: "Juil. 2024 - nov. 2024",
      location: "Cotonou, Bénin",
      type: "work",
      description: [
        "Développement d'une application mobile et participation à la mise en place d'une plateforme web e-commerce.",
        "Collaboration au sein d'une équipe multidisciplinaire pour traduire les besoins métiers en fonctionnalités techniques."
      ]
    },
    {
      id: "edu-bachelor",
      title: "Cycle Bachelor en Expertise Informatique",
      company: "EPITECH",
      period: "Sept. 2023 - août 2026",
      location: "Paris, France",
      type: "education",
      description: ["Pédagogie par projets : C, C++, Haskell, puis développement web et Full Stack."]
    }
  ]
};

export const PROJECTS: Record<'en' | 'fr', Project[]> = {
  en: [
    {
      id: "proj-jeb",
      glyph: "{ }",
      title: "JEB Incubator Platform",
      description: "Complete interface of a startup incubation platform: filterable catalogue, dynamic pages (news, opportunities, profiles), client-side auth with roles and bilingual FR/EN support.",
      technologies: ["Next.js", "TypeScript", "File-system routing", "Auth & roles"],
      type: "web"
    },
    {
      id: "proj-time",
      glyph: "|>",
      title: "Time Manager",
      description: "Complete back-end API: user management and data persistence.",
      technologies: ["Elixir", "Phoenix", "REST API"],
      type: "api"
    },
    {
      id: "proj-shell",
      glyph: ">_",
      title: "Unix Shell",
      description: "A Unix command interpreter written in C, following POSIX behaviour.",
      technologies: ["C", "Unix", "Syscalls", "Processes"],
      type: "system"
    },
    {
      id: "proj-arcade",
      glyph: "++",
      title: "Arcade Engine",
      description: "Modular game engine in C++ with graphics libraries loaded at runtime.",
      technologies: ["C++", "Design patterns", "Shared libraries"],
      type: "system"
    },
    {
      id: "proj-haskell",
      glyph: "λ",
      title: "Image Compressor",
      description: "Image compression algorithm written in pure functional programming.",
      technologies: ["Haskell", "Algorithms", "Functional programming"],
      type: "system"
    }
  ],
  fr: [
    {
      id: "proj-jeb",
      glyph: "{ }",
      title: "Plateforme JEB Incubateur",
      description: "Interface complète d'une plateforme d'incubation de startups : catalogue filtrable, pages dynamiques (news, opportunités, profils), authentification avec gestion des rôles et support bilingue FR/EN.",
      technologies: ["Next.js", "TypeScript", "Routage file-system", "Auth & rôles"],
      type: "web"
    },
    {
      id: "proj-time",
      glyph: "|>",
      title: "Time Manager",
      description: "API back-end complète : gestion des utilisateurs et persistance des données.",
      technologies: ["Elixir", "Phoenix", "API REST"],
      type: "api"
    },
    {
      id: "proj-shell",
      glyph: ">_",
      title: "Shell Unix",
      description: "Interpréteur de commandes Unix écrit en C, conforme au comportement POSIX.",
      technologies: ["C", "Unix", "Appels système", "Processus"],
      type: "system"
    },
    {
      id: "proj-arcade",
      glyph: "++",
      title: "Moteur Arcade",
      description: "Moteur de jeu modulaire en C++ avec chargement dynamique des bibliothèques graphiques.",
      technologies: ["C++", "Design patterns", "Bibliothèques partagées"],
      type: "system"
    },
    {
      id: "proj-haskell",
      glyph: "λ",
      title: "Compresseur d'images",
      description: "Algorithme de compression d'images en programmation fonctionnelle pure.",
      technologies: ["Haskell", "Algorithmes", "Programmation fonctionnelle"],
      type: "system"
    }
  ]
};

// Technologies shown in the crossing ribbons (all taken from the CV's skills).
export const STACK: string[] = [
  "React", "Next.js", "TypeScript", "Node.js", "Elixir", "Phoenix", "PostgreSQL", "MongoDB", "Git", "Vercel", "Python", "C++", "Haskell",
];

export const SOCIALS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://linkedin.com/in/feller-agla-148087303", icon: "linkedin" },
  { platform: "GitHub", url: "https://github.com/feller-agla", icon: "github" },
  { platform: "Email", url: "mailto:albericagla@yahoo.com", icon: "mail" }
];
