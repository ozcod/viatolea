"use client";

import { useState, useEffect } from "react";

export default function HeavyConfetti() {
  const [pieces, setPieces] = useState<{ x: number; y: number; r: number; color: string; size: number; delay: number }[]>([]);

  useEffect(() => {
    const colors = ['#facc15', '#4ade80', '#60a5fa', '#f87171', '#c084fc', '#fb923c'];
    const newPieces = Array.from({ length: 150 }).map(() => {
      const angle = Math.random() * Math.PI; // Upper half
      const velocity = 100 + Math.random() * 300;
      return {
        x: Math.cos(angle) * velocity,
        y: -Math.sin(angle) * velocity,
        r: Math.random() * 720,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.4
      };
    });
    setPieces(newPieces);
  }, []);

  return (
    <>
      <style>{`
        @keyframes heavy-confetti-pop {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          40% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1) rotate(var(--rot)); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty) + 200px)) scale(1) rotate(calc(var(--rot) + 180deg)); opacity: 0; }
        }
        .heavy-confetti-particle {
          animation: heavy-confetti-pop 2.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
      <div className="absolute top-1/2 left-1/2 pointer-events-none z-[100]">
        {pieces.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-sm heavy-confetti-particle shadow-sm"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              // @ts-ignore
              '--tx': `${p.x}px`,
              '--ty': `${p.y}px`,
              '--rot': `${p.r}deg`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>
    </>
  );
}
