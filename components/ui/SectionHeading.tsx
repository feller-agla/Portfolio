import React from 'react';
import { useReveal } from '../../hooks/useReveal';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import SplitText from './SplitText';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

/** Oversized title whose letters rise on reveal, over a giant outlined number with scroll parallax. */
const SectionHeading: React.FC<SectionHeadingProps> = ({ index, title, subtitle }) => {
  const reveal = useReveal<HTMLDivElement>();
  const progress = useScrollProgress<HTMLDivElement>(1, 0);

  return (
    <div ref={progress} className="relative mb-12 md:mb-20">
      <span
        aria-hidden="true"
        className="heading-number pointer-events-none absolute -top-8 right-0 select-none font-display text-[7rem] font-bold leading-none text-outline md:-top-16 md:text-[16rem]"
      >
        {index}
      </span>
      <div ref={reveal} className="split-host relative">
        <h2 className="max-w-5xl font-display text-[clamp(2.6rem,11vw,7.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-cream">
          <SplitText text={title} />
        </h2>
        {subtitle && <p className="split-after mt-5 max-w-xl text-base text-sand md:text-lg">{subtitle}</p>}
      </div>
    </div>
  );
};

export default SectionHeading;
