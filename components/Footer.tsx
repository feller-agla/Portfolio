import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="px-4 pb-10 pt-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cream/10 pt-8 text-sm text-sand-dim">
        <p>
          © {new Date().getFullYear()} <span className="text-cream/80">{PROFILE.name}</span>. {t.footer.builtWith}
        </p>
        <a href="#hero" className="inline-flex items-center gap-2 text-sand hover:text-accent transition-colors">
          {t.footer.backToTop}
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
