import { useEffect, useRef } from 'react';

/**
 * Writes --p (0..1) on the element while it crosses the viewport: 0 when its top reaches `start`,
 * 1 when its bottom reaches `end` (both as fractions of the viewport height).
 */
export const useScrollProgress = <T extends HTMLElement>(start = 0.85, end = 0.6) => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const travelled = vh * start - rect.top;
      const distance = rect.height + vh * (start - end);
      el.style.setProperty('--p', Math.min(Math.max(travelled / distance, 0), 1).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [start, end]);

  return ref;
};
