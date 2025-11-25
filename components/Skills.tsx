import React from 'react';
import { SKILLS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Skills: React.FC = () => {
  const { t } = useLanguage();
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'frontend': return t.skills.categories.frontend;
      case 'backend': return t.skills.categories.backend;
      case 'security': return t.skills.categories.security;
      default: return t.skills.categories.others;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyber-secondary">&lt;</span>
            {t.skills.title}
            <span className="text-cyber-secondary">/&gt;</span>
          </h2>
          <p className="text-gray-400">
            {t.skills.subtitle}
          </p>
          <div className="h-1 w-20 bg-cyber-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category} className="glass-panel p-6 rounded-xl hover:border-cyber-secondary/30 transition-all duration-300 group">
              <h3 className="text-xl font-mono font-bold text-cyber-secondary mb-6 capitalize group-hover:text-white transition-colors">
                {getCategoryLabel(category)}
              </h3>
              
              <div className="space-y-6">
                {SKILLS.filter(s => s.category === category).map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                      <span className="text-xs font-mono text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyber-secondary to-cyber-primary rounded-full transform origin-left transition-transform duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;