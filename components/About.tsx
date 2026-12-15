import React, { useEffect, useState } from 'react';
import { Download, MapPin } from 'lucide-react';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import BentoCard from './ui/BentoCard';
import Magnetic from './ui/Magnetic';
import Ribbons from './ui/Ribbons';
import ScrollWords from './ui/ScrollWords';
import SectionHeading from './ui/SectionHeading';

/** Current time in Cotonou (UTC+1), refreshed every 20 seconds. */
const useCotonouTime = (locale: string): string => {
  const format = () =>
    new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date());
  const [time, setTime] = useState(format);

  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 20_000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return time;
};

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const profile = PROFILE[language];
  const time = useCotonouTime(language);

  // Each line types itself once the card is revealed; `wait` is the delay in ms.
  const terminal = [
    { text: 'whoami', command: true, wait: 300 },
    { text: 'feller_agla', command: false, wait: 800 },
    { text: 'cat focus.txt', command: true, wait: 1300 },
    { text: t.hero.focus, command: false, wait: 2000 },
    { text: './status', command: true, wait: 3000 },
    { text: t.hero.available, command: false, wait: 3500 },
  ];

  return (
    <>
      <Ribbons />

      <section id="about" className="px-4 py-20 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading index="01" title={t.about.title} subtitle={profile.title} />

          <ScrollWords
            text={profile.bio}
            className="mb-16 max-w-5xl font-display text-2xl font-medium leading-snug text-cream sm:text-4xl md:mb-24 lg:text-5xl lg:leading-[1.15]"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            {/* Portrait: the cut-out moves against the panel with the cursor */}
            <BentoCard className="portrait-card min-h-[30rem] md:row-span-2 lg:col-span-5">
              <span aria-hidden="true" className="absolute inset-x-0 top-5 text-center font-display text-[7rem] font-bold uppercase leading-none tracking-tight text-ink/20">
                Feller
              </span>
              <img
                src="/feller-cutout.webp"
                alt={PROFILE.name}
                width={720}
                height={1092}
                loading="lazy"
                className="portrait absolute bottom-0 left-1/2 h-[90%] w-auto max-w-none"
              />
              <p className="absolute bottom-5 left-5 rounded-full bg-ink px-4 py-2 text-sm text-cream">{t.hero.school}</p>
            </BentoCard>

            {/* Terminal */}
            <BentoCard delay={120} className="font-mono text-sm lg:col-span-7">
              <div className="flex items-center gap-1.5 border-b border-cream/10 px-5 py-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                <span className="ml-2 text-xs text-sand">feller@portfolio: ~</span>
              </div>
              <div className="space-y-1.5 p-5 leading-relaxed sm:p-7 sm:text-base">
                {terminal.map((line) => (
                  <p key={line.wait} className="flex">
                    {line.command && <span className="mr-[1ch] text-accent">$</span>}
                    <span
                      className={`type-line ${line.command ? 'text-cream' : 'text-sand'}`}
                      style={{ '--n': line.text.length, '--wait': `${line.wait}ms` } as React.CSSProperties}
                    >
                      {line.text}
                    </span>
                  </p>
                ))}
              </div>
            </BentoCard>

            {/* Location + local time */}
            <BentoCard delay={200} className="flex flex-col justify-between gap-8 p-6 lg:col-span-4">
              <div className="flex items-center gap-2 text-sm text-cream">
                <MapPin size={16} className="text-accent" />
                {PROFILE.location}
              </div>
              <div>
                <p className="font-display text-5xl font-bold tabular-nums text-cream">{time}</p>
                <p className="mt-1 text-sm text-sand">{t.hero.localTime}, UTC+1</p>
              </div>
            </BentoCard>

            {/* CV */}
            <BentoCard delay={280} className="flex items-center justify-center p-6 md:col-span-2 lg:col-span-3">
              <Magnetic strength={0.4}>
                <a
                  href="/CV_Feller_Agla.pdf"
                  download="Feller_AGLA_CV.pdf"
                  className="btn-fill flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full bg-accent p-4 text-center text-sm font-semibold text-ink"
                >
                  <Download size={22} />
                  <span>{t.hero.downloadCV}</span>
                </a>
              </Magnetic>
            </BentoCard>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
