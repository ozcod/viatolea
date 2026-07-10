"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const MealIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl" style={{ filter: 'drop-shadow(0px 20px 30px rgba(50,106,61,0.25))' }}>
    <defs>
      <linearGradient id="mealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#b4f1b9" />
        <stop offset="100%" stopColor="#326a3d" />
      </linearGradient>
    </defs>
    <rect x="15" y="45" width="70" height="35" rx="17.5" fill="url(#mealGrad)" />
    <circle cx="35" cy="35" r="14" fill="#ffe25d" />
    <circle cx="65" cy="38" r="12" fill="#78CDFB" />
    <circle cx="50" cy="25" r="16" fill="#b4f1b9" />
  </svg>
);

const SymptomIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl" style={{ filter: 'drop-shadow(0px 20px 30px rgba(120,205,251,0.25))' }}>
    <defs>
      <linearGradient id="sympGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#78CDFB" />
        <stop offset="100%" stopColor="#2b5233" />
      </linearGradient>
    </defs>
    <path d="M50 85 C20 60 10 40 10 25 C10 10 30 5 50 20 C70 5 90 10 90 25 C90 40 80 60 50 85 Z" fill="url(#sympGrad)" />
    <path d="M25 45 L40 45 L50 25 L60 65 L70 45 L80 45" fill="none" stroke="#ffe25d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const InsightsIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl" style={{ filter: 'drop-shadow(0px 20px 30px rgba(255,226,93,0.3))' }}>
    <defs>
      <linearGradient id="insGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffe25d" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
    <rect x="20" y="55" width="14" height="30" rx="4" fill="#b4f1b9" />
    <rect x="43" y="40" width="14" height="45" rx="4" fill="#78CDFB" />
    <rect x="66" y="20" width="14" height="65" rx="4" fill="url(#insGrad)" />
    <circle cx="73" cy="20" r="10" fill="#ffe25d" />
    <circle cx="27" cy="35" r="6" fill="#78CDFB" />
  </svg>
);

const slides = [
  {
    eyebrow: "Meal Journal",
    title: "Track every bite you love.",
    body: "Log meals in seconds and build a personal library of what truly fuels you.",
    Icon: MealIcon,
    blobs: ["var(--color-primary)", "var(--color-water-accent)", "var(--color-tertiary-fixed)"]
  },
  {
    eyebrow: "Symptom Log",
    title: "Notice how you feel.",
    body: "Record allergy reactions and symptoms alongside meals — clearly and privately.",
    Icon: SymptomIcon,
    blobs: ["var(--color-water-accent)", "var(--color-primary-fixed)", "var(--color-primary)"]
  },
  {
    eyebrow: "Smart Insights",
    title: "Uncover your triggers.",
    body: "Spot patterns between foods and symptoms so you can eat with confidence.",
    Icon: InsightsIcon,
    blobs: ["var(--color-tertiary-fixed)", "var(--color-primary)", "var(--color-water-accent)"]
  },
];

export default function WelcomeClient() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push("/signin");
    }
  };

  const handleSkip = () => {
    setCurrentSlide(slides.length - 1);
  };

  const slide = slides[currentSlide];

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh", backgroundColor: "var(--color-mint-surface)", overflow: "hidden", position: "relative" }}>
      
      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} aria-hidden="true">
        <div style={{ position: "absolute", borderRadius: "9999px", filter: "blur(60px)", opacity: 0.28, animation: "pulse 4s ease-in-out infinite", top: "40px", left: "-24px", width: "160px", height: "160px", background: slide.blobs[0], transition: "background 0.5s ease" }} />
        <div style={{ position: "absolute", borderRadius: "9999px", filter: "blur(60px)", opacity: 0.25, animation: "pulse 4s ease-in-out infinite 1s", bottom: "96px", right: "-32px", width: "224px", height: "224px", background: slide.blobs[1], transition: "background 0.5s ease" }} />
        <div style={{ position: "absolute", borderRadius: "9999px", filter: "blur(60px)", opacity: 0.22, animation: "pulse 4s ease-in-out infinite 2s", top: "50%", left: "33%", width: "128px", height: "128px", background: slide.blobs[2], transition: "background 0.5s ease" }} />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse { 0%, 100% { opacity: 0.28; } 50% { opacity: 0.45; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
      `}} />

      {/* Main Wrapper matching the app's width layout */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", maxWidth: "440px", margin: "0 auto", padding: "24px", boxSizing: "border-box", position: "relative", zIndex: 1 }}>
        
        {/* Header */}
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <img src="/logo.png" alt="Viatolea" style={{ height: "32px", width: "auto", objectFit: "contain" }} />
          <button onClick={handleSkip} style={{ background: "none", border: 0, cursor: "pointer", fontWeight: 600, fontSize: "14px", color: "var(--color-on-surface-variant)", padding: "4px 8px", borderRadius: "8px" }}>
            Skip
          </button>
        </header>

        {/* Hero Section */}
        <section style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginTop: "32px" }}>
          
          {/* Icon Container */}
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: "180px", width: "180px", animation: "float 6s ease-in-out infinite" }}>
            <slide.Icon />
          </div>

          <p style={{ marginTop: "40px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-primary)", margin: "40px 0 0 0" }}>
            {slide.eyebrow}
          </p>
          
          <h1 style={{ margin: "12px 0 0", fontFamily: "var(--font-literata)", fontWeight: 700, fontSize: "34px", lineHeight: 1.1, maxWidth: "300px", color: "var(--color-primary)" }}>
            {slide.title}
          </h1>
          
          <p style={{ margin: "16px auto 0", fontSize: "16px", lineHeight: 1.55, color: "var(--color-on-surface-variant)", maxWidth: "300px" }}>
            {slide.body}
          </p>

          {/* Dots Indicator */}
          <div style={{ marginTop: "32px", display: "flex", alignItems: "center", gap: "8px" }}>
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                style={{ 
                  height: "8px", borderRadius: "9999px", padding: 0, border: 0, cursor: "pointer", transition: "all 0.3s ease",
                  width: idx === currentSlide ? "32px" : "8px",
                  background: idx === currentSlide ? "var(--color-primary)" : "rgba(50,106,61,0.25)"
                }}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* CTA Wrapper */}
        <div style={{ paddingBottom: "16px", marginTop: "32px", width: "100%", display: "flex", justifyContent: "center" }}>
          <button
            onClick={handleNext}
            className="squishy-button"
            style={{ 
              width: "100%", border: 0, cursor: "pointer", background: "var(--color-primary)", color: "white", borderRadius: "16px", padding: "16px 24px",
              fontFamily: "var(--font-literata)", fontWeight: 600, fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              borderBottomColor: "#4a6548", borderBottomWidth: "3px", transition: "transform 0.15s ease"
            }}
          >
            <span>{currentSlide === slides.length - 1 ? "Get Started" : "Continue"}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform 0.2s ease" }}>
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
