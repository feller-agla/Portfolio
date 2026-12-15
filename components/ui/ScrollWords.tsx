import React from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
const ScrollWords: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useScrollProgress<HTMLParagraphElement>(0.85, 0.7);
  const words = text.split(' ');
  return (
    <p ref={ref} className={`scroll-words ${className}`} style={{ '--count': words.length } as React.CSSProperties}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span style={{ '--i': i } as React.CSSProperties}>{word}</span>{' '}
        </React.Fragment>
      ))}
    </p>
  );
};

export default ScrollWords;
