import React from 'react';
import { useReveal } from '../../hooks/useReveal';

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Reveal delay in ms, to stagger cards of the same grid. */
  delay?: number;
  /** Maximum 3D tilt in degrees; 0 keeps the card flat (forms, long text). */
  tilt?: number;
}

/** Card that leans towards the cursor, with a spotlight on its surface and border. */
const BentoCard: React.FC<BentoCardProps> = ({ className = '', delay = 0, tilt = 5, style, children, ...rest }) => {
  const ref = useReveal<HTMLDivElement>();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--tx', (x * 2 - 1).toFixed(3));
    el.style.setProperty('--ty', (y * 2 - 1).toFixed(3));
    // The stagger delay only belongs to the entrance, not to the tilt.
    el.style.setProperty('--delay', '0ms');
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--tx', '0');
    e.currentTarget.style.setProperty('--ty', '0');
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`bento reveal ${className}`}
      style={{ '--delay': `${delay}ms`, '--tilt': `${tilt}deg`, ...style } as React.CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
};

export default BentoCard;
