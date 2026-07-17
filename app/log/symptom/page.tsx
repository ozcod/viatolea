"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import BottomNavBar from "@/app/components/BottomNavBar";

type Meal = {
  id: string;
  time: string;
  type: string;
  name: string;
  imageIcon: string;
  symptoms: string[];
};

type HistoryDay = {
  dayNumber: number;
  label: string;
  meals: Meal[];
};

import { useAppStore } from "@/app/hooks/useAppStore";

export default function SymptomHistoryPage() {
  const router = useRouter();
  
  const { state, addSymptom } = useAppStore();
  const streakDays = Math.max(1, state.streakCount + 1); // Active day is streak + 1
  
  const history = useMemo(() => {
    const grouped = new Map<number, Meal[]>();
    state.loggedMeals.forEach(m => {
      // Find symptoms for this meal
      const mealSymptoms = state.loggedSymptoms.find(s => s.mealId === m.id)?.symptoms || [];
      const meal: Meal = {
        id: m.id,
        time: m.time,
        type: m.type,
        name: m.name,
        imageIcon: m.icon,
        symptoms: mealSymptoms
      };
      const dayMeals = grouped.get(m.dayNumber) || [];
      dayMeals.push(meal);
      grouped.set(m.dayNumber, dayMeals);
    });

    const result: HistoryDay[] = [];
    grouped.forEach((meals, dayNum) => {
      result.push({
        dayNumber: dayNum,
        label: dayNum === streakDays ? "Heute (Tag " + dayNum + ")" : dayNum === streakDays - 1 ? "Gestern (Tag " + dayNum + ")" : "Tag " + dayNum,
        meals: meals.sort((a, b) => a.time.localeCompare(b.time))
      });
    });

    // Ensure today is always in the list even if empty, so the UI can show an empty state or just rely on the history
    if (!grouped.has(streakDays)) {
      result.push({
        dayNumber: streakDays,
        label: "Heute (Tag " + streakDays + ")",
        meals: []
      });
    }

    return result.sort((a, b) => b.dayNumber - a.dayNumber);
  }, [state.loggedMeals, state.loggedSymptoms, streakDays]);

  const [expandedDays, setExpandedDays] = useState<number[]>([streakDays]);

  const toggleDay = (dayNum: number) => {
    setExpandedDays(prev => 
      prev.includes(dayNum) ? prev.filter(d => d !== dayNum) : [...prev, dayNum]
    );
  };
  const [activeMealId, setActiveMealId] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [severity, setSeverity] = useState(3);
  const [showToast, setShowToast] = useState(false);

  const availableSymptoms = [
    "Blähungen", "Übelkeit", "Kopfschmerzen", "Müdigkeit", 
    "Bauchschmerzen", "Sodbrennen", "Hautausschlag", "Gehirnnebel"
  ];

  const handleToggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSaveSymptoms = (dayNumber: number, mealId: string) => {
    const allSymptomsToSave = customSymptom.trim() 
      ? [...selectedSymptoms, customSymptom.trim()] 
      : selectedSymptoms;
      
    addSymptom({
      id: `s-${Date.now()}`,
      mealId,
      dayNumber,
      symptoms: [...new Set(allSymptomsToSave)],
      severity
    });
    
    setActiveMealId(null);
    setSelectedSymptoms([]);
    setCustomSymptom("");
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Count total entries and total symptoms across all history
  const totalEntries = history.reduce((acc, day) => acc + day.meals.length, 0);
  const totalSymptoms = history.reduce((acc, day) => acc + day.meals.reduce((mAcc, m) => mAcc + m.symptoms.length, 0), 0);

  const todayHistory = history.filter(day => day.dayNumber === streakDays);
  const pastHistory = history.filter(day => day.dayNumber !== streakDays);

  const renderMeal = (dayNumber: number, meal: Meal, isToday: boolean) => {
    const isExpanded = activeMealId === meal.id;
    return (
      <div key={meal.id} className={`${isToday ? 'bg-gradient-to-br from-white to-[#f8fafc] shadow-md border-primary/20' : 'bg-white shadow-sm border-secondary/20'} rounded-[24px] border overflow-hidden flex flex-col transition-all`}>
        {/* Meal Header */}
        <div 
          className={`flex items-start gap-4 p-4 ${!isExpanded ? 'cursor-pointer hover:bg-surface-container-lowest' : 'bg-primary/5'} transition-colors`}
          onClick={() => {
            if (!isExpanded) {
              setActiveMealId(meal.id);
              setSelectedSymptoms([...meal.symptoms]);
              setCustomSymptom("");
              setSeverity(3);
            } else {
              setActiveMealId(null);
            }
          }}
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-[16px] bg-white border border-secondary/10 shadow-sm text-primary">
            <span className="material-symbols-outlined text-[24px]">{meal.imageIcon}</span>
          </div>
          <div className="flex flex-col flex-1 pt-1">
            <span className="text-[12px] font-bold text-primary uppercase tracking-wider">{meal.time} • {meal.type}</span>
            <span className="text-[15px] font-bold text-on-surface mb-2">{meal.name}</span>
            
            {/* Display attached symptoms explicitly */}
            {meal.symptoms.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {meal.symptoms.map(symp => (
                  <span key={symp} className="bg-error/10 text-error text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {symp}
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-[12px] text-outline-variant font-medium bg-[#f8fafc] px-2.5 py-1 rounded-full w-fit">Keine Symptome</span>
            )}
          </div>
          
          <div className="pt-2">
            <div className="flex items-center justify-center w-8 h-8 transition-transform duration-300 bg-white border border-secondary/10 shadow-sm rounded-full" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                {isExpanded ? 'close' : 'edit'}
              </span>
            </div>
          </div>
        </div>

        {/* Expanded Symptom Form */}
        {isExpanded && (
          <div className="flex flex-col p-5 border-t border-secondary/10 bg-white animate-in slide-in-from-top-2 fade-in duration-200">
            <h3 className="text-[14px] font-bold text-on-surface mb-3 uppercase tracking-wider">Welche Symptome traten auf?</h3>
            <input
              type="text"
              placeholder="Eigenes Symptom eingeben..."
              value={customSymptom}
              onChange={(e) => setCustomSymptom(e.target.value)}
              className="bg-white/60 border border-secondary/20 text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 focus:bg-white w-full p-4 rounded-[16px] text-[15px] shadow-sm placeholder:text-outline-variant mb-4"
            />
            <div className="flex flex-wrap gap-2 mb-6">
              {availableSymptoms.map(symp => {
                const isSelected = selectedSymptoms.includes(symp);
                return (
                  <button
                    key={symp}
                    onClick={() => handleToggleSymptom(symp)}
                    className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all border ${
                      isSelected 
                        ? 'bg-primary text-white border-primary shadow-sm scale-[1.02]' 
                        : 'bg-white/60 text-on-surface-variant border-secondary/20 hover:bg-white hover:border-primary/30'
                    }`}
                  >
                    {symp}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-4 w-full mb-6">
              <div className="flex justify-between items-center w-full">
                <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
                  Schweregrad
                </p>
                <span className="text-primary font-extrabold text-[22px]">{severity}</span>
              </div>
              <div className="w-full pt-2">
                <input
                  className="form-range-slider"
                  max="5"
                  min="1"
                  type="range"
                  value={severity}
                  onChange={(e) => setSeverity(Number(e.target.value))}
                  style={{ 
                    width: "100%", 
                    accentColor: severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444",
                    background: `linear-gradient(to right, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} 0%, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} ${((severity - 1) / 4) * 100}%, rgba(0,0,0,0.05) ${((severity - 1) / 4) * 100}%, rgba(0,0,0,0.05) 100%)`,
                    borderRadius: "8px",
                    height: "8px",
                    appearance: "none",
                    outline: "none"
                  }}
                />
              </div>
              <div className="flex justify-between w-full px-1">
                <span className="font-bold text-[12px] uppercase tracking-wider" style={{ color: severity === 1 ? "#38bdf8" : "var(--color-outline-variant)" }}>Leicht</span>
                <span className="font-bold text-[12px] uppercase tracking-wider" style={{ color: severity === 5 ? "#ef4444" : "var(--color-outline-variant)" }}>Stark</span>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-2">
              <button 
                onClick={() => setActiveMealId(null)}
                className="w-16 h-16 rounded-full flex items-center justify-center text-[#1D262B] bg-[#F1F8F2] border border-[#8AC590]/20 hover:bg-[#8AC590]/20 transition-all shadow-sm hover:scale-105 active:scale-95"
                aria-label="Abbrechen"
              >
                <span className="material-symbols-outlined text-[32px]">close</span>
              </button>
              <button 
                onClick={() => handleSaveSymptoms(dayNumber, meal.id)}
                className="w-16 h-16 rounded-full flex items-center justify-center text-white bg-[#8AC590] shadow-md transition-all hover:scale-105 active:scale-95"
                aria-label="Speichern"
              >
                <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: `'FILL' 1, 'wght' 700` }}>check</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", paddingBottom: "120px", backgroundColor: "var(--color-mint-surface)", boxSizing: "border-box" }}>
      
      {/* Top Header */}
      <header className="w-full top-0 sticky z-50 flex justify-between items-center px-4 py-4 bg-mint-surface">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface text-2xl">arrow_back</span>
        </button>
        <h1 className="font-bold text-lg text-on-surface flex-1 text-center mr-10 font-serif">
          Dein Verlauf
        </h1>
      </header>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-white text-on-surface font-bold px-6 py-3 rounded-full shadow-lg z-[100] animate-in fade-in slide-in-from-top-4 duration-300 flex items-center gap-2 border border-secondary/10">
          <span className="material-symbols-outlined text-primary">check_circle</span>
          Gespeichert!
        </div>
      )}

      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "0 16px 32px 16px", boxSizing: "border-box", gap: "24px" }}>
        
        {/* Card 1: Top Summary Card - Symptom-Verlauf */}
        <section className="bg-white rounded-[28px] p-6 shadow-sm border border-secondary/10 flex flex-col relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-tertiary/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-12 h-12 bg-white/60 rounded-full flex items-center justify-center shadow-sm border border-primary/10">
                <span className="material-symbols-outlined text-primary text-[24px]">history</span>
              </div>
              <div className="flex flex-col text-left">
                <h2 className="text-[18px] font-bold text-primary font-serif m-0 leading-tight">Symptom-Verlauf</h2>
                <p className="text-on-surface-variant font-medium text-[12px] m-0">Deine dokumentierten Daten.</p>
              </div>
            </div>
            
            <div className="flex gap-4 relative z-10 text-right pr-2">
               <div className="flex flex-col items-center">
                 <span className="text-[18px] font-extrabold text-primary leading-none mb-1">{streakDays}</span>
                 <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Tage</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="text-[18px] font-extrabold text-error leading-none mb-1">{totalSymptoms}</span>
                 <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Symp.</span>
               </div>
            </div>
          </div>
        </section>

        {/* Card 2: Heute (Today) Section */}
        {todayHistory.length > 0 && (
          <section className="bg-white rounded-[28px] p-6 shadow-sm border border-secondary/10 flex flex-col relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '100ms' }}>
            <h3 className="font-serif font-bold text-primary text-[20px] mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">today</span>
              Heute Symptome
            </h3>
            {todayHistory.map((day) => (
              <div key={day.dayNumber} className="flex flex-col gap-4 relative z-10">
                {day.meals.map((meal) => renderMeal(day.dayNumber, meal, true))}
              </div>
            ))}
          </section>
        )}

        {/* Card 3: Frühere Tage (Past Days) Section */}
        {pastHistory.length > 0 && (
          <section className="bg-white rounded-[28px] p-6 shadow-sm border border-secondary/10 flex flex-col relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '200ms' }}>
            <h3 className="font-serif font-bold text-primary text-[20px] mb-5 flex items-center gap-2">
              <span className="material-symbols-outlined">history_toggle_off</span>
              Frühere Tage
            </h3>
            <div className="flex flex-col gap-6 relative z-10">
              {/* Vertical Timeline Line */}
              <div className="absolute left-6 top-4 bottom-0 w-1 bg-secondary/10 rounded-full z-0"></div>

              {pastHistory.map((day) => (
                <div key={day.dayNumber} className="relative z-10 flex flex-col gap-3">
                  <div 
                    className="flex items-center justify-between cursor-pointer group bg-white/60 hover:bg-white rounded-full p-2 pr-4 transition-colors border border-secondary/10 shadow-sm" 
                    onClick={() => toggleDay(day.dayNumber)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-white border-[3px] ${expandedDays.includes(day.dayNumber) ? 'border-primary text-primary shadow-md scale-[1.02]' : 'border-secondary/20 text-on-surface-variant'} rounded-full flex items-center justify-center transition-all z-10`}>
                        <span className="font-extrabold text-[18px]">{day.dayNumber}</span>
                      </div>
                      <h3 className={`text-[16px] font-bold ${expandedDays.includes(day.dayNumber) ? 'text-primary' : 'text-on-surface-variant'}`}>{day.label}</h3>
                    </div>
                    <div className="bg-white rounded-full w-8 h-8 shadow-sm border border-secondary/10 flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]" style={{ transform: expandedDays.includes(day.dayNumber) ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                        keyboard_arrow_down
                      </span>
                    </div>
                  </div>
                  
                  {expandedDays.includes(day.dayNumber) && (
                    <div className="pl-16 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    {day.meals.map((meal) => renderMeal(day.dayNumber, meal, false))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <BottomNavBar />
    </div>
  );
}
