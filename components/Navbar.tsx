import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'] as const;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('hero');
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlight the link of the section currently crossing the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'about', name: t.nav.about },
    { id: 'skills', name: t.nav.skills },
    { id: 'projects', name: t.nav.projects },
    { id: 'experience', name: t.nav.experience },
    { id: 'contact', name: t.nav.contact },
  ];

  const toggleLanguage = () => setLanguage(language === 'en' ? 'fr' : 'en');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || isOpen ? 'border-b border-cream/10 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <span aria-hidden="true" className="scroll-bar" />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10">
        <a href="#hero" className="font-mono text-lg font-bold tracking-tight text-cream">
          Feller<span className="text-accent">.</span>
          <span className="animate-blink text-accent">_</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={`group relative font-mono text-xs uppercase tracking-widest transition-colors ${
                active === link.id ? 'text-cream' : 'text-sand hover:text-cream'
              }`}
            >
              <span className="mr-1.5 text-accent">{String(i + 1).padStart(2, '0')}</span>
              {link.name}
              <span
                className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                  active === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Passer en français' : 'Switch to English'}
            className="flex items-center gap-1.5 rounded-full border border-cream/10 px-3 py-1.5 font-mono text-xs text-cream/80 transition-colors hover:border-cream/30 hover:text-cream"
          >
            <Globe size={14} />
            {language.toUpperCase()}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className="p-2 text-cream/80 hover:text-cream md:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: big type, one link per line */}
      {isOpen && (
        <div className="animate-pop border-t border-cream/10 px-6 py-6 md:hidden">
          {navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsOpen(false)}
              className={`flex items-baseline gap-3 py-2 font-display text-3xl font-bold uppercase ${
                active === link.id ? 'text-accent' : 'text-cream'
              }`}
            >
              <span className="font-mono text-xs text-sand-dim">{String(i + 1).padStart(2, '0')}</span>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
