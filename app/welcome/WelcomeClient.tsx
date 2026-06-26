"use client";

/**
 * Viatolea — Welcome Screen
 * --------------------------------------------------------
 * A refined and professional take on the welcome/onboarding
 * screen. It focuses on a clean, serene, and inviting user
 * experience.
 */

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function WelcomeClient() {
  const router = useRouter();
  const mascotRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the mascot (desktop only for a refined feel)
  useEffect(() => {
    const node = mascotRef.current;
    if (!node) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.01;
      const y = (e.clientY - window.innerHeight / 2) * 0.01;
      node.style.transform = `translate(${x}px, ${y}px)`;
    };
    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  const handleStart = () => {
    // Gentle haptic feedback on interaction
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate?.(10);
      } catch {
        /* no-op */
      }
    }
    router.push("/journey");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      {/* ---- Header (logo only) ---- */}
      <header className="w-full py-4 px-6 flex justify-center items-center z-20 shrink-0">
        <Image
          src="/logo.png"
          alt="Viatolea"
          width={260}
          height={100}
          className="object-contain h-8 w-auto"
        />
      </header>

      {/* ---- Hero Section ---- */}
      <main className="flex-grow flex flex-col relative justify-center">
        <div className="w-full max-w-screen-lg mx-auto px-6 flex-grow flex flex-col justify-center items-center py-8">
          {/* Atmospheric blobs for a soft, organic feel */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-water-accent/20 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none" />

          {/* Mascot with a subtle entrance animation */}
          <div className="relative mb-8 flex justify-center">
            <div
              ref={mascotRef}
              className="
                w-32 h-32 md:w-48 md:h-48
                flex items-center justify-center relative
                transition-transform duration-300 ease-out
                animate-fade-in-up
              "
            >
              <Image
                src="/mascot.svg"
                alt="Viatolea leaf mascot"
                width={256}
                height={256}
                priority
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Welcoming copy */}
          <div className="text-center mx-auto z-10 animate-fade-in-up animation-delay-150">
            <h1
              className="
                font-headline-lg-mobile text-headline-lg-mobile
                md:font-headline-lg md:text-headline-lg
                text-primary mb-4 text-center
              "
            >
              Entdecke jetzt deine Unverträglichkeit!
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed text-center mb-12">
              Unverträglichkeiten erkennen und verstehen.
            </p>
          </div>

          {/* Feature discovery cards with a clean, solid design */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mx-auto z-10 animate-fade-in-up animation-delay-300">
            <div className="bg-surface-container-low card-border rounded-2xl p-6 flex flex-col items-center text-center organic-shadow">
              <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center mb-4">
                <span
                  className="material-symbols-outlined text-on-primary-container material-symbols-filled-w300 text-xl"
                  aria-hidden="true"
                >
                  calendar_today
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                Dein Ernährungs­journal
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Zunächst dokumentierst du für zwei Wochen deine Mahlzeiten und
                Beschwerden in deinem digitalen Ernährungsjournal.
              </p>
            </div>

            <div className="bg-surface-container-low card-border rounded-2xl p-6 flex flex-col items-center text-center organic-shadow">
              <div className="w-10 h-10 bg-secondary-container rounded-full flex items-center justify-center mb-4">
                <span
                  className="material-symbols-outlined text-on-secondary-container material-symbols-filled-w300 text-xl"
                  aria-hidden="true"
                >
                  eco
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                Analyse deiner Unverträglichkeit
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Dein persönlicher Ernährungsberater analysiert zusammen mit
                unseren smarten Algorithmen deine Eingaben und kann deine
                Unverträglichkeit erkennen.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ---- CTA Footer ---- */}
      <footer className="w-full px-6 py-8 shrink-0 z-10">
        <button
          type="button"
          onClick={handleStart}
          className="
            w-full mx-auto bg-primary py-4 px-8 rounded-xl
            text-on-primary font-bold text-lg
            flex items-center justify-center gap-2
            transition-transform duration-200 ease-in-out
            hover:scale-105 active:scale-100
            organic-shadow
          "
        >
          <span>Jetzt Starten</span>
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
}
