"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import TopAppBar from "../../components/TopAppBar";
import BottomNavBar from "../../components/BottomNavBar";
import InstantFeedback, { FeedbackType } from "../../components/InstantFeedback";

import { useAppStore, LoggedMeal, LoggedSymptom } from "../../hooks/useAppStore";

export default function MealLogPage() {
  const { state, addMeal, addSymptom } = useAppStore();
  const streak = state.streakCount;

  const router = useRouter();
  const [mealTime, setMealTime] = useState("");
  const [mealDetails, setMealDetails] = useState("");
  const [quantity, setQuantity] = useState("");
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState(3);
  const [showCelebration, setShowCelebration] = useState(false);
  const [feedbackType, setFeedbackType] = useState<FeedbackType>("General");

  const [mealsPerDay, setMealsPerDay] = useState(4);
  const [mealNames, setMealNames] = useState<{[key: number]: string}>({});

  useEffect(() => {
    const savedMeals = localStorage.getItem('mealsPerDay');
    if (savedMeals) {
      setMealsPerDay(parseInt(savedMeals, 10));
    }
    const savedNames = localStorage.getItem('customMealNames');
    if (savedNames) {
      setMealNames(JSON.parse(savedNames));
    }
  }, []);

  const defaultIcons = ["light_mode", "sunny", "bedtime", "cookie", "restaurant", "restaurant"];
  const defaultNames = ["Breakfast", "Lunch", "Dinner", "Snack", "Meal 5", "Meal 6"];

  const timeOptions = Array.from({ length: mealsPerDay }).map((_, index) => ({
    id: `meal-${index}`,
    icon: defaultIcons[index] || "restaurant",
    label: mealNames[index] || defaultNames[index] || `Meal ${index + 1}`
  }));

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Save to global state
    const mealTimeObj = timeOptions.find(t => t.id === mealTime);
    const newMealId = `m-${Date.now()}`;
    const activeDay = state.streakCount + 1; // You log for the active day
    
    // Generate random macros for the demo
    const macros = {
      kcal: 300 + Math.floor(Math.random() * 400),
      protein: 15 + Math.floor(Math.random() * 30),
      carbs: 30 + Math.floor(Math.random() * 50),
      fat: 10 + Math.floor(Math.random() * 20),
    };

    addMeal({
      id: newMealId,
      dayNumber: activeDay,
      time: mealTimeObj?.label || mealTime,
      type: "Mahlzeit", // Or default to the label
      name: mealDetails,
      icon: mealTimeObj?.icon || "restaurant",
      macros
    });
    
    if (symptom.trim() !== "") {
      addSymptom({
        id: `s-${Date.now()}`,
        mealId: newMealId,
        dayNumber: activeDay,
        symptoms: symptom.split(',').map(s => s.trim()).filter(Boolean),
        severity: severity
      });
    }

    const lowerMeal = mealDetails.toLowerCase();
    let determinedType: FeedbackType = "General";

    if (/(oat|avocado|chia|bread|toast|bean|lentil)/.test(lowerMeal)) {
      determinedType = "Fiber";
    } else if (/(chicken|salmon|protein|beef|egg|steak|fish)/.test(lowerMeal)) {
      determinedType = "Protein";
    } else if (/(salad|apple|berr|fruit|veg|carrot|spinach)/.test(lowerMeal)) {
      determinedType = "Vitamins";
    } else if (/(water|tea|drink)/.test(lowerMeal)) {
      determinedType = "Hydration";
    } else if (streak <= 3 && streak > 0) {
      determinedType = "Streak";
    }

    setFeedbackType(determinedType);
    setShowCelebration(true);
    
    setMealTime("");
    setMealDetails("");
    setQuantity("");
    setSymptom("");
    setSeverity(3);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", paddingBottom: "120px", backgroundColor: "var(--color-mint-surface)", boxSizing: "border-box" }}>
      <header className="w-full top-0 sticky z-50 flex justify-between items-center px-4 py-4 bg-mint-surface">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface text-2xl">arrow_back</span>
        </button>
        <h1 className="font-bold text-lg text-on-surface flex-1 text-center mr-10 font-serif">
          Log Meal
        </h1>
      </header>

      {showCelebration && (
        <InstantFeedback
          type={feedbackType}
          onClose={() => {
            setShowCelebration(false);
            router.push("/journey");
          }}
        />
      )}

      <main style={{ flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "0 20px 48px", boxSizing: "border-box" }}>

        <div className="bg-gradient-to-br from-white to-[#eef7f0] border border-primary/20 shadow-sm rounded-[28px] p-6 flex flex-col gap-6 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-tertiary/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex items-center gap-2 bg-white/60 border border-secondary/20 px-3 py-1.5 rounded-full w-fit mb-[-8px] shadow-sm">
            <span className="material-symbols-outlined text-tertiary text-[20px]" style={{ fontVariationSettings: `"FILL" 1` }}>local_fire_department</span>
            <span className="text-tertiary font-bold text-[13px]">{streak} Day Streak!</span>
          </div>

          <h3 className="relative z-10 text-primary font-bold leading-tight font-serif text-[24px] m-0">
            What did you eat today?
          </h3>

          <div className="relative z-10 flex flex-col gap-3 w-full">
            <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
              Time
            </p>
            <div className="grid grid-cols-2 gap-3 w-full">
              {timeOptions.map((time) => (
                <button
                  key={time.id}
                  onClick={(e) => { e.preventDefault(); setMealTime(time.id); }}
                  className={`transition-all outline-none flex flex-col items-center justify-center p-3 rounded-[16px] border w-full ${
                    mealTime === time.id
                      ? "border-primary bg-primary text-white shadow-md scale-[1.02]"
                      : "border-secondary/20 bg-white/60 text-on-surface-variant hover:bg-white hover:border-primary/30"
                  }`}
                >
                  <span className="material-symbols-outlined mb-1">
                    {time.icon}
                  </span>
                  <span className="text-[13px] font-bold text-center leading-[1.2]">{time.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 w-full">
            <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
              Meal Name
            </p>
            <input
              type="text"
              value={mealDetails}
              onChange={(e) => setMealDetails(e.target.value)}
              className="bg-white/60 border border-secondary/20 text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 focus:bg-white w-full p-4 rounded-[16px] text-[15px] shadow-sm placeholder:text-outline-variant"
              placeholder="e.g., Avocado toast"
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {['Avocado Toast', 'Oatmeal', 'Chicken Salad', 'Protein Shake'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={(e) => { e.preventDefault(); setMealDetails(suggestion); }}
                  className={`px-3.5 py-1.5 text-[13px] font-bold rounded-full transition-all border ${
                    mealDetails === suggestion 
                      ? 'bg-primary text-white border-primary shadow-sm' 
                      : 'bg-white/60 text-on-surface-variant border-secondary/20 hover:bg-white hover:border-primary/30'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 w-full">
            <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
              Quantity
            </p>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-white/60 border border-secondary/20 text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 focus:bg-white w-full p-4 rounded-[16px] text-[15px] shadow-sm placeholder:text-outline-variant"
              placeholder="e.g., 50g, 100g, 1 bowl"
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {['50g', '100g', '150g', '200g', '1 portion'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={(e) => { e.preventDefault(); setQuantity(suggestion); }}
                  className={`px-3.5 py-1.5 text-[13px] font-bold rounded-full transition-all border ${
                    quantity === suggestion 
                      ? 'bg-primary text-white border-primary shadow-sm' 
                      : 'bg-white/60 text-on-surface-variant border-secondary/20 hover:bg-white hover:border-primary/30'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 w-full">
            <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
              Symptoms
            </p>
            <input
              type="text"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              className="bg-white/60 border border-secondary/20 text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 focus:bg-white w-full p-4 rounded-[16px] text-[15px] shadow-sm placeholder:text-outline-variant"
              placeholder="Type a symptom..."
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {['Bloating', 'Nausea', 'Headache', 'Fatigue'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={(e) => {
                    e.preventDefault();
                    if (symptom.includes(suggestion)) {
                       setSymptom(prev => prev.split(', ').filter(s => s !== suggestion).join(', '));
                    } else {
                       setSymptom(prev => prev ? `${prev}, ${suggestion}` : suggestion);
                    }
                  }}
                  className={`px-3.5 py-1.5 text-[13px] font-bold rounded-full transition-all border ${
                    symptom.includes(suggestion)
                      ? 'bg-primary text-white border-primary shadow-sm' 
                      : 'bg-white/60 text-on-surface-variant border-secondary/20 hover:bg-white hover:border-primary/30'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-4 w-full">
            <div className="flex justify-between items-center w-full">
              <p className="text-on-surface-variant font-bold text-[14px] m-0 uppercase tracking-wider">
                Severity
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
                  background: `linear-gradient(to right, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} 0%, ${severity === 1 ? "#38bdf8" : severity === 2 ? "#4ade80" : severity === 3 ? "#facc15" : severity === 4 ? "#fb923c" : "#ef4444"} ${((severity - 1) / 4) * 100}%, rgba(255,255,255,0.5) ${((severity - 1) / 4) * 100}%, rgba(255,255,255,0.5) 100%)`,
                  borderRadius: "8px",
                  height: "8px",
                  appearance: "none",
                  outline: "none"
                }}
              />
            </div>
            <div className="flex justify-between w-full px-1">
              <span className="font-bold text-[12px] uppercase tracking-wider" style={{ color: severity === 1 ? "#38bdf8" : "var(--color-outline-variant)" }}>Mild</span>
              <span className="font-bold text-[12px] uppercase tracking-wider" style={{ color: severity === 5 ? "#ef4444" : "var(--color-outline-variant)" }}>Strong</span>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={!mealTime || !mealDetails || !quantity}
            className={`w-full py-4 mt-2 rounded-[20px] shadow-lg transition-all hover:scale-[1.02] active:scale-95 flex justify-center items-center gap-2 text-[18px] font-bold relative z-10 ${
              mealTime && mealDetails && quantity
                ? 'bg-primary text-white'
                : 'bg-surface-container-high text-outline cursor-not-allowed opacity-60'
            }`}
          >
            Save Entry
          </button>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
