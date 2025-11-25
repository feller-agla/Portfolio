import React, { useEffect, useRef } from 'react';

const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const cols = Math.floor(width / 20) + 1;
    const ypos = Array(cols).fill(0);

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);

    const matrix = () => {
      // Add a semi-transparent black layer to create the fade trail effect
      ctx.fillStyle = '#02061715'; // Very subtle fade, slate-950 base
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#10b981'; // Emerald 500
      ctx.font = '15pt monospace';

      ypos.forEach((y, index) => {
        // Random char: 0s and 1s, or Katakana if desired, let's stick to binary/hex for cyber feel
        const text = String.fromCharCode(Math.random() > 0.5 ? 48 : 49); 
        
        // Randomly emphasize some characters
        if (Math.random() > 0.98) {
             ctx.fillStyle = '#8b5cf6'; // Violet accent
        } else {
             ctx.fillStyle = '#10b981'; // Green default
        }

        const x = index * 20;
        ctx.fillText(text, x, y);

        if (y > 100 + Math.random() * 10000) ypos[index] = 0;
        else ypos[index] = y + 20;
      });
    };

    const intervalId = setInterval(matrix, 50);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-20 pointer-events-none"
    />
  );
};

export default MatrixBackground;