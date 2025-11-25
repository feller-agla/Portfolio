import { ExperienceItem, Project, Skill, SocialLink } from './types';

export const PROFILE = {
  name: "Feller AGLA",
  email: "feller.agla@epitech.eu",
  phone: "01 46 16 86 41",
  location: "Cotonou, Benin",
  en: {
    title: "Bachelor in Computer Science Expertise",
    subtitle: "Cybersecurity Enthusiast & Full Stack Developer",
    bio: "Passionate about cybersecurity, I possess deep knowledge in C, C++, Haskell, and Python programming languages. I combine system expertise with modern web development mastery (React/Next.js) to create robust and secure solutions.",
    cvText: `
      Feller AGLA. Bachelor in Computer Science Expertise.
      Email: feller.agla@epitech.eu. Phone: 01 46 16 86 41. Address: Rue 2164, Cotonou.
      
      Profile: Passionate about cybersecurity, I possess knowledge in C, C++, Haskell, and Python programming languages. I am looking for an academic internship.
      
      Education:
      - Bachelor Cycle (3rd year), EPITECH BENIN Cotonou (Since Sept 2023)
      - Baccalaureate series D, CPEG Notre-Dame de Laurette (2022-2023)
      
      Experience:
      - JEB Startup Incubation Platform (Sept 2025, Academic Project): UI/UX, Next.js, Routing, Auth, Bilingual support.
      - Web and Mobile Development at CMarket (July 2024 - Nov 2024): Mobile app dev, e-commerce, multidisciplinary team.
      
      Skills:
      - UI SaaS: Next.js + TS, reusable components, responsive, accessibility.
      - State Management: Custom hooks, useMemo.
      - TypeScript: Typed entities, props security.
      - React/Next.js: File-system routing, dynamic pages.
      - Cybersecurity: Cybersecurity Training at IronSecur, CTF challenges, Burp Suite.
      - Programming: Haskell (Image compressor, Pandoc recode), C++ (Arcade project), C (Unix shell).
      
      Languages: French, English.
      Soft Skills: Sociability, Team spirit, Kindness.
      Interests: Dance, Music, Travel.
    `
  },
  fr: {
    title: "Bachelor en Expertise Informatique",
    subtitle: "Passionné de Cybersécurité & Développeur Full Stack",
    bio: "Passionné de cybersécurité, je possède des connaissances approfondies en langages de programmation C, C++, Haskell et Python. Je combine une expertise système avec une maîtrise du développement web moderne (React/Next.js) pour créer des solutions robustes et sécurisées.",
    cvText: `
      Feller AGLA. Bachelor en expertise informatique.
      Email: feller.agla@epitech.eu. Phone: 01 46 16 86 41. Address: Rue 2164, Cotonou.
      
      Profil: Passionné de cybersécurité je possède des connaissances en langages de programmation C, C++, Haskell et Python. Je souhaite faire mon stage académique au sein de votre entreprise.
      
      Formation:
      - Cycle Bachelor (3ème année), EPITECH BENIN Cotonou (Depuis sept 2023)
      - Baccalauréat série D, CPEG Notre-Dame de Laurette (2022-2023)
      
      Expérience:
      - JEB Startup Incubation Platform (Sept 2025, Projet Académique): UI/UX, Next.js, Routing, Auth, Support bilingue.
      - Développement web et mobile chez CMarket (Juillet 2024 - Nov 2024): Dev app mobile, e-commerce, équipe multidisciplinaire.
      
      Compétences:
      - UI SaaS: Next.js + TS, composants réutilisables, responsive, accessibilité.
      - Gestion d'état: Custom hooks, useMemo.
      - TypeScript: Entités typées, sécurité des props.
      - React/Next.js: Routage système de fichiers, pages dynamiques.
      - Cybersécurité: Formation IronSecur, challenges CTF, Burp Suite.
      - Programmation: Haskell (Compresseur d'image, Pandoc recode), C++ (Projet Arcade), C (Unix shell).
      
      Langues: Français, Anglais.
      Soft Skills: Sociabilité, Esprit d'équipe, Bienveillance.
      Intérêts: Danse, Musique, Voyage.
    `
  }
};

export const SKILLS: Skill[] = [
  { name: "React & Next.js", category: "frontend", level: 90 },
  { name: "TypeScript", category: "frontend", level: 85 },
  { name: "Tailwind CSS", category: "frontend", level: 90 },
  { name: "C & C++", category: "backend", level: 80 },
  { name: "Haskell", category: "backend", level: 75 },
  { name: "Python", category: "backend", level: 85 },
  { name: "Cybersecurity (CTF/Burp)", category: "security", level: 70 },
  { name: "Unix/Linux", category: "tools", level: 85 },
];

