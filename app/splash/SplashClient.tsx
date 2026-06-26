"use client";

/**
 * Viatolea — Splash Screen
 * --------------------------------------------------------
 * Faithful conversion of the "Viatolea Splash Screen (Vibrant Green)"
 * section from mockup/wireframe.html (lines 4120-4418).
 *
 * Auto-redirects to /welcome after 2.5s. The "Get Started" button
 * allows the user to skip the wait.
 */

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const REDIRECT_DELAY_MS = 2500;

export default function SplashClient() {
  const router = useRouter();
  const hasNavigated = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasNavigated.current) {
        hasNavigated.current = true;
        router.replace("/welcome");
      }
    }, REDIRECT_DELAY_MS);

    // Try to fire a tiny vibration on mount (mirrors the haptic intent in the wireframe)
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate?.(10);
      } catch {
        /* no-op */
      }
    }

    return () => clearTimeout(timer);
  }, [router]);

  const handleGetStarted = () => {
    if (hasNavigated.current) return;
    hasNavigated.current = true;
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate?.(10);
      } catch {
        /* no-op */
      }
    }
    router.push("/welcome");
  };

  return (
    <main
      className="
        relative z-10 w-full max-w-md mx-auto h-screen
        flex flex-col items-center justify-between
        py-2xl px-margin-mobile
        bg-primary-container
      "
    >
      {/* ---- Atmospheric background blobs (organic-gradient) ---- */}
      <div className="fixed inset-0 organic-gradient overflow-hidden -z-10 opacity-60 pointer-events-none">
        <div className="floating-leaf absolute top-10 left-10 w-24 h-24 bg-primary rounded-full blur-3xl opacity-10 animate-pulse" />
        <div
          className="floating-leaf absolute bottom-20 right-10 w-32 h-32 bg-water-accent rounded-full blur-3xl opacity-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="floating-leaf absolute top-1/2 left-1/4 w-16 h-16 bg-tertiary-fixed-dim rounded-full blur-2xl opacity-10 animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* ---- Center cluster: logo + tagline ---- */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-xl animate-fade-in-up">
        <div className="animate-float w-full flex justify-center">
          <Image
            src="/logo.svg"
            alt="Viatolea"
            width={240}
            height={80}
            priority
            className="w-full max-w-[240px] h-auto object-contain"
          />
        </div>

        <div className="text-center space-y-sm">
          <p className="font-headline-md text-headline-md text-secondary leading-tight max-w-[280px] mx-auto">
            Discover your path to dietary wellness.
          </p>

          {/* Indicator dots */}
          <div className="flex justify-center gap-base mt-md">
            <span className="w-2 h-2 rounded-full bg-primary opacity-20" />
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="w-2 h-2 rounded-full bg-primary opacity-20" />
          </div>
        </div>
      </div>

      {/* ---- Footer CTA ---- */}
      <div
        className="w-full pb-2xl animate-fade-in-up"
        style={{ animationDelay: "0.5s" }}
      >
        <button
          type="button"
          onClick={handleGetStarted}
          className="
            squishy-button bounce-effect
            w-full py-md px-lg
            bg-primary text-white
            rounded-xl
            font-headline-md text-headline-md
            flex items-center justify-center gap-sm
            group
          "
        >
          Get Started
          <span
            className="material-symbols-outlined group-hover:translate-x-1 transition-transform"
            data-icon="arrow_forward"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </button>
      </div>
    </main>
  );
}
