"use client";

import Image from "next/image";
import TopAppBar from "../components/TopAppBar";
import BottomNavBar from "../components/BottomNavBar";
import IntoleranceTrendsChart from "../components/IntoleranceTrendsChart";

const DailyNutritionCard = () => (
  <section className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-lg shadow-[0_4px_12px_rgba(75,32,44,0.04)]">
    <header className="mb-md flex items-end justify-between">
      <div>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">
          Daily Nutrition
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Today's snapshot
        </p>
      </div>
      <div className="text-right">
        <div className="font-headline-lg text-headline-lg text-grape-deep">
          1,850 <span className="text-body-sm font-normal">kcal</span>
        </div>
        <div className="font-label-sm text-label-sm text-outline">
          Target: 2,100 kcal
        </div>
      </div>
    </header>
    <div className="space-y-sm">
      {/* Macros */}
      {[
        { name: "Protein", value: 80, target: 100, width: "80%" },
        { name: "Carbs", value: 210, target: 250, width: "84%" },
        { name: "Fat", value: 55, target: 70, width: "78%" },
      ].map((macro) => (
        <div key={macro.name} className="space-y-base">
          <div className="flex justify-between font-label-lg text-label-lg">
            <span>{macro.name}</span>
            <span className="text-on-surface-variant">
              {macro.value}g / {macro.target}g
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-secondary-container/30">
            <div
              className="h-full rounded-full progress-gradient"
              style={{ width: macro.width }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const RecentInsightCard = () => (
  <section>
    <div className="relative overflow-hidden rounded-xl border border-tertiary/20 bg-tertiary-container/10 p-lg">
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-water-accent opacity-20 blur-xl"></div>
      <div className="relative z-10 flex items-start gap-md">
        <div className="rounded-lg bg-tertiary p-2 text-on-tertiary">
          <span className="material-symbols-outlined">auto_awesome</span>
        </div>
        <div className="space-y-xs">
          <h4 className="font-label-lg text-label-lg uppercase tracking-wider text-tertiary">
            Recent Insight
          </h4>
          <p className="font-body-md text-body-md leading-snug text-on-surface">
            Consider monitoring your{" "}
            <span className="font-bold text-strawberry-error">bloating</span>{" "}
            after <span className="font-bold text-primary">high-quinoa</span>{" "}
            meals.
          </p>
        </div>
      </div>
      <div className="mt-md flex gap-sm">
        <button className="squishy-button flex-1 rounded-lg bg-primary px-4 py-2 font-label-lg text-label-lg text-white">
          Log Symptoms
        </button>
        <button className="flex-1 rounded-lg border border-outline px-4 py-2 font-label-lg text-label-lg text-on-surface">
          Dismiss
        </button>
      </div>
    </div>
  </section>
);


const MealSymptomLogCard = () => (
  <section className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-lg shadow-[0_4px_12px_rgba(75,32,44,0.04)] mb-lg">
    <header className="mb-md flex items-end justify-between">
      <div>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">
          Correlations
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Meals and Symptoms Log
        </p>
      </div>
    </header>
    <div className="space-y-sm">
      {[
        { time: "Today, 1:30 PM", meal: "Grilled Salmon Bowl", symptoms: [] },
        { time: "Yesterday, 7:00 PM", meal: "Spaghetti Bolognese", symptoms: ["Bloating", "Nausea"] },
        { time: "Yesterday, 12:30 PM", meal: "Caesar Salad", symptoms: ["Heartburn"] },
      ].map((log, index) => (
        <div key={index} className="flex flex-col gap-2 p-3 bg-mint-surface rounded-lg border border-primary/5">
          <div className="flex justify-between items-center">
            <span className="font-bold text-on-surface text-[14px]">{log.meal}</span>
            <span className="text-on-surface-variant text-[12px]">{log.time}</span>
          </div>
          {log.symptoms.length > 0 ? (
            <div className="flex gap-2 flex-wrap mt-1">
              {log.symptoms.map(s => (
                <span key={s} className="bg-error-container text-error px-2 py-0.5 rounded-md text-[11px] font-bold">
                  {s}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-primary text-[12px] font-bold mt-1">No symptoms reported ✨</span>
          )}
        </div>
      ))}
    </div>
  </section>
);

export default function InsightsClient() {
  return (
    <div className="min-h-screen bg-mint-surface pb-32 font-body-md text-on-surface">
      <TopAppBar />

      <main className="space-y-lg px-margin-mobile pt-sm">
        <MealSymptomLogCard />
        <DailyNutritionCard />
        <IntoleranceTrendsChart />
      </main>

      <BottomNavBar />
    </div>
  );
}
