import React from 'react';

/**
 * Splits text into masked letters that rise one after the other (see .split in index.css).
 * Words stay unbreakable. Screen readers get the plain text only.
 */
const SplitText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  let index = 0;
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && ' '}
            <span className="split-word">
              {Array.from(word).map((char, c) => (
                <span key={c} className="split-char" style={{ '--i': index++ } as React.CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
};

export default SplitText;
