"use client";

/**
 * Viatolea global app store (Zustand).
 *
 * Single source of truth for frontend state. Persists to localStorage so
 * the prototype behaves like a real app between page reloads.
 *
 * Slices:
 *   - user       : the persistent local user (auth is disabled by design)
 *   - logs       : meal + symptom entries (hydrated from mock API later)
 *   - ui         : ephemeral UI state (current meal type being logged, etc.)
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  MealLog,
  SymptomLog,
  UserProfile,
} from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Store shape                                                         */
/* ------------------------------------------------------------------ */
interface UserSlice {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  clearUser: () => void;
}

interface LogsSlice {
  meals: MealLog[];
  symptoms: SymptomLog[];
  setMeals: (meals: MealLog[]) => void;
  setSymptoms: (symptoms: SymptomLog[]) => void;
  addMeal: (meal: MealLog) => void;
  addSymptom: (symptom: SymptomLog) => void;
}

interface UiSlice {
  /** Currently active meal-type sheet on the log screen (if any) */
  activeMealSheet: import("@/lib/types").MealType | null;
  setActiveMealSheet: (type: import("@/lib/types").MealType | null) => void;
}

type AppState = UserSlice & LogsSlice & UiSlice;

/* ------------------------------------------------------------------ */
/* Store                                                               */
/* ------------------------------------------------------------------ */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // --- user --------------------------------------------------
      user: null,
      setUser: (user) => set({ user }),
      updateUser: (patch) =>
        set((state) =>
          state.user ? { user: { ...state.user, ...patch } } : state
        ),
      clearUser: () => set({ user: null }),

      // --- logs --------------------------------------------------
      meals: [],
      symptoms: [],
      setMeals: (meals) => set({ meals }),
      setSymptoms: (symptoms) => set({ symptoms }),
      addMeal: (meal) => set((state) => ({ meals: [...state.meals, meal] })),
      addSymptom: (symptom) =>
        set((state) => ({ symptoms: [...state.symptoms, symptom] })),

      // --- ui ----------------------------------------------------
      activeMealSheet: null,
      setActiveMealSheet: (type) => set({ activeMealSheet: type }),
    }),
    {
      name: "viatolea-store",
      storage: createJSONStorage(() => localStorage),
      // Only persist the user profile by default — logs are owned by the
      // mock API once we wire that up.
      partialize: (state) => ({
        user: state.user,
      }),
      version: 1,
    }
  )
);

/* ------------------------------------------------------------------ */
/* Selectors                                                           */
/* ------------------------------------------------------------------ */
export const selectIsRegistered = (s: AppState) => s.user !== null;