export const EXPERIENCE = {
  en: [
    {
      id: "exp-1",
      title: "Web and Mobile Development",
      company: "CMarket",
      period: "July 2024 - November 2024",
      location: "Cotonou, Benin",
      type: "work",
      description: [
        "Development of a mobile application for an e-commerce company.",
        "Collaboration with a multidisciplinary team for the design and implementation of a web development project."
      ]
    },
    {
      id: "exp-2",
      title: "JEB Startup Incubation Platform",
      company: "Epitech Academic Project",
      period: "September 2025 (Projected)",
      location: "Cotonou, Benin",
      type: "work",
      description: [
        "Development of the interface for an incubation platform.",
        "Filterable startup catalog, dynamic pages, purple gradient design system.",
        "Next.js routing, client-side authentication (roles) and bilingual FR/EN support."
      ]
    },
    {
      id: "edu-1",
      title: "Bachelor Cycle (3rd year)",
      company: "EPITECH BENIN",
      period: "Since September 2023",
      location: "Cotonou",
      type: "education",
      description: ["Computer Science Expertise", "Project-based learning"]
    }
  ],
  fr: [
    {
      id: "exp-1",
      title: "Développement Web et Mobile",
      company: "CMarket",
      period: "Juillet 2024 - Novembre 2024",
      location: "Cotonou, Bénin",
      type: "work",
      description: [
        "Développement d'une application mobile pour une entreprise de e-commerce.",
        "Collaboration avec une équipe multidisciplinaire pour la conception et la mise en place d'un projet de développement web."
      ]
    },
    {
      id: "exp-2",
      title: "JEB Startup Incubation Platform",
      company: "Projet Académique Epitech",
      period: "Septembre 2025 (Projeté)",
      location: "Cotonou, Bénin",
      type: "work",
      description: [
        "Développement de l’interface d’une plateforme d’incubation.",
        "Catalogue de startups filtrable, pages dynamiques, design system violet dégradé.",
        "Routage Next.js, authentification côté client (rôles) et support bilingue FR/EN."
      ]
    },
    {
      id: "edu-1",
      title: "Cycle Bachelor (3ème année)",
      company: "EPITECH BENIN",
      period: "Depuis septembre 2023",
      location: "Cotonou",
      type: "education",
      description: ["Expertise informatique", "Pédagogie par projets"]
    }
  ]
};

export const PROJECTS = {
  en: [
    {
      id: "proj-1",
      title: "JEB Platform",
      description: "SaaS startup incubation platform with role management, filterable catalog, and bilingual interface.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Auth"],
      imageUrl: "https://picsum.photos/800/600?random=1",
      type: "web"
    },
    {
      id: "proj-2",
      title: "Unix Shell Interpreter",
      description: "Complete design of a Unix command interpreter (Minishell) in C respecting POSIX standards.",
      technologies: ["C", "Unix", "Syscalls", "Process Management"],
      imageUrl: "https://picsum.photos/800/600?random=2",
      type: "system"
    },
    {
      id: "proj-3",
      title: "Arcade Engine",
      description: "Architecture of a modular game engine in C++ with dynamic loading of graphics libraries.",
      technologies: ["C++", "Design Patterns", "Shared Libraries"],
      imageUrl: "https://picsum.photos/800/600?random=3",
      type: "system"
    },
    {
      id: "proj-4",
      title: "Haskell Image Compressor",
      description: "Image compression algorithm implemented in pure functional programming.",
      technologies: ["Haskell", "Algorithms", "Functional Programming"],
      imageUrl: "https://picsum.photos/800/600?random=4",
      type: "system"
    },
    {
      id: "proj-5",
      title: "Server Vulnerability Tests",
      description: "Realization of CTF challenges and security audit via Burp Suite.",
      technologies: ["Burp Suite", "Network Security", "Penetration Testing"],
      imageUrl: "https://picsum.photos/800/600?random=5",
      type: "security"
    }
  ],
  fr: [
    {
      id: "proj-1",
      title: "JEB Platform",
      description: "Plateforme SaaS d'incubation de startups avec gestion de rôles, catalogue filtrable et interface bilingue.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Auth"],
      imageUrl: "https://picsum.photos/800/600?random=1",
      type: "web"
    },
    {
      id: "proj-2",
      title: "Unix Shell Interpreter",
      description: "Conception complète d'un interpréteur de commande Unix (Minishell) en C respectant les standards POSIX.",
      technologies: ["C", "Unix", "Syscalls", "Process Management"],
      imageUrl: "https://picsum.photos/800/600?random=2",
      type: "system"
    },
    {
      id: "proj-3",
      title: "Arcade Engine",
      description: "Architecture d'un moteur de jeu modulaire en C++ avec chargement dynamique de bibliothèques graphiques.",
      technologies: ["C++", "Design Patterns", "Shared Libraries"],
      imageUrl: "https://picsum.photos/800/600?random=3",
      type: "system"
    },
    {
      id: "proj-4",
      title: "Haskell Image Compressor",
      description: "Algorithme de compression d'image implémenté en programmation fonctionnelle pure.",
      technologies: ["Haskell", "Algorithms", "Functional Programming"],
      imageUrl: "https://picsum.photos/800/600?random=4",
      type: "system"
    },
    {
      id: "proj-5",
      title: "Server Vulnerability Tests",
      description: "Réalisation de challenges CTF et audit de sécurité via Burp Suite.",
      technologies: ["Burp Suite", "Network Security", "Penetration Testing"],
      imageUrl: "https://picsum.photos/800/600?random=5",
      type: "security"
    }
  ]
};

export const SOCIALS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://linkedin.com/in/feller-agla-148087303", icon: "linkedin" },
  { platform: "GitHub", url: "https://github.com/felleragla", icon: "github" },
  { platform: "Email", url: "mailto:feller.agla@epitech.eu", icon: "mail" }
];