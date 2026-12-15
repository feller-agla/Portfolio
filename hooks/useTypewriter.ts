import { useEffect, useState } from 'react';

/** Types each word, holds, deletes, then moves to the next. `words` must be a stable reference. */
export const useTypewriter = (words: readonly string[], typeMs = 65, holdMs = 1700): string => {
  const [text, setText] = useState(words[0] ?? '');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || words.length < 2) {
      setText(words[0] ?? '');
      return;
    }

    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex % words.length];
      if (deleting) {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex += 1;
        }
        timer = setTimeout(tick, typeMs / 2);
      } else {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = setTimeout(tick, holdMs);
        } else {
          timer = setTimeout(tick, typeMs);
        }
      }
    };

    setText(words[0]);
    timer = setTimeout(tick, holdMs);
    return () => clearTimeout(timer);
  }, [words, typeMs, holdMs]);

  return text;
};
