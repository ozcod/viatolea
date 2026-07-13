import React, { useEffect, useState } from "react";

export type FeedbackType = "Fiber" | "Protein" | "Vitamins" | "Hydration" | "General" | "Streak";

interface InstantFeedbackProps {
  type: FeedbackType;
  onClose: () => void;
}

const feedbackMessages = {
  Fiber: {
    title: "Ballaststoff-Power!",
    message: "Deine Mahlzeit enthält wertvolle Ballaststoffe. Das freut den Darm!",
    icon: "psychiatry",
    color: "text-[#5ca853]",
    bg: "bg-[#5ca853]/20"
  },
  Protein: {
    title: "Starker Baustein!",
    message: "Eine tolle Portion Eiweiß. Gut gemacht!",
    icon: "fitness_center",
    color: "text-[#0284c7]",
    bg: "bg-[#0284c7]/20"
  },
  Vitamins: {
    title: "Vitamin-Boost!",
    message: "Du hast gerade wichtige Vitamine getrackt. Dein Immunsystem dankt dir.",
    icon: "health_and_safety",
    color: "text-[#f59e0b]",
    bg: "bg-[#f59e0b]/20"
  },
  Hydration: {
    title: "Gut hydriert!",
    message: "Flüssigkeit ist essenziell für die Verdauung. Weiter so!",
    icon: "water_drop",
    color: "text-[#0ea5e9]",
    bg: "bg-[#0ea5e9]/20"
  },
  General: {
    title: "Daten-Detektiv!",
    message: "Jede dokumentierte Mahlzeit bringt uns deinem Ziel einen Schritt näher.",
    icon: "search_insights",
    color: "text-primary",
    bg: "bg-primary/20"
  },
  Streak: {
    title: "Dranbleiben!",
    message: "Du baust gerade eine tolle Routine auf. Tag für Tag!",
    icon: "local_fire_department",
    color: "text-[#f97316]",
    bg: "bg-[#f97316]/20"
  }
};

const ConfettiExplosion = () => {
  const [pieces, setPieces] = useState<{ x: number; y: number; r: number; color: string; size: number; delay: number }[]>([]);

  useEffect(() => {
    const colors = ['#facc15', '#4ade80', '#60a5fa', '#f87171', '#c084fc', '#fb923c'];
    const newPieces = Array.from({ length: 50 }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 50 + Math.random() * 150;
      return {
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
        r: Math.random() * 360,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.2
      };
    });
    setPieces(newPieces);
  }, []);

  return (
    <>
      <style>{`
        @keyframes confetti-pop {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1) rotate(var(--rot)); opacity: 0; }
        }
        .confetti-particle {
          animation: confetti-pop 1s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
      <div className="absolute inset-0 pointer-events-none z-0">
        {pieces.map((p, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-sm confetti-particle"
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
};

export default function InstantFeedback({ type, onClose }: InstantFeedbackProps) {
  const content = feedbackMessages[type] || feedbackMessages.General;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-gradient-to-br from-white to-[#eef7f0] border border-primary/20 w-full max-w-[360px] rounded-[32px] p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-500">
        
        {/* Abstract blur effects */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-tertiary/10 rounded-full blur-3xl pointer-events-none"></div>

        <ConfettiExplosion />

        {/* Celebration Graphic */}
        <div className="relative w-24 h-24 mb-6 flex items-center justify-center z-10">
          <div className={`absolute inset-0 ${content.bg} rounded-full animate-ping opacity-50 duration-1000`}></div>
          <div className={`absolute inset-2 ${content.bg} rounded-full animate-pulse`}></div>
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center border border-secondary/10 relative z-10">
            <span className={`material-symbols-outlined text-[36px] ${content.color}`} style={{ fontVariationSettings: `'FILL' 1` }}>
              {content.icon}
            </span>
          </div>
        </div>
        
        <h2 className="text-primary font-bold text-[24px] mb-2 leading-tight z-10 font-serif tracking-tight">
          {content.title}
        </h2>
        
        <p className="text-on-surface-variant text-[15px] mb-8 leading-relaxed font-medium z-10 px-2">
          {content.message}
        </p>
        
        <button
          onClick={onClose}
          className="w-full relative z-10 py-4 bg-primary text-white font-bold text-[18px] rounded-[20px] shadow-lg transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[24px]">check_circle</span>
          Weiter
        </button>
      </div>
    </div>
  );
}
