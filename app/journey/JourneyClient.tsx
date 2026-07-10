"use client";

import { useState, useEffect } from "react";
import BottomNavBar from "../components/BottomNavBar";
import TopAppBar from "../components/TopAppBar";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Data for the 14-day journey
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
  { d: 10, s: "upcoming" },
  { d: 11, s: "upcoming" },
  { d: 12, s: "upcoming" },
  { d: 13, s: "upcoming" },
  { d: 14, s: "upcoming" },
];

// Mock data for day details
const dayDetailsData: {
  [key: number]: {
    status: string;
    items: { icon: string; name: string; status: string }[];
  };
} = {
  1: {
    status: "Perfect",
    items: [
      { icon: "restaurant", name: "Breakfast", status: "Done" },
      { icon: "dinner_dining", name: "Lunch", status: "Done" },
      { icon: "restaurant", name: "Dinner", status: "Done" },
      { icon: "fastfood", name: "Snack", status: "Done" },
    ],
  },
  2: {
    status: "Good",
    items: [
      { icon: "restaurant", name: "Breakfast", status: "Done" },
      { icon: "dinner_dining", name: "Lunch", status: "Missed" },
      { icon: "restaurant", name: "Dinner", status: "Done" },
      { icon: "fastfood", name: "Snack", status: "Done" },
    ],
  },
  // Add more details for other completed days as needed...
  8: {
    status: "Great",
    items: [
      { icon: "restaurant", name: "Breakfast", status: "Done" },
      { icon: "dinner_dining", name: "Lunch", status: "Done" },
      { icon: "restaurant", name: "Dinner", status: "Done" },
      { icon: "fastfood", name: "Snack", status: "Missed" },
    ],
  },
  9: {
    status: "In Progress",
    items: [
      { icon: "restaurant", name: "Breakfast", status: "Done" },
      { icon: "dinner_dining", name: "Lunch", status: "Pending" },
      { icon: "restaurant", name: "Dinner", status: "Pending" },
      { icon: "fastfood", name: "Snack", status: "Pending" },
    ],
  },
};

