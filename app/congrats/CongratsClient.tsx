"use client";

import Image from "next/image";
import Link from "next/link"; // Use Link for navigation
interface CongratsClientProps {
  streak: number;
  vitalityPoints: number;
  streakDays: number;
}

const CongratsClient = ({
  streak,
  vitalityPoints,
  streakDays,
}: CongratsClientProps) => {
  return (
    <div className="flex flex-col min-h-screen font-body-md text-on-surface">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-mint-surface flex items-center px-margin-mobile py-md justify-between">
        <div className="flex-1"></div>
        <div className="h-8 flex items-center justify-center">
          <Image
            alt="Viatolea Logo"
            className="h-6 w-auto"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAitK-WzT4wDeTkpe3a08SvzdCYfzBhVQcV_IyBkMwpYRxN-o4-E8kpWAcrAq7NFGYGq3Ly4jHZT6OUksllfw1ZSy9T6LKXpEgOF21WtLjTj16MIxvyVTySq1XqnRgDAIgaoZt7nPoKQoMnjHsUtBwzkqqZLy4jHZT6OUksllfw1ZSy9T6LKXpEgOF21WtLjTj16MIxvyVTySq1XqnRgDAIgaoZt7nPoKQoMnjHsUtBwzkqqZLxVLbi9DVh1_ZyH2D0LDdUNPvjmhfHjAfUMuOu5irfsz9FcXV3R5CzPnhLHxXzHIofwg8OCLJJ7JeSgM6ZnMxIzn9pWEJav4_z0C-SAM7Y2d_DtX9RY"
            width={24} // Approximate width based on height and aspect ratio
            height={24} // Height is 6 * 4 = 24px (assuming ratio of 1:4)
          />
        </div>
        <div className="flex-1 flex justify-end">
          <div className="flex items-center gap-xs bg-tertiary-container/30 px-md py-1 rounded-full border border-tertiary-fixed">
            <span
              className="material-symbols-outlined text-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <span className="font-label-lg text-tertiary">{streak}</span>
          </div>
        </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-margin-mobile pb-32 pt-lg">
        {/* Celebration Illustration Card */}
        <div className="relative w-full max-w-sm aspect-square mb-xl flex items-center justify-center">
          {/* Decorative Background Element */}
          <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl scale-75 animate-pulse"></div>
          <Image
            alt="Success Illustration"
            className="relative z-10 w-full h-full object-contain drop-shadow-xl animate-[bounce_3s_infinite]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8dQIHVi-ueTloExLA315H6d0L6v-Y7hYxnCUxPaGve0pXeKtR_PIi4lO2e9biRh1YqDAkdqnJlQ-x-LVvgNvuAgizs0KPvY_L1D6Vf7U6m9AIsZL9S35IsTFe0uvUGiDgxPclUjbRIIOP_WgnlDSz1q89-G6c_6JscRwtN1OJx5YMZ3OEW5c_VFKZyjEx9SzPUILWvNYabmO67sB33KhGlPBZBi_ujX7yJUBTyRz3DTQ6JavDhRNjLhrJmNehBLfwoWJ-xL7sIdc"
            fill
          />
        </div>
        {/* Copy Section */}
        <div className="text-center space-y-md max-w-md">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
            Congratulations!
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant px-sm">
            Your meal record has been saved. You are one step closer to a
            healthy lifestyle.
          </p>
        </div>
        {/* Reward/Streak Indicator (Visual Bonus) */}
        <div className="mt-xl flex gap-sm bg-white/50 border border-secondary/10 p-sm rounded-xl backdrop-blur-sm">
          <div className="bg-tertiary-fixed text-on-tertiary-fixed p-xs rounded-lg flex items-center gap-xs">
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-lg text-label-lg">
              +{vitalityPoints} Vitality
            </span>
          </div>
          <div className="bg-primary-container/20 text-primary p-xs rounded-lg flex items-center gap-xs">
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <span className="font-label-lg text-label-lg">
              {streakDays} Day Streak
            </span>
          </div>
        </div>
        {/* Action Button */}
        <div className="mt-2xl w-full max-w-sm">
          <Link
            className="w-full py-md bg-primary text-on-primary font-headline-sm text-headline-sm rounded-xl squishy-button border-secondary transition-all shadow-md mt-md flex justify-center items-center"
            href="#"
          >
            Weiter zum Journal{" "}
            <span
              className="material-symbols-outlined ml-xs"
              data-icon="arrow_forward"
            >
              arrow_forward
            </span>
          </Link>
        </div>
      </main>
      {/* BottomNavBar (The Shell) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-xs pb-sm pt-xs bg-surface-container-lowest dark:bg-inverse-surface shadow-lg z-50 rounded-t-xl">
        {/* Journey Tab */}
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-colors"
          href="#"
        >
          <span className="material-symbols-outlined" data-icon="auto_awesome">
            auto_awesome
          </span>
          <span className="font-label-sm text-label-sm">Journal</span>
        </Link>
        {/* Log Tab (ACTIVE) */}
        <Link
          className="flex flex-col items-center justify-center bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed-variant rounded-full px-4 py-1 scale-110 bounce-effect transition-all duration-300"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            data-icon="add_circle"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            add_circle
          </span>
          <span className="font-label-sm text-label-sm">Log</span>
        </Link>
        {/* Insights Tab */}
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-colors"
          href="#"
        >
          <span className="material-symbols-outlined" data-icon="insights">
            insights
          </span>
          <span className="font-label-sm text-label-sm">Insights</span>
        </Link>
        {/* Profile Tab */}
        <Link
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary dark:hover:text-primary-fixed transition-colors"
          href="#"
        >
          <span className="material-symbols-outlined" data-icon="person">
            person
          </span>
          <span className="font-label-sm text-label-sm">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default CongratsClient;
