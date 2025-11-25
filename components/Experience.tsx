import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Experience: React.FC = () => {
  const { t, language } = useLanguage();
  const experience = EXPERIENCE[language];

  return (
    <section id="experience" className="py-20 bg-slate-950 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyber-secondary">&lt;</span>
            {t.experience.title}
            <span className="text-cyber-secondary">/&gt;</span>
          </h2>
          <p className="text-gray-400">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="space-y-12">
          {experience.map((item, index) => (
            <div key={item.id} className="relative pl-8 sm:pl-0">
              {/* Timeline Line */}
              <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
              
              <div className={`flex flex-col sm:flex-row items-start gap-8 ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 sm:left-1/2 w-4 h-4 rounded-full bg-cyber-secondary border-4 border-slate-950 -translate-x-[5px] sm:-translate-x-1/2 mt-1.5 z-10 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>

                {/* Content */}
                <div className="w-full sm:w-1/2">
                  <div className={`bg-slate-900/50 p-6 rounded-xl border border-white/5 hover:border-cyber-secondary/30 transition-colors ${index % 2 === 0 ? 'sm:text-left' : 'sm:text-right'}`}>
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}>
                      <span className="px-3 py-1 rounded-full bg-cyber-primary/10 text-cyber-primary text-xs font-mono border border-cyber-primary/20">
                        {item.period}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <div className={`flex items-center gap-2 text-cyber-secondary mb-4 ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}>
                      {item.type === 'work' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                      <span className="font-medium">{item.company}</span>
                    </div>

                    <ul className={`space-y-2 text-gray-400 text-sm ${index % 2 === 0 ? 'text-left' : 'sm:text-right text-left'}`}>
                      {item.description.map((desc, i) => (
                        <li key={i} className="leading-relaxed">
                          • {desc}
                        </li>
                      ))}
                    </ul>
                    
                    <div className={`flex items-center gap-1 text-xs text-gray-500 mt-4 ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}>
                      <MapPin size={12} />
                      {item.location}
                    </div>
                  </div>
                </div>
                
                {/* Empty space for the other side */}
                <div className="hidden sm:block w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;