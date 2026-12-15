import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './ui/SectionHeading';

interface ProjectRowProps {
  project: Project;
  typeLabel: string;
  onEnter: () => void;
}

/** One project as a large typographic row; laterite floods it on hover. */
const ProjectRow: React.FC<ProjectRowProps> = ({ project, typeLabel, onEnter }) => {
  const ref = useReveal<HTMLLIElement>();

  return (
    <li ref={ref} id={project.id} onPointerEnter={onEnter} className="reveal project-row">
      <div className="lg:col-span-8">
        <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-tight transition-transform duration-500 sm:text-5xl">
          {project.title}
        </h3>
        <p className="project-muted mt-4 max-w-xl leading-relaxed">{project.description}</p>
        {project.imageUrl && (
          <img src={project.imageUrl} alt="" loading="lazy" className="mt-5 w-full rounded-2xl object-cover lg:hidden" />
        )}
        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-5 flex items-center gap-6 text-sm font-medium">
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Github size={16} />
                Code
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                Demo
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end lg:text-right">
        <span className="text-base font-medium">{typeLabel}</span>
        <p className="project-muted text-sm leading-relaxed lg:max-w-[12rem]">{project.technologies.join(', ')}</p>
      </div>
    </li>
  );
};

interface ProjectPreviewProps {
  projects: Project[];
  active: number;
  visible: boolean;
  onLost: () => void;
}

/**
 * Floating card that trails the cursor vertically and leans into its movement (desktop only).
 * Horizontally it stays in the gap between the description and the technologies.
 */
const ProjectPreview: React.FC<ProjectPreviewProps> = ({ projects, active, visible, onLost }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !visible) return;
    let frame = 0;
    let x: number | null = null;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (x === null) return;
      const dx = targetX - x;
      const dy = targetY - y;
      x += dx * 0.12;
      y += dy * 0.12;
      const lean = Math.max(Math.min(dx * 0.08 + dy * 0.06, 14), -14);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${lean}deg)`;
    };
    const onMove = (e: PointerEvent) => {
      targetX = window.innerWidth * (0.68 + (e.clientX / window.innerWidth - 0.5) * 0.02);
      cursorX = e.clientX;
      targetY = e.clientY;
      if (x === null) {
        x = targetX;
        y = targetY;
      }
    };
    // Scrolling moves the list away without any pointer event: check what is under the cursor.
    const onScroll = () => {
      if (x !== null && !document.elementFromPoint(cursorX, targetY)?.closest('.project-row')) onLost();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [visible, onLost]);

  return (
    <div ref={ref} aria-hidden="true" className="project-preview">
      <div className={`project-preview-card ${visible ? 'is-visible' : ''}`}>
        <div className="project-preview-reel" style={{ transform: `translateY(${-active * 100}%)` }}>
          {projects.map((project) => (
            <div key={project.id} className="project-preview-slide">
              {project.imageUrl ? (
                <img src={project.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <span>{project.glyph}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const { t, language } = useLanguage();
  const projects = PROJECTS[language];
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const hide = useCallback(() => setVisible(false), []);

  return (
    <section id="projects" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" title={t.projects.title} subtitle={t.projects.subtitle} />

        <ul
          className="border-t border-cream/15"
          onPointerEnter={(e) => setVisible(e.pointerType === 'mouse')}
          onPointerLeave={hide}
        >
          {projects.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              typeLabel={t.projects.types[project.type]}
              onEnter={() => setActive(i)}
            />
          ))}
        </ul>
      </div>
      <ProjectPreview projects={projects} active={active} visible={visible} onLost={hide} />
    </section>
  );
};

export default Projects;
