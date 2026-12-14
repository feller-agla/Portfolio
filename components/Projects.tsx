import React from 'react';
import { ExternalLink, Github, Globe, Shield, Terminal } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';

const TYPE_ICONS: Record<Project['type'], typeof Globe> = {
  web: Globe,
  system: Terminal,
  security: Shield,
};

const Projects: React.FC = () => {
  const { t, language } = useLanguage();
  const projects = PROJECTS[language];

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyber-secondary">&lt;</span>
            {t.projects.title}
            <span className="text-cyber-secondary">/&gt;</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const TypeIcon = TYPE_ICONS[project.type];
            return (
            <div
              key={project.id}
              className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 hover:border-cyber-secondary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyber-secondary/10"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60"></div>
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-cyber-secondary/20 transform group-hover:scale-110 transition-transform duration-500">
                    <TypeIcon size={64} strokeWidth={1.25} className="text-cyber-secondary/70" aria-hidden="true" />
                  </div>
                )}
                <div className="absolute top-4 right-4 z-20 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-cyber-secondary">
                  {project.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyber-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2 py-1 bg-slate-700/50 rounded text-xs text-gray-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.repoUrl || project.demoUrl) && (
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                        <Github size={16} />
                        Code
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors ml-auto">
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;