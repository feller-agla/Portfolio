import React, { useEffect, useRef } from 'react';

/** Mounts the WebGL hero scene. three.js is loaded on demand so the page text never waits for it. */
const HeroCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import('./heroScene')
      .then(({ startHeroScene }) => {
        if (!cancelled && ref.current) stop = startHeroScene(ref.current);
      })
      .catch(() => {
        // No WebGL (or the chunk failed to load): the hero stays readable without the shapes.
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className={className} />;
};

export default HeroCanvas;
