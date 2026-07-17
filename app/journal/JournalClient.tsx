"use client";

import { useState, useEffect } from "react";
import BottomNavBar from "../components/BottomNavBar";
import TopAppBar from "../components/TopAppBar";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useAppStore } from "../hooks/useAppStore";

import HeavyConfetti from "../components/HeavyConfetti";

export default function JournalClient() {
  const { state, isLoaded } = useAppStore();
  const streak = state.streakCount;
  const activeDayNumber = streak + 1;

  const [selectedDay, setSelectedDay] = useState(activeDayNumber);
  const [mealsPerDay, setMealsPerDay] = useState(4);
  const [mealNames, setMealNames] = useState<{[key: number]: string}>({});
  const [firstName, setFirstName] = useState("");
  const router = useRouter();

  // Dynamically create the journey days
  const journeyDays = Array.from({ length: 14 }, (_, i) => {
    const d = i + 1;
    if (d <= streak) return { d, s: "completed" };
    if (d === streak + 1) return { d, s: "active" };
    return { d, s: "upcoming" };
  });

  useEffect(() => {
    if (isLoaded) {
       setSelectedDay(activeDayNumber);
    }
  }, [isLoaded, activeDayNumber]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const name = localStorage.getItem("demoName") || "";
      const parts = name.trim().split(/\s+/);
      if (parts.length > 0 && parts[0]) {
        setFirstName(parts[0]);
      }
    }

    const savedMeals = localStorage.getItem('mealsPerDay');
    if (savedMeals) {
      setMealsPerDay(parseInt(savedMeals, 10));
    }

    const savedNames = localStorage.getItem('customMealNames');
    if (savedNames) {
      setMealNames(JSON.parse(savedNames));
    }
    
    // Auto-scroll to active day with a sleek delay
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

  const scrollActivity = (direction: 'left' | 'right') => {
    const container = document.getElementById("activity-scroll");
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const handleMealsChange = (newVal: number) => {
    setMealsPerDay(newVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mealsPerDay', newVal.toString());
    }
  };

  const handleMealNameChange = (index: number, newName: string) => {
    const updated = { ...mealNames, [index]: newName };
    setMealNames(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('customMealNames', JSON.stringify(updated));
    }
  };

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    const card = document.getElementById("detail-card");
    if (card) {
      card.style.transform = "scale(0.98)";
      setTimeout(() => {
        card.style.transform = "scale(1)";
      }, 100);
    }
  };

  // Compute detail dynamically
  const getDayDetails = (dayNum: number) => {
    if (dayNum > activeDayNumber) return null;
    const dayMeals = state.loggedMeals.filter(m => m.dayNumber === dayNum);
    return {
      status: dayNum === activeDayNumber ? "In Progress" : "Great",
      items: dayMeals.map(m => ({ icon: m.icon, name: m.name, status: "Done" }))
    };
  };

  let detail = getDayDetails(selectedDay);
  let dynamicItems = detail?.items || [];
  
  if (detail) {
    if (mealsPerDay < dynamicItems.length) {
      dynamicItems = dynamicItems.slice(0, mealsPerDay);
    } else if (mealsPerDay > dynamicItems.length) {
      dynamicItems = [...dynamicItems];
      for (let i = dynamicItems.length; i < mealsPerDay; i++) {
        const defaultName = ["Breakfast", "Lunch", "Dinner", "Snack", "Meal 5", "Meal 6"][i] || `Meal ${i + 1}`;
        dynamicItems.push({ icon: "restaurant", name: defaultName, status: "Pending" });
      }
    }
    detail = { ...detail, items: dynamicItems };
  }

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24 relative overflow-x-hidden">
      <TopAppBar />

      <main className="px-margin-mobile pt-4 pb-10 flex flex-col gap-4">
        {activeDayNumber <= 14 ? (
          <section className="bg-gradient-to-r from-[#eef7f0] to-[#f8fcf9] rounded-[20px] p-4 border border-secondary/20 shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
              <span className="material-symbols-outlined text-[18px]">info</span>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-snug font-medium">
              Erfasse 14 Tage lang Mahlzeiten & Symptome für eine präzise Analyse.
            </p>
          </section>
        ) : (
          <button onClick={() => router.push('/analyse')} className="w-full text-left bg-gradient-to-r from-[#fffdf0] to-[#fef3c7] rounded-[20px] p-4 border border-primary/20 shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500 cursor-pointer transition-transform active:scale-95 hover:shadow-md">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
              <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
            </div>
            <div className="flex-1">
              <p className="text-[13px] text-primary/90 leading-snug font-medium">
                Klasse{firstName ? <>, <span className="font-bold">{firstName}</span></> : ''}! Du hast alle Daten erfasst. Deine persönliche Analyse ist jetzt verfügbar.
              </p>
            </div>
          </button>
        )}

        {/* Combined Discovery Phase & Activity Log Card */}
        <section className={`${activeDayNumber > 14 ? 'bg-gradient-to-br from-[#fffdf0] to-[#fef3c7]' : 'bg-white'} rounded-[28px] shadow-sm border border-secondary/20 relative overflow-hidden p-5 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100`}>
          
          {/* Discovery Phase Info */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <div>
                <h2 className="font-bold text-[20px] text-primary leading-tight">
                  Discovery Phase
                </h2>
                <p className="text-on-surface-variant text-[13px] font-medium mt-0.5">
                  {activeDayNumber > 14 ? "Completed! 🎉" : `Day ${activeDayNumber} of 14`}
                </p>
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
                  onClick={() => handleDayClick(day.d)}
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
              <p className="text-[15px] text-white font-bold tracking-wide">14 days streak completed!</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-[16px] w-full justify-center mt-1 relative z-20">
              <span className="material-symbols-outlined text-primary text-[18px]">celebration</span>
              <p className="text-[14px] text-primary font-medium"><b>{streak} day</b> streak!</p>
            </div>
          )}
        </section>

        {/* Detail Preview Section */}
        <section
          id="detail-card"
          className={`bg-white rounded-[28px] shadow-sm border border-secondary/20 p-5 flex flex-col gap-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 delay-200 ${selectedDay > activeDayNumber ? "opacity-70" : ""}`}
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/10">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  history_edu
                </span>
              </div>
              <div>
                <h4 className="font-bold text-[17px] text-primary">
                  {selectedDay > activeDayNumber
                    ? `Day ${selectedDay} Locked`
                    : `Day ${selectedDay} Summary`}
                </h4>
                
                {selectedDay === activeDayNumber ? (
                  <div className="flex items-center gap-2 mt-1">
                    <button 
                      onClick={() => handleMealsChange(Math.max(1, mealsPerDay - 1))}
                      className="w-6 h-6 rounded-full border border-secondary/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>remove</span>
                    </button>
                    <span className="font-bold text-[12px] text-on-surface">{mealsPerDay} meals</span>
                    <button 
                      onClick={() => handleMealsChange(Math.min(6, mealsPerDay + 1))}
                      className="w-6 h-6 rounded-full border border-secondary/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>add</span>
                    </button>
                  </div>
                ) : (
                  <p className="text-[12px] font-medium text-outline-variant mt-0.5">
                    {selectedDay > activeDayNumber ? "Check back later!" : "Review your activities"}
                  </p>
                )}
              </div>
            </div>
            {detail && (
              <span className="bg-primary/10 text-primary text-[11px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border border-primary/10">
                {detail.status}
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-1 gap-2.5">
            {detail?.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 px-3 bg-[#f8fafc] rounded-[16px] border border-secondary/10 hover:border-primary/20 transition-all hover:shadow-sm"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm border border-secondary/10 cursor-pointer hover:scale-105 transition-transform" onClick={() => router.push("/log/meal")}>
                    <span
                      className="material-symbols-outlined text-primary text-[16px]"
                      style={{ fontVariationSettings: `'FILL' 1` }}
                    >
                      {item.icon}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={mealNames[index] !== undefined ? mealNames[index] : item.name}
                    onChange={(e) => handleMealNameChange(index, e.target.value)}
                    className="font-bold text-[14px] text-on-surface bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-primary/20 rounded px-1 py-0.5 w-[70%] transition-shadow"
                  />
                </div>
                <span 
                  onClick={() => router.push("/log/meal")}
                  className={`font-bold text-[11px] px-2.5 py-1 rounded-full cursor-pointer hover:scale-105 transition-transform ${item.status === 'Done' ? 'bg-[#059669]/10 text-[#059669]' : item.status === 'Missed' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-outline-variant'}`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => router.push('/analyse')}
            className="btn-primary mt-1">
            View Full Log{" "}
            <span className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </button>
        </section>

      </main>
      <BottomNavBar />
    </div>
  );
}
