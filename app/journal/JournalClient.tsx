"use client";

import { useState, useEffect } from "react";
import BottomNavBar from "../components/BottomNavBar";
import TopAppBar from "../components/TopAppBar";
import { useRouter } from "next/navigation";

import { useAppStore } from "../hooks/useAppStore";
import DiscoveryPhaseWidget from "../components/DiscoveryPhaseWidget";

export default function JournalClient() {
  const { state, isLoaded } = useAppStore();
  const streak = state.streakCount;
  const activeDayNumber = streak + 1;

  const [selectedDay, setSelectedDay] = useState(activeDayNumber);
  const [mealsPerDay, setMealsPerDay] = useState(4);
  const [mealNames, setMealNames] = useState<{[key: number]: string}>({});
  const [firstName, setFirstName] = useState("");
  const router = useRouter();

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
  }, [activeDayNumber]);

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
      status: dayNum === activeDayNumber ? "In Bearbeitung" : "Großartig",
      items: dayMeals.map(m => ({ icon: m.icon, name: m.name, status: "Erledigt" }))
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
        const defaultName = ["Frühstück", "Mittagessen", "Abendessen", "Snack", "Mahlzeit 5", "Mahlzeit 6"][i] || `Mahlzeit ${i + 1}`;
        dynamicItems.push({ icon: "restaurant", name: defaultName, status: "Ausstehend" });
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
        <DiscoveryPhaseWidget streak={streak} onDayClick={handleDayClick} />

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
                    ? `Tag ${selectedDay} gesperrt`
                    : `Tag ${selectedDay} Zusammenfassung`}
                </h4>
                
                {selectedDay === activeDayNumber ? (
                  <div className="flex items-center gap-2 mt-1">
                    <button 
                      onClick={() => handleMealsChange(Math.max(1, mealsPerDay - 1))}
                      className="w-6 h-6 rounded-full border border-secondary/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>remove</span>
                    </button>
                    <span className="font-bold text-[12px] text-on-surface">{mealsPerDay} Mahlzeiten</span>
                    <button 
                      onClick={() => handleMealsChange(Math.min(6, mealsPerDay + 1))}
                      className="w-6 h-6 rounded-full border border-secondary/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>add</span>
                    </button>
                  </div>
                ) : (
                  <p className="text-[12px] font-medium text-outline-variant mt-0.5">
                    {selectedDay > activeDayNumber ? "Komm später wieder!" : "Überprüfe deine Aktivitäten"}
                  </p>
                )}
              </div>
            </div>
            {detail && (
              <span className="bg-primary/10 text-primary text-[11px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border border-primary/10 whitespace-nowrap flex-shrink-0 flex items-center gap-1">
                {detail.status === "In Bearbeitung" && <span className="material-symbols-outlined text-[13px]">hourglass_empty</span>}
                {detail.status === "Abgeschlossen" && <span className="material-symbols-outlined text-[13px]">check_circle</span>}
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
                  className={`font-bold text-[11px] px-2.5 py-1 rounded-full cursor-pointer hover:scale-105 transition-transform ${item.status === 'Erledigt' ? 'bg-[#059669]/10 text-[#059669]' : item.status === 'Verpasst' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-outline-variant'}`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => router.push('/analyse')}
            className="btn-primary mt-1">
            Vollständigen Verlauf ansehen{" "}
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
