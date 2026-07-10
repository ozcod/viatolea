"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import TopAppBar from "../../components/TopAppBar";
import BottomNavBar from "../../components/BottomNavBar";

export default function MealLogPage() {
  const calculateStreak = () => {
    const journeyDays = [
      { d: 1, s: "completed" },
      { d: 2, s: "completed" },
      { d: 3, s: "completed" },
      { d: 4, s: "completed" },
      { d: 5, s: "completed" },
      { d: 6, s: "completed" },
      { d: 7, s: "completed" },
      { d: 8, s: "completed" },
      { d: 9, s: "active" },
    ];
    let currentStreak = 0;
    for (let i = 0; i < journeyDays.length; i++) {
      if (journeyDays[i].s === "completed") {
        currentStreak++;
      } else {
        break;
      }
    }
    return currentStreak;
  };
  const streak = calculateStreak();

  const router = useRouter();
  const [mealTime, setMealTime] = useState("");
  const [mealDetails, setMealDetails] = useState("");
  const [quantity, setQuantity] = useState("");
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState(3);
  const [showToast, setShowToast] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    
    // Clear the form
    setMealTime("");
    setMealDetails("");
    setQuantity("");
    setSymptom("");
    setSeverity(3);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", paddingBottom: "120px", backgroundColor: "var(--color-mint-surface)", boxSizing: "border-box" }}>
      <TopAppBar />

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-white text-on-surface font-bold px-6 py-3 rounded-full shadow-lg z-[100] animate-in fade-in slide-in-from-top-4 duration-300 flex items-center gap-2 border border-secondary/10">
          <span className="material-symbols-outlined text-primary">check_circle</span>
          Meal logged successfully
        </div>
      )}

      {/* Main Container */}
      <main style={{ flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "24px 20px 48px", boxSizing: "border-box" }}>

        {/* The White Card */}
        <div className="bg-white border border-secondary/10 shadow-sm" style={{ width: "100%", borderRadius: "12px", padding: "24px", display: "flex", flexDirection: "column", gap: "24px", boxSizing: "border-box" }}>

          {/* Current Streak */}
          <div className="flex items-center gap-2 bg-tertiary-fixed/20 px-3 py-1.5 rounded-full w-fit mb-[-8px]">
            <span className="material-symbols-outlined text-tertiary text-[20px]" style={{ fontVariationSettings: `"FILL" 1` }}>local_fire_department</span>
            <span className="text-tertiary font-bold text-[13px]">{streak} Day Streak!</span>
          </div>

          <h3 className="text-primary font-bold leading-tight" style={{ fontSize: "20px", margin: 0 }}>
            What did you eat today?
          </h3>

          {/* Meal Time Selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", boxSizing: "border-box" }}>
            <p className="text-on-surface-variant font-semibold" style={{ fontSize: "14px", margin: 0 }}>
              Select time of meal
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", width: "100%", boxSizing: "border-box" }}>
              {[
                { id: "breakfast", icon: "light_mode", label: "Breakfast" },
                { id: "lunch", icon: "sunny", label: "Lunch" },
                { id: "dinner", icon: "bedtime", label: "Dinner" },
                { id: "snack", icon: "cookie", label: "Snack" }
              ].map((time) => (
                <button
                  key={time.id}
                  onClick={() => setMealTime(time.id)}
                  className="transition-all outline-none"
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    padding: "12px", borderRadius: "12px", borderWidth: "2px", borderStyle: "solid", boxSizing: "border-box", width: "100%",
                    borderColor: mealTime === time.id ? "var(--color-primary)" : "transparent",
                    backgroundColor: mealTime === time.id ? "rgba(138, 197, 144, 0.2)" : "var(--color-surface-container-low)",
                    color: mealTime === time.id ? "var(--color-primary)" : "var(--color-on-surface-variant)"
                  }}
                >
                  <span className="material-symbols-outlined" style={{ marginBottom: "4px" }}>
                    {time.icon}
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "bold" }}>{time.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Meal Details Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", boxSizing: "border-box" }}>
            <p className="text-on-surface-variant font-semibold" style={{ fontSize: "14px", margin: 0 }}>
              Meal Name
            </p>
            <input
              type="text"
              value={mealDetails}
              onChange={(e) => setMealDetails(e.target.value)}
              className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="What did you eat? (e.g., Avocado toast)"
              style={{ width: "100%", padding: "12px", borderRadius: "12px", fontSize: "16px", boxSizing: "border-box" }}
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {['Avocado Toast', 'Oatmeal', 'Chicken Salad', 'Protein Shake'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={(e) => { e.preventDefault(); setMealDetails(suggestion); }}
                  className={`px-3 py-1.5 text-[13px] font-bold rounded-lg transition-colors ${
                    mealDetails === suggestion 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", boxSizing: "border-box" }}>
            <p className="text-on-surface-variant font-semibold" style={{ fontSize: "14px", margin: 0 }}>
              Quantity
            </p>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="e.g., 50g, 100g, 1 bowl"
              style={{ width: "100%", padding: "12px", borderRadius: "12px", fontSize: "16px", boxSizing: "border-box" }}
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {['50g', '100g', '150g', '200g', '1 portion', '1 bowl'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={(e) => { e.preventDefault(); setQuantity(suggestion); }}
                  className={`px-3 py-1.5 text-[13px] font-bold rounded-lg transition-colors ${
                    quantity === suggestion 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Symptoms Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", boxSizing: "border-box" }}>
            <p className="text-on-surface-variant font-semibold" style={{ fontSize: "14px", margin: 0 }}>
              Symptoms
            </p>
            <input
              type="text"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              className="bg-surface-container-low border border-outline-variant text-on-surface-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Type a symptom..."
              style={{ width: "100%", padding: "12px", borderRadius: "12px", fontSize: "16px", boxSizing: "border-box" }}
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
                  className={`px-3 py-1.5 text-[13px] font-bold rounded-lg transition-colors ${
                    symptom.includes(suggestion)
                      ? 'bg-primary text-white shadow-sm' 
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Severity Range Slider */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", boxSizing: "border-box" }}>
              <p className="text-on-surface-variant font-semibold" style={{ fontSize: "14px", margin: 0 }}>
                How intense is this?
              </p>
              <span className="text-primary font-bold" style={{ fontSize: "20px" }}>{severity}</span>
            </div>
            <div style={{ width: "100%", paddingTop: "8px", boxSizing: "border-box" }}>
              <input
                className="form-range-slider"
                max="5"
                min="1"
                type="range"
                value={severity}
                onChange={(e) => setSeverity(Number(e.target.value))}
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
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "0 4px", boxSizing: "border-box" }}>
              <span className="font-bold text-[12px]" style={{ color: severity === 1 ? "#38bdf8" : "var(--color-outline)" }}>Mild</span>
              <span className="font-bold text-[12px]" style={{ color: severity === 5 ? "#ef4444" : "var(--color-outline)" }}>Strong</span>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={!mealTime || !mealDetails || !quantity}
            className={`squishy-button shadow-md transition-all border-none ${
              mealTime && mealDetails && quantity
                ? 'bg-primary text-white border-b-4 border-b-[#4a6548]'
                : 'bg-surface-container-high text-outline cursor-not-allowed opacity-60'
            }`}
            style={{ width: "100%", padding: "16px", borderRadius: "12px", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "20px", fontWeight: "bold", marginTop: "8px", boxSizing: "border-box" }}
          >
            Save Entry
          </button>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
