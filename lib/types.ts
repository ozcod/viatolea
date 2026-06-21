/**
 * Shared TypeScript types for the Viatolea prototype.
 *
 * These mirror the data shape coming out of the mock API routes.
 * Kept intentionally lean — we'll extend as each screen ships.
 */

// ----- Identity -----------------------------------------------------

export type UserId = string;

export interface UserProfile {
  id: UserId;
  name: string;
  /** ISO-8601 date string (YYYY-MM-DD) */
  createdAt: string;
  /** Optional registration metrics */
  age?: number;
  heightCm?: number;
  weightKg?: number;
  /** Free-text dietary goals from onboarding */
  goals?: string;
}

// ----- Meal + Symptom logging --------------------------------------

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface MealLog {
  id: string;
  userId: UserId;
  /** ISO-8601 date string (YYYY-MM-DD) */
  date: string;
  type: MealType;
  /** Free-text description */
  description: string;
  /** Optional macro estimate entered by user */
  calories?: number;
  /** ISO timestamp the meal was logged */
  loggedAt: string;
}

export type SymptomKind =
  | "bloating"
  | "headache"
  | "fatigue"
  | "allergic_reaction"
  | "nausea"
  | "cramping"
  | "brain_fog"
  | "other";

export interface SymptomLog {
  id: string;
  userId: UserId;
  /** ID of the meal that preceded this symptom (optional — symptoms can be standalone) */
  mealId?: string;
  date: string;
  kind: SymptomKind;
  /** 1 (barely noticeable) — 5 (debilitating) */
  intensity: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  loggedAt: string;
}

// ----- Streak -------------------------------------------------------

export interface StreakDay {
  /** ISO-8601 date string */
  date: string;
  /** Whether the user logged at least one meal on this date */
  active: boolean;
  /** IDs of logs that count toward this day's streak */
  logIds: string[];
}

export interface StreakSummary {
  /** Days in a row ending today (or yesterday if today not yet logged) */
  current: number;
  /** All-time longest streak */
  longest: number;
  /** 14-day window: today and the previous 13 days */
  window: StreakDay[];
}

// ----- Insights -----------------------------------------------------

export interface SymptomFrequency {
  kind: SymptomKind;
  count: number;
  averageIntensity: number;
}

export interface MealSymptomCorrelation {
  mealType: MealType;
  symptomKind: SymptomKind;
  /** % of meals of this type that produced the symptom, 0-1 */
  correlation: number;
  /** Sample size behind the correlation */
  sampleSize: number;
}

export interface InsightsSummary {
  windowDays: number;
  totalMeals: number;
  totalSymptoms: number;
  symptomFrequency: SymptomFrequency[];
  correlations: MealSymptomCorrelation[];
}
