"use client";

import { useState } from "react";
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

export default function SymptomPage() {
  const router = useRouter();
  
  // Mock data for recent meals
  const [meals, setMeals] = useState<Meal[]>([
    { id: "1", time: "Today, 1:30 PM", type: "Lunch", name: "Grilled Salmon Bowl", imageIcon: "🍲", symptoms: [] },
    { id: "2", time: "Today, 8:45 AM", type: "Breakfast", name: "Avocado Toast & Coffee", imageIcon: "🍞", symptoms: [] },
    { id: "3", time: "Yesterday, 7:00 PM", type: "Dinner", name: "Spaghetti Bolognese", imageIcon: "🍝", symptoms: ["Bloating"] },
    { id: "4", time: "Yesterday, 12:30 PM", type: "Lunch", name: "Caesar Salad", imageIcon: "🥗", symptoms: [] },
  ]);

  const [activeMealId, setActiveMealId] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [severity, setSeverity] = useState(3);
  const [showToast, setShowToast] = useState(false);

  // Group meals by day and type
  const groupedMeals = meals.reduce((acc, meal) => {
    const day = meal.time.split(",")[0];
    if (!acc[day]) acc[day] = {};
    if (!acc[day][meal.type]) acc[day][meal.type] = [];
    acc[day][meal.type].push(meal);
    return acc;
  }, {} as Record<string, Record<string, Meal[]>>);

  const availableSymptoms = [
    "Bloating", "Nausea", "Headache", "Fatigue", 
    "Stomach Ache", "Heartburn", "Skin Rash", "Brain Fog"
  ];

  const handleToggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSaveSymptoms = (mealId: string) => {
    const allSymptomsToSave = customSymptom.trim() 
      ? [...selectedSymptoms, customSymptom.trim()] 
      : selectedSymptoms;
      
    setMeals(prev => prev.map(meal => {
      if (meal.id === mealId) {
        return {
          ...meal,
          symptoms: [...new Set(allSymptomsToSave)]
        };
      }
      return meal;
    }));
    setActiveMealId(null);
    setSelectedSymptoms([]);
    setCustomSymptom("");
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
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
        <h1 className="font-bold text-lg text-on-surface flex-1 text-center mr-10">
          Add Symptoms
        </h1>
      </header>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-white text-on-surface font-bold px-6 py-3 rounded-full shadow-lg z-[100] animate-in fade-in slide-in-from-top-4 duration-300 flex items-center gap-2 border border-secondary/10">
          <span className="material-symbols-outlined text-primary">check_circle</span>
          Symptoms saved successfully
        </div>
      )}

      <main style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "0 16px 32px 16px", boxSizing: "border-box" }}>
        
        <div className="mb-6 mt-2">
          <h2 className="text-[20px] font-bold text-on-surface font-literata">How are you feeling?</h2>
          <p className="text-[14px] text-on-surface-variant mt-1">Select a recent meal to attach your symptoms to so we can find patterns.</p>
        </div>

        {/* Timeline List */}
        <div className="flex flex-col gap-6">
          {Object.entries(groupedMeals).map(([day, types]) => (
            <div key={day} className="flex flex-col gap-3">
              <h3 className="text-[13px] font-bold text-on-surface-variant uppercase tracking-wider pl-2">{day}</h3>
              <div className="flex flex-col gap-4">
                {Object.entries(types).map(([mealType, typeMeals]) => (
                  <div key={mealType} className="bg-white rounded-3xl shadow-sm border border-secondary/10 overflow-hidden flex flex-col">
                    <div className="px-4 py-3 bg-surface-container-lowest border-b border-secondary/10 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">
                        {mealType === 'Breakfast' ? 'light_mode' : mealType === 'Lunch' ? 'sunny' : mealType === 'Dinner' ? 'bedtime' : 'cookie'}
                      </span>
                      <h4 className="font-bold text-[14px] text-on-surface">{mealType}</h4>
                    </div>
                    
                    {typeMeals.map((meal, index) => {
                      const isExpanded = activeMealId === meal.id;
                      
                      return (
                        <div key={meal.id} className={`flex flex-col transition-all duration-300 ${index !== typeMeals.length - 1 ? 'border-b border-secondary/10' : ''}`}>
                          
                          {/* Meal Header */}
                          <div 
                            className={`flex items-center gap-4 p-4 ${!isExpanded ? 'cursor-pointer hover:bg-surface-container-lowest' : 'bg-primary/5'} transition-colors`}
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
                            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container text-[24px]">
                              {meal.imageIcon}
                            </div>
                            <div className="flex flex-col flex-1">
                              <span className="text-[12px] font-bold text-primary uppercase tracking-wider">{meal.time}</span>
                              <span className="text-[16px] font-bold text-on-surface">{meal.name}</span>
                            </div>
                            
                            {meal.symptoms.length > 0 && !isExpanded ? (
                              <div className="flex items-center justify-center bg-error-container text-error rounded-full px-3 py-1 text-[12px] font-bold">
                                {meal.symptoms.length} Symptoms
                              </div>
                            ) : (
                              <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                keyboard_arrow_down
                              </span>
                            )}
                          </div>

                          {/* Expanded Symptom Form */}
                          {isExpanded && (
                            <div className="flex flex-col p-5 border-t border-secondary/10 bg-white animate-in slide-in-from-top-2 fade-in duration-200">
                    
                    <h3 className="text-[14px] font-bold text-on-surface mb-3">What are you experiencing?</h3>
                    
                    <input
                      type="text"
                      placeholder="Type a custom symptom..."
                      value={customSymptom}
                      onChange={(e) => setCustomSymptom(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary w-full p-3 rounded-xl mb-4 text-[14px]"
                    />

                    <div className="flex flex-wrap gap-2 mb-6">
                      {availableSymptoms.map(symp => {
                        const isSelected = selectedSymptoms.includes(symp);
                        
                        return (
                          <button
                            key={symp}
                            onClick={() => handleToggleSymptom(symp)}
                            className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-all border ${
                              isSelected 
                                ? 'bg-primary text-white border-primary shadow-sm' 
                                : 'bg-surface-container-low text-on-surface-variant border-transparent hover:bg-surface-container'
                            }`}
                          >
                            {symp}
                          </button>
                        );
                      })}
                    </div>

                    <h3 className="text-[14px] font-bold text-on-surface mb-3 flex justify-between items-center">
                      Severity
                      <span style={{ 
                        color: severity === 1 ? "#38bdf8" : 
                               severity === 2 ? "#4ade80" : 
                               severity === 3 ? "#facc15" : 
                               severity === 4 ? "#fb923c" : "#ef4444",
                        fontSize: "18px",
                        fontWeight: "bold"
                      }}>{severity}/5</span>
                    </h3>
                    <div style={{ width: "100%", paddingBottom: "24px" }}>
                      <input 
                        type="range" 
                        min="1" 
                        max="5" 
                        value={severity}
                        onChange={(e) => setSeverity(parseInt(e.target.value))}
                        className="form-range-slider"
                        style={{ 
                          width: "100%", 
                          boxSizing: "border-box",
                          accentColor: severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444",
                          background: `linear-gradient(to right, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} 0%, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} ${((severity - 1) / 4) * 100}%, #e6eff6 ${((severity - 1) / 4) * 100}%, #e6eff6 100%)`,
                          borderRadius: "8px",
                          height: "8px",
                          appearance: "none",
                          outline: "none"
                        }}
                      />
                      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "4px 4px 0", boxSizing: "border-box" }}>
                        <span className="font-bold text-[12px]" style={{ color: severity === 1 ? "#38bdf8" : "var(--color-outline)" }}>Mild</span>
                        <span className="font-bold text-[12px]" style={{ color: severity === 5 ? "#ef4444" : "var(--color-outline)" }}>Strong</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setActiveMealId(null)}
                        className="flex-1 py-3 rounded-xl font-bold text-on-surface bg-surface-container-high hover:bg-surface-container-highest transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => handleSaveSymptoms(meal.id)}
                        disabled={selectedSymptoms.length === 0 && customSymptom.trim().length === 0}
                        className={`flex-[2] py-3 rounded-xl font-bold text-white transition-colors ${selectedSymptoms.length > 0 || customSymptom.trim().length > 0 ? 'bg-primary shadow-md hover:opacity-90' : 'bg-outline-variant cursor-not-allowed'}`}
                      >
                        Save Symptoms
                      </button>
                    </div>

                  </div>
                )}

                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNavBar />
    </div>
  );
}
