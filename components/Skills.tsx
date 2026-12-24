import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PROJECTS, SKILLS } from '../constants';
import { Skill } from '../types';
import { useLanguage } from '../context/LanguageContext';
import BentoCard from './ui/BentoCard';
import SectionHeading from './ui/SectionHeading';

const Skills: React.FC = () => {
  const { t, language } = useLanguage();

  const groups: { category: Skill['category']; label: string; glyph: string; span: string }[] = [
    { category: 'frontend', label: t.skills.categories.frontend, glyph: '{}', span: 'lg:col-span-6' },
    { category: 'backend', label: t.skills.categories.backend, glyph: '|>', span: 'lg:col-span-6' },
    { category: 'tools', label: t.skills.categories.tools, glyph: '>_', span: 'lg:col-span-7' },
    { category: 'languages', label: t.skills.categories.languages, glyph: 'λ', span: 'lg:col-span-5' },
  ];

  return (
    <section id="skills" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" title={t.skills.title} subtitle={t.skills.subtitle} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {groups.map(({ category, label, glyph, span }, i) => (
            <BentoCard key={category} delay={(i % 2) * 120} className={`skill-card p-7 sm:p-9 ${span}`}>
              <span aria-hidden="true" className="skill-glyph">{glyph}</span>
              <h3 className="relative text-base text-sand">{label}</h3>
              <ul className="relative mt-6 space-y-5">
                {SKILLS.filter((skill) => skill.category === category).map((skill) => (
                  <li key={skill.name.en}>
                    <p className="font-display text-2xl font-bold tracking-tight text-cream sm:text-4xl">{skill.name[language]}</p>
                    <div className="mt-2 flex flex-wrap gap-2 empty:hidden">
                      {PROJECTS[language]
                        .filter((project) => skill.usedIn.includes(project.id))
                        .map((project) => (
                          <a
                            key={project.id}
                            href={`#${project.id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-accent/50 px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-ink"
                          >
                            {project.title}
                            <ArrowDownRight size={14} />
                          </a>
                        ))}
                    </div>
                  </li>
                ))}
              </ul>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
