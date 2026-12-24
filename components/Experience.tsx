import React from 'react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { useScrollProgress } from '../hooks/useScrollProgress';
import BentoCard from './ui/BentoCard';
import SectionHeading from './ui/SectionHeading';

const Experience: React.FC = () => {
  const { t, language } = useLanguage();
  const experience = EXPERIENCE[language];
  const ref = useScrollProgress<HTMLOListElement>(0.7, 0.6);

  return (
    <section id="experience" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" title={t.experience.title} subtitle={t.experience.subtitle} />

        <ol ref={ref} className="relative ml-3 sm:ml-4 space-y-4 pl-7 sm:pl-10">
          {/* Timeline line, drawn by the scroll */}
          <li aria-hidden="true" className="timeline-line" />
          {experience.map((item, i) => {
            const isWork = item.type === 'work';
            const Icon = isWork ? Briefcase : GraduationCap;
            return (
              <li key={item.id} className="relative">
                {/* Timeline node */}
                <span className="absolute -left-7 sm:-left-10 top-7 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink">
                  <Icon size={15} />
                </span>

                <BentoCard delay={i * 100} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`px-3 py-1 rounded-full border font-mono text-xs ${
                      isWork
                        ? 'border-accent/30 bg-accent/10 text-accent'
                        : 'border-sand/30 bg-sand/10 text-sand'
                    }`}>
                      {isWork ? t.experience.work : t.experience.education}
                    </span>
                    <span className="font-mono text-xs text-sand">{item.period}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-cream">{item.title}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-cream/80">
                    <span className="font-medium text-accent">{item.company}</span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-sand-dim">
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    )}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-sand">
                    {item.description.map((desc, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {desc}
                      </li>
                    ))}
                  </ul>
                </BentoCard>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
