"use client";

import { useState } from "react";

import TopAppBar from "../components/TopAppBar";
import BottomNavBar from "../components/BottomNavBar";
import IntoleranceTrendsChart from "../components/IntoleranceTrendsChart";

import { useAppStore, LoggedMeal, LoggedSymptom } from "../hooks/useAppStore";

const DailyNutritionCard = ({ streakDays, loggedMeals }: { streakDays: number, loggedMeals: LoggedMeal[] }) => {
  const activeDayNumber = streakDays + 1;
  const todayMeals = loggedMeals.filter(m => m.dayNumber === activeDayNumber);
  
  // Sum macros from logged meals for the active day
  const currentKcal = todayMeals.reduce((acc, meal) => acc + (meal.macros?.kcal || 0), 0);
  const protein = todayMeals.reduce((acc, meal) => acc + (meal.macros?.protein || 0), 0);
  const carbs = todayMeals.reduce((acc, meal) => acc + (meal.macros?.carbs || 0), 0);
  const fat = todayMeals.reduce((acc, meal) => acc + (meal.macros?.fat || 0), 0);

  return (
    <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
      <div className="bg-white rounded-[28px] shadow-sm border border-secondary/20 relative overflow-hidden p-5 flex flex-col gap-5">
        <header className="flex items-end justify-between">
          <div>
            <h2 className="font-bold text-[20px] text-primary leading-tight">
              Tägliche Ernährung
            </h2>
            <p className="text-on-surface-variant text-[12px] font-medium mt-0.5">
              Tag {activeDayNumber} Überblick
            </p>
          </div>
          <div className="text-right">
            <div className="font-bold text-[20px] text-primary leading-tight">
              {currentKcal} <span className="text-[12px] font-normal text-outline-variant">kcal</span>
            </div>
            <div className="text-[11px] font-medium text-outline-variant mt-0.5">
              Ziel: 2.100 kcal
            </div>
          </div>
        </header>
        <div className="flex flex-col gap-4 bg-[#f8fafc] rounded-[20px] p-4 border border-secondary/10 shadow-sm mt-1">
          {[
            { name: "Protein", value: protein, target: 100, width: `${Math.min(100, (protein/100)*100)}%`, color: "from-[#5ca853] to-[#8ac590]" },
            { name: "Carbs", value: carbs, target: 250, width: `${Math.min(100, (carbs/250)*100)}%`, color: "from-[#8ac590] to-[#c9e8c3]" },
            { name: "Fat", value: fat, target: 70, width: `${Math.min(100, (fat/70)*100)}%`, color: "from-[#eef7f0] to-[#a6f09e]" },
          ].map((macro) => (
            <div key={macro.name} className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-[13px] font-bold">
                <span className="text-on-surface">{macro.name}</span>
                <span className="text-outline-variant">
                  <strong className="text-on-surface-variant">{macro.value}g</strong> / {macro.target}g
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-secondary-container/30 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${macro.color}`}
                  style={{ width: macro.width }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DetectionReportCard = ({ streakDays }: { streakDays: number }) => {
  const [hasIntolerance] = useState(true);
  
  if (streakDays < 14) { // Changed to 14 to show on Day 14 presentation
    return (
      <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-gradient-to-br from-white to-[#eef7f0] border border-primary/20 rounded-[28px] p-6 shadow-sm relative overflow-hidden flex flex-col justify-center items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-primary border border-primary/10">
            <span className="material-symbols-outlined text-[28px]">analytics</span>
          </div>
          <div>
            <h2 className="font-bold text-[20px] text-primary leading-tight tracking-tight mb-1.5">
              Erkennungsphase läuft
            </h2>
            <p className="text-[13px] text-on-surface-variant font-medium leading-relaxed px-2">
              Erfasse weiterhin deine Mahlzeiten! Ernährungsberater werden deine Tagebücher um Tag 11 oder 12 überprüfen. Du erhältst deine Analyse bis Tag 15.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-white to-[#eef7f0] border border-primary/20 rounded-[28px] p-6 shadow-sm relative overflow-hidden flex flex-col gap-5">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex flex-col relative z-10 items-center text-center">
          <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-3 border border-primary/10">
            <span className="material-symbols-outlined text-[32px]">assignment_turned_in</span>
          </div>
          <h2 className="font-bold text-[22px] text-primary leading-tight font-serif tracking-tight">
            Ernährungsberater-Bericht
          </h2>
          <p className="text-[13px] text-outline-variant font-medium mt-1">
            Erkennungsphase abgeschlossen
          </p>
        </div>

        {/* Result Area */}
        <div className="relative z-10 w-full mt-2">
          {hasIntolerance ? (
            <div className="flex flex-col items-center text-center gap-2">
              <span className="bg-error-container text-error text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Korrelation entdeckt
              </span>
              <p className="text-[14px] font-medium text-on-surface-variant px-1 leading-relaxed mt-1">
                Wir haben eine Korrelation zwischen deinen Symptomen und <strong className="text-error">Weizen/Gluten</strong> festgestellt.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-2">
              <span className="bg-primary-container text-primary text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Keine Intoleranz entdeckt
              </span>
              <p className="text-[14px] font-medium text-on-surface-variant px-1 leading-relaxed mt-1">
                Wir haben keine klaren Anzeichen einer Lebensmittelunverträglichkeit in deinem Tagebuch gefunden.
              </p>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="relative z-10 w-full bg-white/60 rounded-[16px] p-3 text-center border border-white/40 shadow-sm mt-1">
           <p className="text-[12px] text-outline-variant leading-relaxed">
             <strong>Hinweis:</strong> Symptome wie Juckreiz, Hautausschläge, Erkältungen oder Gelenkschmerzen gelten nicht als Lebensmittelunverträglichkeiten.
           </p>
        </div>

        {/* Action */}
        <button className="relative z-10 w-full mt-1 py-3.5 bg-primary text-white font-bold text-[16px] rounded-[16px] transition-all hover:scale-[1.02] active:scale-95 shadow-md flex justify-center items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">calendar_month</span>
          Anruf vereinbaren
        </button>
      </div>
    </section>
  );
};

const MealSymptomLogCard = ({ streakDays, loggedMeals, loggedSymptoms }: { streakDays: number, loggedMeals: LoggedMeal[], loggedSymptoms: LoggedSymptom[] }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const daysData = Array.from({ length: streakDays }, (_, i) => {
    const day = streakDays - i; // Recent days first
    const dayMeals = loggedMeals.filter(m => m.dayNumber === day);
    
    const meals = dayMeals.map(m => {
      const symps = loggedSymptoms.find(s => s.mealId === m.id)?.symptoms || [];
      return {
        meal: m.name,
        time: m.time,
        symptoms: symps
      };
    });
    
    const symptomCount = meals.reduce((acc, curr) => acc + curr.symptoms.length, 0);
    const correlationScore = symptomCount > 0 ? "High" : "Low";
    
    return { day, meals, correlationScore, symptomCount };
  });

  return (
    <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
      <div className="bg-white rounded-[28px] shadow-sm border border-secondary/20 relative overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-5 flex justify-between items-center relative z-30 bg-gradient-to-br from-white to-[#eef7f0] border-b border-secondary/10">
          <div>
            <h3 className="font-bold text-[20px] text-primary leading-tight mb-0.5">
              Korrelationsprotokoll
            </h3>
            <p className="text-on-surface-variant text-[12px] font-medium">
              {streakDays} erfasste Tage
            </p>
          </div>
          <button className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-outline-variant/20 hover:bg-surface-container transition-colors active:scale-95 text-primary">
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span className="text-[12px] font-bold">Exportieren</span>
          </button>
        </div>

        {/* List of Collapsible Days (Scrollable, showing ~3 items by default) */}
        <div className="p-4 flex flex-col gap-3 max-h-[340px] overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          {daysData.map((data) => {
            const isExpanded = expandedDay === data.day;
            return (
              <div 
                key={data.day} 
                className={`group relative w-full rounded-[20px] border transition-all duration-300 overflow-hidden cursor-pointer flex-shrink-0 ${isExpanded ? 'bg-white shadow-lg border-primary/30' : 'bg-[#f8fafc] border-secondary/10 hover:border-primary/20 hover:shadow-md'}`}
                onClick={() => setExpandedDay(isExpanded ? null : data.day)}
              >
                {/* Collapsed / Abstract View */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[14px] ${data.correlationScore === 'High' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}`}>
                      D{data.day}
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface text-[14px] leading-tight mb-0.5">
                        {data.correlationScore === 'High' ? 'Symptome erfasst' : 'Perfekter Tag'}
                      </h4>
                      <p className="text-outline-variant text-[11px] font-medium mt-0.5">
                        {data.meals.length} Mahlzeiten • {data.symptomCount} Symptome
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Abstract correlation visualization: Vertical bars for meals */}
                    <div className="flex gap-1 items-end h-6">
                      {data.meals.map((m, i) => (
                        <div key={i} className={`w-1.5 rounded-full ${m.symptoms.length > 0 ? 'bg-error h-full opacity-90' : 'bg-primary h-3 opacity-40'}`}></div>
                      ))}
                    </div>
                    <span className="material-symbols-outlined text-outline-variant transition-transform duration-300 text-[20px] ml-1" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                      expand_more
                    </span>
                  </div>
                </div>

                {/* Expanded Details View */}
                <div className={`transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[800px] opacity-100 pb-2' : 'max-h-0 opacity-0'}`}>
                  <div className="px-4 pb-4 pt-1 flex flex-col gap-2 border-t border-secondary/10">
                    {data.meals.map((log, index) => (
                      <div key={index} className="flex flex-col gap-1.5 p-3 rounded-[12px] bg-mint-surface/50 border border-secondary/5 mt-2">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-on-surface text-[13px]">{log.meal}</span>
                          <span className="text-outline-variant text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-secondary/5">{log.time}</span>
                        </div>
                        {log.symptoms.length > 0 ? (
                          <div className="flex gap-1 flex-wrap mt-0.5">
                            {log.symptoms.map(s => (
                              <span key={s} className="bg-error/10 text-error px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                                <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>warning</span>
                                {s}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[#059669] text-[11px] font-bold flex items-center gap-1 mt-0.5 opacity-70">
                            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>check_circle</span>
                            Gut
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default function AnalyseClient() {
  const { state } = useAppStore();
  const streakDays = state.streakCount;

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24 relative overflow-x-hidden">
      <TopAppBar />

      <main className="px-margin-mobile pt-4 pb-10 flex flex-col gap-4">
        <DetectionReportCard streakDays={streakDays} />
        <MealSymptomLogCard streakDays={streakDays} loggedMeals={state.loggedMeals} loggedSymptoms={state.loggedSymptoms} />
        <IntoleranceTrendsChart />
        <DailyNutritionCard streakDays={streakDays} loggedMeals={state.loggedMeals} />
      </main>

      <BottomNavBar />
    </div>
  );
}
