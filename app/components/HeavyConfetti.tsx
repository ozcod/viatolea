"use client";

import { useState, useEffect } from "react";

export default function HeavyConfetti() {
  const [pieces, setPieces] = useState<{ x: number; y: number; r: number; rx: number; ry: number; w: number; h: number; color: string; delay: number; isCircle: boolean }[]>([]);

  useEffect(() => {
    const colors = ['#facc15', '#4ade80', '#60a5fa', '#f87171', '#c084fc', '#fb923c'];
    const newPieces = Array.from({ length: 150 }).map(() => {
      const angle = Math.random() * Math.PI; // Upper half
      const velocity = 100 + Math.random() * 300;
      const sizeBase = Math.random() * 6 + 6;
      return {
        x: Math.cos(angle) * velocity,
        y: -Math.sin(angle) * velocity,
        r: Math.random() * 720,
        rx: Math.random() * 360,
        ry: Math.random() * 360,
        w: sizeBase,
        h: sizeBase * (Math.random() > 0.5 ? 1.5 : 1), // mostly rectangles
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.4,
        isCircle: Math.random() > 0.85
      };
    });
    setPieces(newPieces);
  }, []);

  return (
    <>
      <style>{`
        @keyframes heavy-confetti-pop {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          40% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rot)); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty) + 200px)) scale(1) rotateX(calc(var(--rx) + 540deg)) rotateY(calc(var(--ry) + 540deg)) rotateZ(calc(var(--rot) + 180deg)); opacity: 0; }
        }
        .heavy-confetti-particle {
          animation: heavy-confetti-pop 2.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
      <div className="absolute top-1/2 left-1/2 pointer-events-none z-[100]">
        {pieces.map((p, i) => (
          <div
            key={i}
            className={`absolute heavy-confetti-particle shadow-sm ${p.isCircle ? 'rounded-full' : 'rounded-[1px]'}`}
            style={{
              width: `${p.w}px`,
              height: `${p.h}px`,
              backgroundColor: p.color,
              // @ts-expect-error css vars
              '--tx': `${p.x}px`,
              '--ty': `${p.y}px`,
              '--rot': `${p.r}deg`,
              '--rx': `${p.rx}deg`,
              '--ry': `${p.ry}deg`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>
    </>
  );
}
