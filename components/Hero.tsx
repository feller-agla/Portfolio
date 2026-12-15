import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, SOCIALS } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { useTypewriter } from '../hooks/useTypewriter';
import HeroCanvas from './three/HeroCanvas';
import Magnetic from './ui/Magnetic';
import SplitText from './ui/SplitText';

const SOCIAL_ICONS: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

/**
 * Letters close to the cursor lift and heat up (--near, 0..1 per letter), and the two lines
 * of the name slide apart while the hero scrolls away (--s, 0..1).
 */
const useNameEffects = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = Array.from(section.querySelectorAll<HTMLElement>('h1 .split-char'));
    let frame = 0;
    let x = -9999;
    let y = -9999;

    const update = () => {
      frame = 0;
      section.style.setProperty('--s', Math.min(window.scrollY / window.innerHeight, 1).toFixed(4));
      const boxes = letters.map((letter) => letter.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const distance = Math.hypot(x - (box.left + box.width / 2), y - (box.top + box.height / 2));
        const near = Math.max(1 - distance / (box.height * 1.15), 0);
        letters[i].style.setProperty('--near', near.toFixed(3));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = () => {
      x = y = -9999;
      schedule();
    };
    update();
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return ref;
};

/** Full-screen opener: giant interactive name over a WebGL scene of floating symbols. */
const Hero: React.FC = () => {
  const { t } = useLanguage();
  const role = useTypewriter(t.hero.roles);
  const ref = useNameEffects();
  const [firstName, ...rest] = PROFILE.name.split(' ');
  const lastName = rest.join(' ');

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4"
    >
      <div aria-hidden="true" className="curtain" />

      <HeroCanvas className="pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="hero-late text-base text-cream sm:text-lg">{t.hero.greeting}</p>

        <h1 className="mt-2 font-display text-[23vw] font-bold uppercase leading-[0.84] tracking-[-0.02em] text-cream sm:text-[min(16vw,34svh)]">
          <SplitText text={firstName} className="hero-line hero-line-first in" />
          <span className="sr-only"> </span>
          <SplitText text={lastName} className="hero-line hero-line-last in" />
        </h1>

        <p
          className="hero-late mt-7 min-h-[1.4em] font-display text-xl font-medium text-cream sm:text-3xl"
          aria-label={t.hero.roles.join(', ')}
        >
          <span aria-hidden="true">{role}</span>
          <span aria-hidden="true" className="ml-1 inline-block h-[0.95em] w-[0.12em] translate-y-[0.12em] bg-accent animate-blink" />
        </p>

        <div className="hero-late mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Magnetic>
            <a
              href="#projects"
              className="btn-fill group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-ink"
            >
              <span>{t.hero.viewProjects}</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border-b border-cream/30 pb-1 text-sm font-medium text-cream transition-colors hover:border-accent hover:text-accent"
            >
              {t.hero.contactMe}
              <ArrowUpRight size={15} />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Bottom bar; right padding keeps clear of the floating chat button */}
      <div className="hero-late absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-6 pb-6 pr-24 sm:px-10 sm:pb-8 sm:pr-28">
        <div className="flex gap-2">
          {SOCIALS.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon] ?? ArrowUpRight;
            return (
              <Magnetic key={social.platform} strength={0.35}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.platform}
                  className="block rounded-full border border-cream/20 bg-ink/40 p-3 text-cream transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <Icon size={17} />
                </a>
              </Magnetic>
            );
          })}
        </div>
        <p className="ml-4 flex items-center gap-2.5 text-sm text-cream">
          <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
          {t.hero.available}
        </p>
      </div>
    </section>
  );
};

export default Hero;
