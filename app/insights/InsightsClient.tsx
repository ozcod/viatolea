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

export default function InsightsClient() {
  return (
    <div className="min-h-screen bg-mint-surface pb-32 font-body-md text-on-surface">
      <TopAppBar streak={7} />

      <main className="space-y-lg px-margin-mobile pt-sm">
        <DailyNutritionCard />
        <IntoleranceTrendsChart />
        <RecentInsightCard />

        {/* Aesthetic Highlight */}
        <section className="pb-xl pt-sm">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
            <Image
              alt="Healthy salad"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiglSecayODj1SMavSUsfJ2AZVGN4m9C4L539PKduWA7WKRi6y3AcAIbFNwup6oJaG9TL9fuo269o279C20FaCo5rCqX462DYuwH5elWFQEwupjT0lCJtKGPay9pmvWetvT66zoPxc2KEHjo_ItvQ1nObj9zp1HT6JopBR96lSlJirUkB_18k7ZtQGKcqPPMDd0fG5laguuZEFPr4NN8SSSjQFIyNqWgvsAgbJ0HK_asSDTpg2Sw8vhOlF6VkBCtSyjykKY1j1T9g"
              fill
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-lg">
              <p className="font-headline-sm text-headline-sm italic text-white">
                high fiber food diet
              </p>
            </div>
          </div>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
}
