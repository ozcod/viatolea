"use client";

import { useState } from "react";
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
  const router = useRouter();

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

  const detail = dayDetailsData[selectedDay];

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24">
      {/* TopAppBar */}
      <header className="bg-mint-surface dark:bg-background w-full top-0 sticky z-50 flex justify-between items-center px-margin-mobile py-md">
        <div className="flex-1">
          <button
            onClick={() => router.push("/")}
            className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low transition-colors"
            aria-label="Go to Home"
          >
            <span className="material-symbols-outlined text-on-surface text-2xl">
              home
            </span>
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <Image
            alt="Viatolea Logo"
            className="h-8 object-contain"
            src="/logo.png"
            width={140}
            height={32}
          />
        </div>
        <div className="flex-1 flex justify-end">
          <div className="flex items-center gap-xs bg-tertiary-fixed/20 px-sm py-1 rounded-full border border-tertiary/20">
            <span
              className="material-symbols-outlined text-tertiary text-[20px]"
              style={{ fontVariationSettings: `"FILL" 1` }}
            >
              local_fire_department
            </span>
            <span className="font-label-lg text-on-tertiary-fixed-variant">
              {streak}
            </span>
          </div>
        </div>
      </header>

      <main className="px-margin-mobile pt-md">
        {/* Summary Section */}
        <section className="bg-surface-container-lowest rounded-xl p-lg mb-xl shadow-sm border border-outline-variant/10">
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
            ></div>
          </div>
          <div className="flex items-center gap-md bg-primary-fixed/20 p-sm rounded-lg">
            <span className="material-symbols-outlined text-primary">
              celebration
            </span>
            <p className="font-body-sm text-body-sm text-on-primary-fixed-variant">
              You&apos;re on a <b>8 day</b> streak!{" "}
            </p>
          </div>
        </section>

        {/* 14-Day Calendar Grid */}
        <section className="mb-2xl">
          <h3 className="font-headline-sm text-headline-sm mb-lg text-on-surface">
            Activity Log
          </h3>
          <div className="grid grid-cols-4 gap-gutter">
            {journeyDays.map((day) => {
              let classes = "leaf-grid-item bounce-effect ";
              let icon = "";
              let content = (
                <span className="font-label-lg text-label-lg">{day.d}</span>
              );

              if (day.s === "completed") {
                classes +=
                  "bg-primary-container text-on-primary-container shadow-sm";
                icon = (
                  <span
                    className="material-symbols-outlined text-[18px] mt-1"
                    style={{ fontVariationSettings: `'FILL' 1` }}
                  >
                    eco
                  </span>
                );
              } else if (day.s === "active") {
                classes +=
                  "bg-surface-container-lowest border-2 border-primary text-primary pulse-active";
                icon = (
                  <span className="material-symbols-outlined text-[18px] mt-1">
                    radio_button_checked
                  </span>
                );
              } else {
                classes +=
                  "bg-surface-container-low text-outline-variant border border-outline-variant/20 opacity-60";
                icon = (
                  <span className="material-symbols-outlined text-[18px] mt-1">
                    lock
                  </span>
                );
              }

              return (
                <button
                  key={day.d}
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
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {selectedDay > 9
                    ? "Check back later!"
                    : selectedDay === 9
                      ? "Current progress"
                      : "Review your activities"}
                </p>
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
                className="flex items-center justify-between p-md bg-mint-surface rounded-lg border border-primary/5"
              >
                <div className="flex items-center gap-md">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: `'FILL' 1` }}
                  >
                    {item.icon}
                  </span>
                  <span className="font-body-md text-body-md">{item.name}</span>
                </div>
                <span className="font-label-lg text-label-lg text-primary">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-lg py-md bg-primary text-on-primary font-headline-sm text-headline-sm rounded-xl squishy-button transition-all shadow-md flex justify-center items-center gap-sm">
            View Full Log{" "}
            <span className="material-symbols-outlined text-md">
              arrow_forward
            </span>
          </button>
        </section>

        {/* Fun Reward Milestone */}
        <div className="relative overflow-hidden bg-gradient-to-br from-tertiary-fixed to-primary-container/20 rounded-2xl p-lg border border-tertiary/20 flex items-center gap-lg">
          <div className="z-10 flex-1">
            <h4 className="font-headline-sm text-headline-sm text-on-tertiary-fixed mb-xs">
              Growth Milestone
            </h4>
            <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant">
              Complete 14 days to unlock your "Rooted" badge and get
              personalized dietary insights.
            </p>
          </div>
          <Image
            alt="Reward"
            className="w-24 h-24 object-contain z-10"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZpw3pNavUlFT2bq7NwhE5lUVCXfOWoWnT6ZYj4D_NSlpdpDCNJKl6s7uJCCSPF8-zD4PeKP12E8R7n56u-V13PbpROeaHhmquy52w4NqRaUfWsG1xbY7aVTrhuFzAJhFAqosPmB0ZgZn4K3kuFzAJhFAqosPmB0ZgZn4K3duFlIq72-6hMLLJSdpu0T2IwWmWmndrmKtg4bbN_H5cUEycxeeZ5V44ABTQ2pXCY8Os3cicrsUYwsqFzx5cJbzGR97Ea_rSpRr4uiFqL_8J6wwFokdIXZr9vo9MwChA"
            width={96}
            height={96}
          />
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <span className="material-symbols-outlined text-[120px]">eco</span>
          </div>
        </div>

        {/* BottomNavBar */}
        <footer className="fixed bottom-0 left-0 right-0 z-50 w-full bg-surface-container-lowest dark:bg-inverse-surface shadow-lg rounded-t-xl">
          <nav className="max-w-md mx-auto px-margin-mobile py-4 flex justify-around items-center">
            <button className="flex flex-col items-center justify-center bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed-variant rounded-full px-4 py-1 bounce-effect scale-110">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: `"FILL" 1` }}
              >
                auto_awesome
              </span>
              <span className="font-label-sm text-label-sm">Journey</span>
            </button>
            <button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">add_circle</span>
              <span className="font-label-sm text-label-sm">Log</span>
            </button>
            <button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">insights</span>
              <span className="font-label-sm text-label-sm">Insights</span>
            </button>
            <button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">person</span>
              <span className="font-label-sm text-label-sm">Profile</span>
            </button>
          </nav>
        </footer>
      </main>
    </div>
  );
}
