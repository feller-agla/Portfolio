import React, { useRef } from 'react';

/** Pulls its child slightly towards the cursor, then lets it spring back. */
const Magnetic: React.FC<{ children: React.ReactNode; strength?: number }> = ({ children, strength = 0.3 }) => {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.translate = `${x}px ${y}px`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.translate = '0px 0px';
  };

  return (
    <span ref={ref} onPointerMove={handleMove} onPointerLeave={reset} className="magnetic inline-block">
      {children}
    </span>
  );
};

export default Magnetic;
