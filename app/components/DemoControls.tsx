"use client";

import { useState, useEffect } from "react";
import { AppState } from "../hooks/useAppStore";

export default function DemoControls() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsDemoMode(localStorage.getItem('demoMode') === 'true');
    }
    
    const handleModeChanged = (e: Event) => {
      const customEvent = e as CustomEvent;
      setIsDemoMode(customEvent.detail);
      if (!customEvent.detail) {
        setIsOpen(false);
      }
    };
    
    window.addEventListener('demoModeChanged', handleModeChanged);
    return () => window.removeEventListener('demoModeChanged', handleModeChanged);
  }, []);

  const resetStorageAndReload = (newState: AppState) => {
    localStorage.setItem("viatolea_appState", JSON.stringify(newState));
    window.location.reload();
  };

  const handleReset = () => {
    resetStorageAndReload({
      streakCount: 0,
      loggedMeals: [],
      loggedSymptoms: [],
    });
  };

  const generateMacros = () => ({
    kcal: 300 + Math.floor(Math.random() * 400),
    protein: 15 + Math.floor(Math.random() * 30),
    carbs: 30 + Math.floor(Math.random() * 50),
    fat: 10 + Math.floor(Math.random() * 20),
  });

  const appendDaysAndReload = (daysToAdd: number) => {
    const rawState = localStorage.getItem("viatolea_appState");
    let currentState: AppState = { streakCount: 0, loggedMeals: [], loggedSymptoms: [] };
    if (rawState) {
      try {
        currentState = JSON.parse(rawState);
      } catch (_) {}
    }
    
    let currentDay = currentState.streakCount || 0;
    if (currentState.loggedMeals.length > 0) {
      const maxMealDay = Math.max(...currentState.loggedMeals.map(m => m.dayNumber));
      if (maxMealDay > currentDay) currentDay = maxMealDay;
    }

    const mockMeals = [...currentState.loggedMeals];
    const mockSymptoms = [...currentState.loggedSymptoms];
    const possibleSymptoms = ["Blähungen", "Bauchschmerzen", "Müdigkeit", "Übelkeit", "Kopfschmerzen"];

    for (let d = currentDay + 1; d <= currentDay + daysToAdd; d++) {
      const ts = Date.now() + d;
      const m1Id = `d${d}-m1-${ts}`;
      const m2Id = `d${d}-m2-${ts}`;
      const m3Id = `d${d}-m3-${ts}`;
      mockMeals.push({ id: m1Id, dayNumber: d, time: "08:00 AM", type: "Frühstück", name: "Avocado Toast", icon: "bakery_dining", macros: generateMacros() });
      mockMeals.push({ id: m2Id, dayNumber: d, time: "01:00 PM", type: "Mittagessen", name: "Grillhähnchen Bowl", icon: "restaurant", macros: generateMacros() });
      mockMeals.push({ id: m3Id, dayNumber: d, time: "07:00 PM", type: "Abendessen", name: "Spaghetti Bolognese", icon: "dinner_dining", macros: generateMacros() });
      
      if (Math.random() > 0.4 || d <= 3) {
        const randomSymptom = possibleSymptoms[Math.floor(Math.random() * possibleSymptoms.length)];
        const randomSeverity = 1 + Math.floor(Math.random() * 5);
        const mealIds = [m1Id, m2Id, m3Id];
        const randomMealId = mealIds[Math.floor(Math.random() * 3)];
        mockSymptoms.push({ 
          id: `d${d}-s1-${ts}`, 
          mealId: randomMealId, 
          dayNumber: d, 
          symptoms: [d <= 3 ? "Blähungen" : randomSymptom], 
          severity: d <= 3 ? 3 : randomSeverity 
        });
      }
    }

    resetStorageAndReload({
      streakCount: currentDay + daysToAdd,
      loggedMeals: mockMeals,
      loggedSymptoms: mockSymptoms,
    });
  };

  if (!isDemoMode) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none flex justify-center">
      <div className="w-full max-w-[440px] relative h-full">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="absolute bottom-24 right-4 pointer-events-auto w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all opacity-80 hover:opacity-100"
        >
          <span className="material-symbols-outlined">settings</span>
        </button>

        {isOpen && (
          <div className="absolute bottom-36 right-4 pointer-events-auto bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-64 animate-in slide-in-from-bottom-4 flex flex-col gap-3">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-gray-800 text-[14px]">Demo Controls</h3>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-800">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={handleReset}
                className="w-full py-2 bg-red-100 text-red-700 font-bold text-[13px] rounded-xl hover:bg-red-200 transition-colors"
              >
                Reset (0)
              </button>
              <button 
                onClick={() => appendDaysAndReload(1)}
                className="w-full py-2 bg-purple-100 text-purple-700 font-bold text-[13px] rounded-xl hover:bg-purple-200 transition-colors"
              >
                +1 Day
              </button>
              <button 
                onClick={() => appendDaysAndReload(3)}
                className="w-full py-2 bg-blue-100 text-blue-700 font-bold text-[13px] rounded-xl hover:bg-blue-200 transition-colors"
              >
                +3 Days
              </button>
              <button 
                onClick={() => appendDaysAndReload(15)}
                className="w-full py-2 bg-green-100 text-green-700 font-bold text-[13px] rounded-xl hover:bg-green-200 transition-colors"
              >
                +15 Days
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
