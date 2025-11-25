import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, SOCIALS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const profile = PROFILE[language];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 md:pt-0">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-cyber-secondary/20 rounded-full blur-3xl -z-10 animate-pulse-fast"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-cyber-accent/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
          
          {/* Left Column: Text Content */}
          <div className="flex-1 text-center md:text-left w-full">
            <div className="inline-block mb-4 px-4 py-1 rounded-full border border-cyber-secondary/30 bg-cyber-secondary/10 text-cyber-secondary font-mono text-xs md:text-sm">
              {t.hero.welcome}
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 tracking-tight leading-tight">
              {t.hero.greeting} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-secondary to-cyber-primary">
                {PROFILE.name}
              </span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-6 md:mb-8 font-light min-h-[3rem] md:h-12">
              {profile.subtitle}
            </h2>
            
            <p className="max-w-2xl text-base sm:text-lg text-gray-300 mb-8 md:mb-10 leading-relaxed mx-auto md:mx-0">
              {profile.bio}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a 
                href="#projects"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-lg bg-cyber-secondary hover:bg-emerald-400 text-slate-900 font-bold transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
              >
                {t.hero.viewProjects}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="#contact"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-lg border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {t.hero.contactMe}
              </a>

              <a 
                href="public/CV_Feller_Agla.pdf"
                download="Feller_AGLA_CV.pdf"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-lg border border-cyber-accent/50 hover:bg-cyber-accent/10 text-cyber-accent font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {t.hero.downloadCV}
                <Download className="w-4 h-4" />
              </a>
            </div>

             {/* Socials quick access */}
             <div className="flex gap-4 mt-8 justify-center md:justify-start">
              {SOCIALS.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700 text-gray-400 hover:text-white transition-colors border border-white/10"
                  aria-label={social.platform}
                >
                  {social.icon === 'github' && <Github size={20} />}
                  {social.icon === 'linkedin' && <Linkedin size={20} />}
                  {social.icon === 'mail' && <Mail size={20} />} 
                </a>
              ))}
             </div>
          </div>

          {/* Right Column: Photo */}
          <div className="flex-1 flex justify-center md:justify-end relative w-full">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 group">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyber-secondary to-cyber-primary rounded-xl opacity-30 group-hover:opacity-50 blur-xl transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-secondary to-cyber-primary rounded-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main Image Container */}
              <div className="relative w-full h-full bg-slate-900 rounded-xl overflow-hidden border border-white/10 transform transition-transform duration-500 group-hover:scale-[1.02] group-hover:-rotate-1">
                <div className="absolute inset-0 bg-cyber-secondary/10 mix-blend-overlay z-10"></div>
                <img 
                  src="/PhotoPro1.png" 
                  alt={PROFILE.name} 
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Tech Overlay Lines */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-secondary to-transparent opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-50"></div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-slate-900/90 backdrop-blur-md border border-cyber-secondary/50 p-3 md:p-4 rounded-lg shadow-xl transform transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-cyber-secondary animate-pulse"></div>
                  <span className="text-white font-mono text-xs md:text-sm">Open to Work</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;