export default function JourneyClient() {
  const [selectedDay, setSelectedDay] = useState(9); // Default to the active day
  const [mealsPerDay, setMealsPerDay] = useState(4);
  const [mealNames, setMealNames] = useState<{[key: number]: string}>({});
  const router = useRouter();

  useEffect(() => {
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
      const activeBtn = document.getElementById("day-btn-9");
      const container = document.getElementById("activity-scroll");
      if (activeBtn && container) {
        const scrollLeft = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }, 400);
  }, []);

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

  // Calculate streak number
  const calculateStreak = () => {
    let currentStreak = 0;
    for (let i = 0; i < journeyDays.length; i++) {
      if (journeyDays[i].s === "completed") {
        currentStreak++;
      } else {
        break; // Streak breaks on the first non-completed day
      }
    }
    return currentStreak;
  };

  const streak = calculateStreak();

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

  let detail = dayDetailsData[selectedDay];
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
    // We clone detail to not mutate the original data
    detail = { ...detail, items: dynamicItems };
  }

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24">
      <TopAppBar />

      <main className="px-margin-mobile pt-md">
        {/* Summary Section */}
        <section className="bg-surface-container-lowest rounded-[20px] p-lg mb-2xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-end mb-md">
            <div>
              <p className="font-label-lg text-label-lg text-on-surface-variant mb-base">
                Discovery Phase
              </p>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">
                Day 9 of 14
              </h2>
            </div>
            <div className="flex items-center gap-xs">
              <span className="font-headline-sm text-headline-sm text-tertiary">
                64%
              </span>
            </div>
          </div>
          <div className="h-4 w-full bg-secondary-container/30 rounded-full overflow-hidden mb-md">
            <div
              className="h-full bg-gradient-to-r from-primary to-water-accent rounded-full"
              style={{ width: "64.2%" }}
            />
          </div>
          <div className="flex items-center gap-md bg-primary-fixed/20 p-sm rounded-lg w-fit">
            <span className="material-symbols-outlined text-primary text-[20px]">celebration</span>
            <p className="font-body-md text-body-md text-on-primary-fixed-variant"><b>8 day</b> streak!</p>
          </div>
        </section>

        {/* 14-Day Calendar Grid */}
        <section className="mb-2xl">
          <div className="flex justify-between items-center mb-md">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Activity Log
            </h3>
            <div className="flex gap-2">
              <button onClick={() => scrollActivity('left')} className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors active:scale-95 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
              <button onClick={() => scrollActivity('right')} className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors active:scale-95 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </div>
          </div>
          <div 
            id="activity-scroll"
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 w-full"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {journeyDays.map((day) => {
              let classes = "flex-shrink-0 snap-center flex flex-col items-center justify-center w-[calc(100%/5-0.75rem)] aspect-[3/4] rounded-[16px] transition-all bounce-effect ";
              let icon: React.ReactNode = null;
              let content = <span className="font-headline-sm text-headline-sm">{day.d}</span>;

              if (day.s === "completed") {
                classes += "bg-primary-container text-on-primary-container shadow-sm";
                icon = <span className="material-symbols-outlined text-[20px] mt-1" style={{ fontVariationSettings: `'FILL' 1` }}>eco</span>;
              } else if (day.s === "active") {
                classes += "bg-surface-container-lowest border-[3px] border-primary text-primary";
                icon = <span className="material-symbols-outlined text-[20px] mt-1">radio_button_checked</span>;
              } else {
                classes += "bg-surface-container-low text-outline-variant border border-outline-variant/20 opacity-60";
                icon = <span className="material-symbols-outlined text-[20px] mt-1">lock</span>;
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
        </section>

        {/* Detail Preview Section */}
        <section
          id="detail-card"
          className={`bg-surface-container-lowest rounded-xl p-lg border border-primary/10 shadow-lg mb-lg transition-all duration-300 ${selectedDay > 9 ? "opacity-70" : ""}`}
        >
          <div className="flex items-center justify-between mb-lg">
            <div className="flex items-center gap-md">
              <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">
                  history_edu
                </span>
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">
                  {selectedDay > 9
                    ? `Day ${selectedDay} Locked`
                    : `Day ${selectedDay} Summary`}
                </h4>
                
                {selectedDay === 9 ? (
                  <div className="flex items-center gap-2 mt-1">
                    <button 
                      onClick={() => handleMealsChange(Math.max(1, mealsPerDay - 1))}
                      className="w-6 h-6 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>remove</span>
                    </button>
                    <span className="font-bold text-[12px]">{mealsPerDay} meals</span>
                    <button 
                      onClick={() => handleMealsChange(Math.min(6, mealsPerDay + 1))}
                      className="w-6 h-6 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>add</span>
                    </button>
                  </div>
                ) : (
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {selectedDay > 9 ? "Check back later!" : "Review your activities"}
                  </p>
                )}
              </div>
            </div>
            {detail && (
              <span className="bg-primary text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider">
                {detail.status}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-md">
            {detail?.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-md bg-mint-surface rounded-lg border border-primary/5 transition-transform"
              >
                <div className="flex items-center gap-md flex-1">
                  <span
                    onClick={() => router.push("/log/meal")}
                    className="material-symbols-outlined text-primary cursor-pointer hover:scale-110 transition-transform"
                    style={{ fontVariationSettings: `'FILL' 1` }}
                  >
                    {item.icon}
                  </span>
                  <input
                    type="text"
                    value={mealNames[index] !== undefined ? mealNames[index] : item.name}
                    onChange={(e) => handleMealNameChange(index, e.target.value)}
                    className="font-body-md text-body-md bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-primary/20 rounded px-1 w-[80%]"
                  />
                </div>
                <span 
                  onClick={() => router.push("/log/meal")}
                  className="font-label-lg text-label-lg text-primary cursor-pointer hover:underline"
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => router.push('/insights')}
            className="w-full mt-lg py-md bg-primary text-on-primary font-headline-sm text-headline-sm rounded-xl squishy-button transition-all shadow-md flex justify-center items-center gap-sm">
            View Full Log{" "}
            <span className="material-symbols-outlined text-md">
              arrow_forward
            </span>
          </button>
        </section>

        <BottomNavBar />
      </main>
    </div>
  );
}
