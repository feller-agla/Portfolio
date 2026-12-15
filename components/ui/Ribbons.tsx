import React, { useEffect, useRef } from 'react';
import { STACK } from '../../constants';

const Strip: React.FC<{ className: string }> = ({ className }) => (
  <ul className={`flex w-max will-change-transform ${className}`}>
    {[0, 1].map((copy) =>
      STACK.map((tech) => (
        <li key={`${copy}-${tech}`} className="flex items-center whitespace-nowrap">
          {tech}
          <span className="mx-6 text-[0.5em] sm:mx-9">✦</span>
        </li>
      )),
    )}
  </ul>
);

/** Two crossing ribbons of technologies. Their speed and slant follow how fast the page scrolls. */
const Ribbons: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const strips = Array.from(host.querySelectorAll('ul'));
    const offsets = [0, 0];
    let frame = 0;
    let lastTime = 0;
    let lastScroll = window.scrollY;
    let speed = 0;

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - (lastTime || now)) / 1000, 0.05);
      lastTime = now;
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      speed += (delta - speed) * 0.12;
      strips.forEach((strip, i) => {
        const half = strip.scrollWidth / 2;
        offsets[i] = (offsets[i] + 60 * dt + Math.abs(speed) * 0.9) % half;
        const x = i === 0 ? -offsets[i] : offsets[i] - half;
        const skew = Math.max(Math.min(speed * 0.35, 14), -14);
        strip.style.transform = `translate3d(${x}px,0,0) skewX(${i === 0 ? -skew : skew}deg)`;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        lastTime = 0;
        lastScroll = window.scrollY;
        frame = requestAnimationFrame(loop);
      }
    });
    observer.observe(host);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="relative h-56 overflow-hidden font-display font-bold uppercase sm:h-80">
      <div className="absolute -inset-x-8 top-1/2 -translate-y-1/2 rotate-[4deg] border-y border-cream/15 bg-ink py-3 text-3xl text-cream/40 sm:py-5 sm:text-6xl">
        <Strip className="" />
      </div>
      <div className="absolute -inset-x-8 top-1/2 -translate-y-1/2 -rotate-[3deg] bg-accent py-3 text-3xl text-ink sm:py-5 sm:text-6xl">
        <Strip className="" />
      </div>
    </div>
  );
};

export default Ribbons;
