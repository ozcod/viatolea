import { useState, useEffect } from "react";

export type LoggedMeal = {
  id: string;
  dayNumber: number;
  time: string;
  type: string; // e.g. "Frühstück"
  name: string; // e.g. "Avocado Toast"
  icon: string; // e.g. "bakery_dining"
  macros?: {
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
  };
};

export type LoggedSymptom = {
  id: string;
  mealId: string; // Associated meal
  dayNumber: number;
  symptoms: string[];
  severity: number;
};

export type AppState = {
  streakCount: number;
  loggedMeals: LoggedMeal[];
  loggedSymptoms: LoggedSymptom[];
};

const defaultState: AppState = {
  streakCount: 0,
  loggedMeals: [],
  loggedSymptoms: [],
};

export function useAppStore() {
  const [state, setState] = useState<AppState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("viatolea_appState");
      if (stored) {
        setState(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load appState", e);
    }
    setIsLoaded(true);
  }, []);

  const updateState = (updates: Partial<AppState>) => {
    setState((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem("viatolea_appState", JSON.stringify(next));
      return next;
    });
  };

  const addMeal = (meal: LoggedMeal) => {
    setState((prev) => {
      const nextMeals = [...prev.loggedMeals, meal];
      
      const activeDay = prev.streakCount + 1;
      const mealsToday = nextMeals.filter((m) => m.dayNumber === activeDay);
      const uniqueMealTimes = new Set(mealsToday.map(m => m.time));
      
      let nextStreakCount = prev.streakCount;
      // Increment streak if 3 distinct meals (e.g. Breakfast, Lunch, Dinner) are logged today
      if (uniqueMealTimes.size >= 3) {
        nextStreakCount += 1;
      }

      const next = { ...prev, loggedMeals: nextMeals, streakCount: nextStreakCount };
      localStorage.setItem("viatolea_appState", JSON.stringify(next));
      return next;
    });
  };

  const addSymptom = (symptom: LoggedSymptom) => {
    setState((prev) => {
      // If symptom for meal exists, replace it
      const filtered = prev.loggedSymptoms.filter((s) => s.mealId !== symptom.mealId);
      const nextSymptoms = [...filtered, symptom];
      const next = { ...prev, loggedSymptoms: nextSymptoms };
      localStorage.setItem("viatolea_appState", JSON.stringify(next));
      return next;
    });
  };

  const setStreak = (streak: number) => {
    updateState({ streakCount: streak });
  };

  return {
    state,
    isLoaded,
    updateState,
    addMeal,
    addSymptom,
    setStreak,
  };
}
