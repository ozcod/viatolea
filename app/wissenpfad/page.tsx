"use client";

import TopAppBar from "../components/TopAppBar";
import BottomNavBar from "../components/BottomNavBar";

import { useAppStore } from "../hooks/useAppStore";

const stories = [
  { day: 1, title: "Grundlagen der Verdauung", description: "Wie dein Körper Nahrung verarbeitet und warum manche Dinge schwerer zu verdauen sind.", readTime: "3 min" },
  { day: 2, title: "Laktose: Der Milchzucker", description: "Erfahre mehr über Laktoseintoleranz und versteckte Milchprodukte in deinem Alltag.", readTime: "4 min" },
  { day: 3, title: "Fruktose: Die Tücken des Obstes", description: "Warum selbst gesundes Obst manchmal zu Bauchschmerzen führen kann.", readTime: "5 min" },
  { day: 4, title: "Histamin: Wenn der Körper überreagiert", description: "Alles über histaminreiche Lebensmittel und ihre Auswirkungen.", readTime: "4 min" },
  { day: 5, title: "Ballaststoffe: Fluch oder Segen?", description: "Die richtige Menge und Art von Ballaststoffen für deinen Darm.", readTime: "6 min" },
  { day: 6, title: "Gluten und Zöliakie", description: "Die Wahrheit über Gluten und wann man wirklich darauf verzichten sollte.", readTime: "5 min" },
  { day: 7, title: "Stress und der Darm", description: "Wie sich Stress auf deine Verdauung auswirkt und was du dagegen tun kannst.", readTime: "3 min" },
];

export default function WissenpfadPage() {
  const { state } = useAppStore();
  const streak = Math.max(1, state.streakCount);

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24">
      <TopAppBar />

      <main className="px-margin-mobile pt-md pb-xl">
        <header className="mb-lg">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-2">
            Wissenspfad
          </h1>
          <p className="text-on-surface-variant text-[15px]">
            Jeden Tag schaltet sich eine neue Geschichte frei. Lerne mehr über deinen Körper und deine Ernährung!
          </p>
        </header>

        <div className="flex flex-col gap-md">
          {stories.map((story) => {
            const isUnlocked = story.day <= streak;
            return (
              <div 
                key={story.day}
                className={`bg-white rounded-[24px] p-lg border shadow-sm transition-all relative overflow-hidden ${
                  isUnlocked 
                    ? "border-primary/20 hover:shadow-md cursor-pointer group hover:-translate-y-1" 
                    : "border-outline-variant/10 opacity-75 grayscale-[20%] cursor-not-allowed"
                }`}
              >
                <div className="flex gap-md items-start">
                  <div className={`w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-[24px] shadow-inner ${
                    isUnlocked ? "bg-primary text-white" : "bg-surface-container-low text-outline-variant"
                  }`}>
                    {story.day}
                  </div>
                  
                  <div className="flex-1 pr-10">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`font-bold text-[17px] leading-tight ${isUnlocked ? "text-on-surface" : "text-on-surface-variant"}`}>
                        {story.title}
                      </h3>
                    </div>
                    
                    <p className={`text-[14px] leading-snug mb-4 mt-2 ${isUnlocked ? "text-on-surface-variant" : "text-outline-variant"}`}>
                      {story.description}
                    </p>
                    
                    <div className="flex items-center gap-xs">
                      <span className={`material-symbols-outlined text-[16px] ${isUnlocked ? "text-primary" : "text-outline-variant"}`}>schedule</span>
                      <span className={`text-[12px] font-bold ${isUnlocked ? "text-primary" : "text-outline-variant"}`}>
                        {story.readTime}
                      </span>
                    </div>
                  </div>
                </div>
                
                {isUnlocked ? (
                  <div className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: `'FILL' 1` }}>play_arrow</span>
                  </div>
                ) : (
                  <div className="absolute right-5 bottom-5 flex items-center justify-center text-outline-variant">
                    <span className="material-symbols-outlined text-[28px]">lock</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
