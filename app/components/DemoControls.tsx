"use client";

import { useState } from "react";
import { AppState } from "../hooks/useAppStore";

export default function DemoControls() {
  const [isOpen, setIsOpen] = useState(false);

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

  const handleFastForwardDay4 = () => {
    const mockMeals = [];
    const mockSymptoms = [];
    for (let d = 1; d <= 3; d++) {
      mockMeals.push({ id: `d${d}-m1`, dayNumber: d, time: "08:00 AM", type: "Frühstück", name: "Avocado Toast", icon: "bakery_dining", macros: generateMacros() });
      mockMeals.push({ id: `d${d}-m2`, dayNumber: d, time: "01:00 PM", type: "Mittagessen", name: "Grillhähnchen Bowl", icon: "restaurant", macros: generateMacros() });
      mockMeals.push({ id: `d${d}-m3`, dayNumber: d, time: "07:00 PM", type: "Abendessen", name: "Spaghetti Bolognese", icon: "dinner_dining", macros: generateMacros() });
      
      if (d % 3 === 0) {
        mockSymptoms.push({ id: `d${d}-s1`, mealId: `d${d}-m3`, dayNumber: d, symptoms: ["Blähungen"], severity: 3 });
      }
    }
    resetStorageAndReload({
      streakCount: 3,
      loggedMeals: mockMeals,
      loggedSymptoms: mockSymptoms,
    });
  };

  const handleFastForwardDay15 = () => {
    const mockMeals = [];
    const mockSymptoms = [];
    const possibleSymptoms = ["Blähungen", "Bauchschmerzen", "Müdigkeit", "Übelkeit", "Kopfschmerzen"];
    
    for (let d = 1; d <= 14; d++) {
      mockMeals.push({ id: `d${d}-m1`, dayNumber: d, time: "08:00 AM", type: "Frühstück", name: "Avocado Toast", icon: "bakery_dining", macros: generateMacros() });
      mockMeals.push({ id: `d${d}-m2`, dayNumber: d, time: "01:00 PM", type: "Mittagessen", name: "Grillhähnchen Bowl", icon: "restaurant", macros: generateMacros() });
      mockMeals.push({ id: `d${d}-m3`, dayNumber: d, time: "07:00 PM", type: "Abendessen", name: "Spaghetti Bolognese", icon: "dinner_dining", macros: generateMacros() });
      
      if (d < 4) {
        if (d % 3 === 0) {
          mockSymptoms.push({ id: `d${d}-s1`, mealId: `d${d}-m3`, dayNumber: d, symptoms: ["Blähungen"], severity: 3 });
        }
      } else {
        // Random symptoms for days 4 to 14
        if (Math.random() > 0.5) {
          const randomSymptom = possibleSymptoms[Math.floor(Math.random() * possibleSymptoms.length)];
          const randomSeverity = 1 + Math.floor(Math.random() * 5); // 1 to 5
          // Attach it randomly to one of the 3 meals of the day
          const mealIndex = 1 + Math.floor(Math.random() * 3); 
          mockSymptoms.push({ 
            id: `d${d}-s1`, 
            mealId: `d${d}-m${mealIndex}`, 
            dayNumber: d, 
            symptoms: [randomSymptom], 
            severity: randomSeverity 
          });
        }
      }
    }
    resetStorageAndReload({
      streakCount: 14,
      loggedMeals: mockMeals,
      loggedSymptoms: mockSymptoms,
    });
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute bottom-24 right-4 z-[9999] w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all opacity-80 hover:opacity-100"
      >
        <span className="material-symbols-outlined">settings</span>
      </button>

      {isOpen && (
        <div className="absolute bottom-36 right-4 z-[9999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-64 animate-in slide-in-from-bottom-4 flex flex-col gap-3">
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-bold text-gray-800 text-[14px]">Demo Controls</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-800">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
          <button 
            onClick={handleReset}
            className="w-full py-2 bg-red-100 text-red-700 font-bold text-[13px] rounded-xl hover:bg-red-200 transition-colors"
          >
            0
          </button>
          <button 
            onClick={handleFastForwardDay4}
            className="w-full py-2 bg-blue-100 text-blue-700 font-bold text-[13px] rounded-xl hover:bg-blue-200 transition-colors"
          >
            4
          </button>
          <button 
            onClick={handleFastForwardDay15}
            className="w-full py-2 bg-green-100 text-green-700 font-bold text-[13px] rounded-xl hover:bg-green-200 transition-colors"
          >
            15
          </button>
        </div>
      )}
    </>
  );
}
