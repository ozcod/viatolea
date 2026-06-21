"use client";

/**
 * Viatolea — Welcome Screen
 * --------------------------------------------------------
 * Faithful conversion of the "Restored Welcome Onboarding"
 * section from mockup/wireframe.html (lines 1654-1981).
 *
 * Generic greeting (no name) per project decision.
 * Mascot has a subtle parallax on mouse/touch move.
 */

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function WelcomeClient() {
  const router = useRouter();
  const mascotRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the mascot (desktop only, matches wireframe intent)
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
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate?.(10);
      } catch {
        /* no-op */
      }
    }
    router.push("/register");
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* ---- Header (logo only, glassy) ---- */}
      <header className="w-full py-md px-margin-mobile flex justify-center items-center z-20">
        <Image
          src="/logo.svg"
          alt="Viatolea"
          width={240}
          height={80}
          className="object-contain h-8 w-auto"
        />
      </header>

      {/* ---- Hero canvas ---- */}
      <main className="flex-grow flex flex-col items-center justify-center px-margin-mobile pt-2xl pb-xl relative">
        {/* Atmospheric blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-water-accent/20 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none" />

        {/* Mascot cluster */}
        <div className="relative mb-lg">
          <div
            ref={mascotRef}
            className="
              w-48 h-48 md:w-64 md:h-64
              flex items-center justify-center relative
              animate-float
              transition-transform duration-200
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
        <div className="text-center max-w-md z-10">
          <h1
            className="
              font-headline-lg-mobile text-headline-lg-mobile
              md:font-headline-lg md:text-headline-lg
              text-primary mb-md
            "
          >
            Welcome to your wellness journey!
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-lg">
            I&apos;m your guide to a healthier, more vibrant you. Let&apos;s grow
            together.
          </p>
        </div>

        {/* Feature discovery cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter w-full max-w-xl z-10">
          <div className="glass-card rounded-xl p-lg flex flex-col items-center text-center shadow-sm">
            <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center mb-md">
              <span
                className="material-symbols-outlined text-on-primary-container"
                style={{ fontVariationSettings: '"FILL" 1' }}
                aria-hidden="true"
              >
                calendar_today
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">
              14 Days of Discovery
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Your first two weeks are a zero-pressure exploration of what
              makes you feel best.
            </p>
          </div>

          <div className="glass-card rounded-xl p-lg flex flex-col items-center text-center shadow-sm">
            <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mb-md">
              <span
                className="material-symbols-outlined text-on-secondary-container"
                style={{ fontVariationSettings: '"FILL" 1' }}
                aria-hidden="true"
              >
                eco
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">
              Road to a healthy lifestyle
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Build a sustainable path to a healthy life with personalized
              daily guidance.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-2xl w-full max-w-xs flex flex-col gap-md items-center z-10">
          <button
            type="button"
            onClick={handleStart}
            className="
              squishy-button bounce-effect
              w-full bg-primary py-md rounded-xl
              text-on-primary font-bold text-lg
              flex items-center justify-center gap-xs
            "
          >
            <span>Start My Discovery</span>
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
