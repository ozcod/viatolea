"use client";
import { useEffect } from "react";
import HeavyConfetti from "./HeavyConfetti";
import { useRouter } from "next/navigation";

interface DiscoveryPhaseWidgetProps {
  streak: number;
  onDayClick?: (day: number) => void;
  titleOverride?: React.ReactNode;
}

export default function DiscoveryPhaseWidget({ streak, onDayClick, titleOverride }: DiscoveryPhaseWidgetProps) {
  const activeDayNumber = streak + 1;
  const router = useRouter();

  const journeyDays = Array.from({ length: 14 }, (_, i) => {
    const d = i + 1;
    if (d <= streak) return { d, s: "completed" };
    if (d === streak + 1) return { d, s: "active" };
    return { d, s: "upcoming" };
  });

  const scrollActivity = (direction: 'left' | 'right') => {
    const container = document.getElementById("activity-scroll");
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    setTimeout(() => {
      const targetDay = Math.min(14, activeDayNumber);
      const activeBtn = document.getElementById(`day-btn-${targetDay}`);
      const container = document.getElementById("activity-scroll");
      if (activeBtn && container) {
        const scrollLeft = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }, 400);
  }, [activeDayNumber]);

  return (
        <section className={`${activeDayNumber > 14 ? 'bg-gradient-to-br from-[#fffdf0] to-[#fef3c7]' : 'bg-white'} rounded-[28px] shadow-sm border border-secondary/20 relative overflow-hidden p-5 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100`}>
          
          {/* Discovery Phase Info */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <div>
                {titleOverride ? titleOverride : (
                  <>
                    <h2 className="font-bold text-[20px] text-primary leading-tight">
                      Erkennungsphase
                    </h2>
                    <p className="text-on-surface-variant text-[13px] font-medium mt-0.5">
                      {activeDayNumber > 14 ? "Abgeschlossen! 🎉" : `Tag ${activeDayNumber} von 14`}
                    </p>
                  </>
                )}
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-[18px] text-tertiary">
                  {Math.min(100, Math.round((activeDayNumber / 14) * 100))}%
                </span>
              </div>
            </div>
            
            <div className="h-2 w-full bg-secondary-container/30 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-gradient-to-r from-primary to-water-accent rounded-full"
                style={{ width: `${Math.min(100, (activeDayNumber / 14) * 100)}%` }}
              />
            </div>
          </div>

          {/* Activity Log Grid */}
          <div className="relative flex items-center w-full">
            <button onClick={() => scrollActivity('left')} className="absolute -left-2 z-10 w-8 h-8 rounded-full bg-white border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:border-primary/30 hover:text-primary shadow-md">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            
            <div 
              id="activity-scroll"
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory py-2 w-full px-7"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >

            {journeyDays.map((day) => {
              let classes = "flex-shrink-0 snap-center flex flex-col items-center justify-center w-[calc(100%/5-0.6rem)] min-w-[56px] h-[68px] rounded-[16px] transition-all duration-300 border ";
              let icon: React.ReactNode = null;
              const content = <span className="font-bold text-[15px]">{day.d}</span>;

              if (day.d === 14 && activeDayNumber > 14) {
                classes += "bg-gradient-to-r from-orange-400 to-amber-500 text-white border-orange-400 shadow-md scale-[1.05] cursor-pointer";
                icon = <span className="material-symbols-outlined text-[18px] mt-0.5" style={{ fontVariationSettings: `'FILL' 1` }}>workspace_premium</span>;
              } else if (day.s === "completed") {
                classes += "bg-primary text-white border-primary shadow-sm hover:scale-[1.02] cursor-pointer";
                icon = <span className="material-symbols-outlined text-[18px] mt-0.5 opacity-90" style={{ fontVariationSettings: `'FILL' 1` }}>eco</span>;
              } else if (day.s === "active") {
                classes += "bg-white border-[2px] border-primary text-primary shadow-sm scale-[1.02] cursor-pointer";
                icon = <span className="material-symbols-outlined text-[18px] mt-0.5">radio_button_checked</span>;
              } else {
                classes += "bg-[#f8fafc] text-outline-variant border-secondary/20 opacity-70 cursor-pointer hover:border-primary/30";
                icon = <span className="material-symbols-outlined text-[18px] mt-0.5">lock</span>;
              }

              return (
                <button
                  key={day.d}
                  id={`day-btn-${day.d}`}
                  onClick={() => {
                    if (onDayClick) {
                      onDayClick(day.d);
                    } else {
                      router.push('/journal');
                    }
                  }}
                  className={classes}
                >
                  {content}
                  {icon}
                </button>
              );
            })}
            </div>
            
            <button onClick={() => scrollActivity('right')} className="absolute -right-2 z-10 w-8 h-8 rounded-full bg-white border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:border-primary/30 hover:text-primary shadow-md">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
          
          {/* Confetti overlay */}
          {activeDayNumber > 14 && <HeavyConfetti />}
          
          {/* Bottom Streak Banner */}
          {activeDayNumber > 14 ? (
            <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 to-amber-500 px-4 py-3 rounded-[16px] shadow-sm w-full transition-transform hover:scale-[1.02] mt-1 relative z-20">
              <span className="material-symbols-outlined text-white text-[20px]">workspace_premium</span>
              <p className="text-[15px] text-white font-bold tracking-wide">14 Tage Meilenstein erreicht!</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-[16px] w-full justify-center mt-1 relative z-20">
              <span className="material-symbols-outlined text-primary text-[18px]">celebration</span>
              <p className="text-[14px] text-primary font-medium"><b>{streak} Tage</b> Meilenstein!</p>
            </div>
          )}
        </section>
  );
}
