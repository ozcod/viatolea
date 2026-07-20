"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import TopAppBar from "./components/TopAppBar";
import BottomNavBar from "./components/BottomNavBar";

import { useAppStore } from "./hooks/useAppStore";
import HeavyConfetti from "./components/HeavyConfetti";
import DiscoveryPhaseWidget from "./components/DiscoveryPhaseWidget";

export default function Home() {
  const { state } = useAppStore();
  const streak = state.streakCount;
  const activeDay = streak + 1;

  const [firstName, setFirstName] = useState("");
  const [dismissedMealId, setDismissedMealId] = useState<string | null>(null);
  const [isMilestoneCollapsed, setIsMilestoneCollapsed] = useState(false);

  useEffect(() => {
    if (streak >= 4) {
      setIsMilestoneCollapsed(true);
    } else {
      setIsMilestoneCollapsed(false);
    }
  }, [streak]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const name = localStorage.getItem("demoName") || "";
      const parts = name.trim().split(/\s+/);
      if (parts.length > 0 && parts[0]) {
        setFirstName(parts[0]);
      }
    }
  }, []);

  const getInsightForMeal = (mealName: string, mealId: string) => {
    const lowerName = mealName.toLowerCase();
    if (lowerName.includes("avocado")) return { title: "Gesunde Fette!", text: `Deine ${mealName} liefert wertvolle Omega-3-Fettsäuren für dein Gehirn. Stark!` };
    if (lowerName.includes("bolognese") || lowerName.includes("hähnchen")) return { title: "Protein-Power!", text: `Dein ${mealName} ist eine hervorragende Proteinquelle für deine Muskeln. Weiter so!` };
    if (lowerName.includes("paprika")) return { title: "Vitamin-C-Boost!", text: `Deine ${mealName} hat deinen Vitamin-C-Speicher gefüllt. Super!` };

    // Hash mealId for pseudo-random but consistent feedback
    let hash = 0;
    for (let i = 0; i < mealId.length; i++) {
      hash += mealId.charCodeAt(i);
    }
    const fallbacks = [
      { title: "Nährstoff-Kick!", text: `Dein ${mealName} hat dir wichtige Vitamine und Energie geliefert. Tolle Wahl!` },
      { title: "Ballaststoff-Wunder!", text: `Gut für den Darm! Dein ${mealName} hält dich lange satt und unterstützt die Verdauung.` },
      { title: "Energie-Boost!", text: `Perfekt! Dein ${mealName} liefert dir die nötige Energie für den restlichen Tag.` },
      { title: "Mineralien-Mix!", text: `Dein ${mealName} ist reich an wichtigen Mineralstoffen. Dein Körper wird es dir danken!` },
      { title: "Zell-Schutz!", text: `Viele Antioxidantien in deinem ${mealName} helfen deinem Körper fit und stark zu bleiben!` }
    ];
    return fallbacks[hash % fallbacks.length];
  };

  const latestMeal = state.loggedMeals.length > 0 ? state.loggedMeals[state.loggedMeals.length - 1] : null;
  const latestInsight = latestMeal && dismissedMealId !== latestMeal.id ? getInsightForMeal(latestMeal.name, latestMeal.id) : null;

  // Start Boost Logic: Once streak hits 3, it stays completed
  const progressDays = streak >= 3 ? 3 : streak;

  const nodeSpacing = 110;
  const containerHeight = 450;
  const days = Array.from({ length: 14 }, (_, i) => i + 1);

  // Hill-top progress: Day 1 at the bottom, Day 14 at the top
  const nodePositions = useMemo(() => days.map((day) => {
    const index = day - 1;
    const yOffset = (13 - index) * nodeSpacing + 120; // Padding at top for the 3D mountain and decorations
    // Use pixels for X offset instead of % so the map scales out cleanly without spreading
    const xOffset = Math.sin(index * 0.8) * 120; // Zig-zag amplitude in px
    return { day, xOffset, yOffset, index };
  }), [days]);

  const mapHeight = 14 * nodeSpacing + 220;

  const activeNode = nodePositions[activeDay - 1];
  const activeCenterY = activeNode ? activeNode.yOffset + 28 : 0;
  const baseTranslateY = (containerHeight / 2) - activeCenterY;

  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [currentTranslateY, setCurrentTranslateY] = useState(baseTranslateY);
  const [scale, setScale] = useState(1);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentTranslateY(baseTranslateY);
  }, [baseTranslateY]);

  // Custom wheel handler to prevent default page scrolling and apply zoom
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale(prev => {
        const newScale = prev - (e.deltaY * 0.0015);
        return Math.min(Math.max(newScale, 0.4), 2.5);
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setStartY(e.clientY - currentTranslateY);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;

    let newY = e.clientY - startY;

    const maxTranslateY = 225;
    const minTranslateY = 225 - mapHeight + 50;

    if (newY > maxTranslateY) newY = maxTranslateY;
    if (newY < minTranslateY) newY = minTranslateY;

    setCurrentTranslateY(newY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  const resetView = () => {
    setCurrentTranslateY(baseTranslateY);
    setScale(1);
  };

  const isNotCentered = currentTranslateY !== baseTranslateY || scale !== 1;
  const transformOriginY = 225 - currentTranslateY;

  return (
    <div className="bg-mint-surface text-on-surface font-body-md min-h-screen pb-24 relative overflow-x-hidden">
      <TopAppBar />

      <main className="px-margin-mobile pt-md pb-xl flex flex-col gap-6">

        {/* Dynamic Insight Feedback (Hero Ingredient) at the TOP */}
        {latestInsight && (
          <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-gradient-to-r from-green-50 to-emerald-100 border border-emerald-200/60 rounded-[24px] p-5 shadow-sm flex items-start gap-4 relative">
              <button
                onClick={() => setDismissedMealId(latestMeal!.id)}
                className="absolute top-3 right-3 text-emerald-600/50 hover:text-emerald-800 transition-colors bg-white/50 hover:bg-white rounded-full p-1"
                aria-label="Schließen"
              >
                <span className="material-symbols-outlined text-[18px] block">close</span>
              </button>
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 flex-shrink-0">
                <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: `'FILL' 1` }}>psychiatry</span>
              </div>
              <div className="flex-1 pr-6">
                <h3 className="font-bold text-[16px] text-emerald-900 mb-1">{latestInsight.title}</h3>
                <p className="text-[13px] text-emerald-800/90 leading-snug">
                  {latestInsight.text}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 1. TOP: User Welcome & Etappen-Boost */}
        <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className={`${streak >= 3 ? 'bg-gradient-to-br from-[#fffdf0] to-[#fef3c7]' : 'bg-gradient-to-br from-white to-[#eef7f0]'} border border-primary/20 rounded-[28px] p-6 shadow-sm relative overflow-hidden flex flex-col transition-colors duration-500`}>
            {streak >= 3 && !isMilestoneCollapsed && <HeavyConfetti />}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Collapsed State View */}
            {isMilestoneCollapsed ? (
              <div 
                className="flex items-center justify-between cursor-pointer relative z-10"
                onClick={() => setIsMilestoneCollapsed(false)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-md border-2 border-white flex-shrink-0">
                    <span className="material-symbols-outlined text-[24px]">workspace_premium</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[16px] text-primary">Stark! 🏅</h3>
                    <p className="text-[13px] text-on-surface-variant font-medium">3-Tage-Meilenstein geschafft!</p>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-primary shadow-sm border border-primary/10 flex-shrink-0">
                  <span className="material-symbols-outlined text-[20px]">expand_more</span>
                </button>
              </div>
            ) : (
              /* Expanded State View (Original Content) */
              <div className="flex flex-col gap-6 relative z-10">
                {/* Welcome Header */}
                <div className="flex flex-col relative">
                  {streak >= 3 && (
                    <button 
                      onClick={() => setIsMilestoneCollapsed(true)}
                      className="absolute top-0 right-0 w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-primary shadow-sm border border-primary/10 z-30"
                    >
                      <span className="material-symbols-outlined text-[20px]">expand_less</span>
                    </button>
                  )}
                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 pr-10">
                    <h2 className="font-bold text-[28px] text-primary leading-tight font-serif tracking-tight">Hallo{firstName ? `, ${firstName}` : ''}! 👋</h2>
                    <span className="text-[13px] text-outline-variant font-bold bg-white/50 px-2 py-0.5 rounded-full backdrop-blur-sm border border-secondary/10 flex-shrink-0">{progressDays} / 3</span>
                  </div>
                  {streak >= 3 ? (
                    <p className="text-[14px] text-on-surface-variant font-medium mt-1">
                      3 Tage Meilenstein erreicht! 🌟 <br></br> Der Anfang ist gemacht. Bleib dran und erfasse deine Mahlzeit für <strong className="text-primary">Tag {activeDay}</strong>  🥗
                    </p>
                  ) : (
                    <p className="text-[14px] text-on-surface-variant font-medium mt-1">
                      Erstes Ziel: <strong className="text-primary">3 Tage Meilenstein!</strong> 🎯<br />
                      Erfasse deine Mahlzeit für Tag {activeDay}.
                    </p>
                  )}
                </div>

                {/* Etappen-Boost (Streak cycle progress) flattened */}
                <div className="relative w-full mt-2">
                  <div className="relative">
                    {/* Progress Bar Track */}
                    <div className="absolute top-1/2 left-[15%] right-[15%] h-1.5 bg-outline-variant/30 -translate-y-1/2 z-0 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-green-400 rounded-full transition-all duration-1000" style={{ width: progressDays === 3 ? '100%' : progressDays === 2 ? '66%' : progressDays === 1 ? '33%' : '0%' }}></div>
                    </div>

                    {/* Nodes */}
                    <div className="flex gap-4 justify-between relative z-10">
                      {[1, 2, 3].map((d) => {
                        const isBoxCompleted = progressDays >= d;
                        const isBoxCurrent = progressDays === d - 1;

                        return (
                          <div key={d} className="flex flex-col items-center z-10">
                            {isBoxCompleted ? (
                              <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-primary to-[#4a6548] flex items-center justify-center text-white shadow-md ring-4 ring-primary/10">
                                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: `'FILL' 1` }}>check</span>
                              </div>
                            ) : isBoxCurrent ? (
                              <div className="w-[42px] h-[42px] rounded-full bg-white border-[2px] border-primary flex items-center justify-center text-primary shadow-sm">
                                <span className="text-[15px] font-bold">{d}</span>
                              </div>
                            ) : (
                              <div className="w-[42px] h-[42px] rounded-full bg-white border-[2px] border-outline-variant/30 flex items-center justify-center text-outline-variant shadow-sm">
                                <span className="text-[15px] font-bold">{d}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Discovery Phase Card (conditionally shown when streak >= 3) */}
        {streak >= 3 && (
          <DiscoveryPhaseWidget 
            streak={streak} 
            titleOverride={
              <>
                <h3 className="text-[12px] text-blue-800/80 font-bold uppercase tracking-wider mb-0.5">
                  Deine nächste Herausforderung ist
                </h3>
                <h2 className="font-bold text-[20px] text-primary leading-tight">
                  Erkennungsphase
                </h2>
                <p className="text-on-surface-variant text-[13px] font-medium mt-0.5">
                  {progressDays === 3 && activeDay > 14 ? "Abgeschlossen! 🎉" : `Tag ${activeDay} von 14`}
                </p>
              </>
            }
          />
        )}

        {/* 2. MIDDLE: Progress Map (Deine Reise) */}
        <section className="relative w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          <div className="bg-white rounded-[32px] shadow-sm border border-secondary/20 relative overflow-hidden">

            {/* Header */}
            <div className="p-4 flex justify-between items-center relative z-30 bg-gradient-to-br from-white to-[#eef7f0] border-b border-secondary/10">
              <div>
                <h3 className="font-bold text-[17px] text-primary mb-0.5">
                  Deine Reise
                </h3>
                <p className="text-on-surface-variant text-[12px] font-medium">
                  Tag {activeDay} von 14 – Weiter so!
                </p>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-sm transform hover:scale-105 transition-colors border ${streak > 0
                ? "bg-gradient-to-r from-orange-500 to-amber-500 border-orange-400 shadow-md text-white"
                : "bg-surface-container-high border-secondary/20 text-on-surface-variant"
                }`}>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: `'FILL' 1` }}>
                  local_fire_department
                </span>
                <span className="text-[13px] font-extrabold tracking-wide">{streak} Tage</span>
              </div>
            </div>

            {/* Draggable & Zoomable Viewport */}
            <div
              ref={viewportRef}
              className="relative w-full overflow-hidden select-none bg-[#e8f5e9]"
              style={{ height: `${containerHeight}px` }}
            >

              {/* Fade overlays for the edges */}
              <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#e8f5e9]/90 to-transparent z-30 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#e8f5e9]/90 to-transparent z-30 pointer-events-none"></div>

              {/* Reset View Button */}
              {isNotCentered && (
                <button
                  onClick={resetView}
                  className="absolute bottom-4 right-4 z-40 bg-white border border-secondary/20 shadow-lg w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-all animate-in fade-in zoom-in-95 hover:scale-110 active:scale-95"
                  aria-label="Ansicht zentrieren"
                >
                  <span className="material-symbols-outlined text-[20px]">my_location</span>
                </button>
              )}

              {/* Interaction Surface */}
              <div
                className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
                style={{ touchAction: 'none' }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {/* Scalable Container - set extremely wide (1200px) so zooming out doesn't crop */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 w-[1200px] h-full ${!isDragging ? 'transition-transform duration-500 ease-out' : ''}`}
                  style={{
                    transform: `translateY(${currentTranslateY}px) scale(${scale})`,
                    transformOrigin: `50% ${transformOriginY}px`
                  }}
                >

                  {/* Game Map Terrain Layers (Forests and Lakes) */}
                  <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: `${mapHeight}px`, zIndex: 0 }}>
                    <svg viewBox={`0 0 1200 ${mapHeight}`} width="100%" height="100%" preserveAspectRatio="none" className="opacity-70">
                      {/* Deep Lake 1 */}
                      <path d="M -100 300 Q 400 400 700 250 T 1300 350 L 1300 450 Q 700 500 -100 350 Z" fill="#bae6fd" />
                      <path d="M -100 320 Q 400 420 680 270 T 1300 370 L 1300 430 Q 700 480 -100 370 Z" fill="#7dd3fc" />

                      {/* Deep Lake 2 */}
                      <path d="M 1300 800 Q 800 750 400 900 T -100 1000 L -100 1100 Q 500 1050 1300 900 Z" fill="#bae6fd" />
                      <path d="M 1300 820 Q 800 770 420 920 T -100 1020 L -100 1080 Q 500 1030 1300 880 Z" fill="#7dd3fc" />

                      {/* Forest Base blobs */}
                      <path d="M -100 100 Q 300 150 500 50 T 1000 100 L 1300 250 Q 600 300 -100 200 Z" fill="#bbf7d0" opacity="0.6" />
                      <path d="M 1300 500 Q 900 450 700 650 T -100 700 L -100 850 Q 700 750 1300 600 Z" fill="#bbf7d0" opacity="0.5" />
                      <path d="M -100 1100 Q 350 1200 700 1100 T 1300 1250 L 1300 1400 Q 700 1450 -100 1300 Z" fill="#86efac" opacity="0.4" />
                    </svg>
                  </div>

                  {/* Giant 2.5D Mountain from Day 10 to Day 14 */}
                  <div className="absolute w-[1000px] h-[600px] left-1/2 -translate-x-1/2 opacity-95 pointer-events-none" style={{ top: '60px', zIndex: 1 }}>
                    <svg viewBox="0 0 1000 600" className="w-full h-full drop-shadow-2xl overflow-visible">
                      {/* Left Base Peak */}
                      <polygon points="250,300 550,600 100,600" fill="#34d399" />
                      <polygon points="250,300 550,600 350,600" fill="#10b981" />

                      {/* Right Base Peak */}
                      <polygon points="750,250 950,600 550,600" fill="#10b981" />
                      <polygon points="750,250 650,600 950,600" fill="#059669" />

                      {/* Main Center Peak (The Mountain) directly under Day 14 at real X: 497 */}
                      <polygon points="397,60 850,600 150,600" fill="#059669" />
                      <polygon points="397,60 850,600 450,600" fill="#047857" />

                      {/* Snow caps for Main Peak */}
                      <polygon points="397,60 460,160 400,180 350,140" fill="#f8fafc" opacity="0.95" />
                      <polygon points="250,300 280,350 240,360 220,330" fill="#f8fafc" opacity="0.8" />
                      <polygon points="750,250 770,290 730,300 710,270" fill="#f8fafc" opacity="0.7" />
                    </svg>
                  </div>

                  {/* Floating Clouds & Mountain Details near the peak & Day 12 */}
                  <div className="absolute w-[600px] h-[600px] left-1/2 -translate-x-1/2 pointer-events-none" style={{ top: '80px', zIndex: 2 }}>
                    {/* High Peak Clouds */}
                    <div className="absolute top-10 left-10 text-white/70 animate-float animation-delay-150">
                      <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: `'FILL' 1` }}>cloud</span>
                    </div>
                    <div className="absolute top-32 right-20 text-white/50 animate-float animation-delay-300">
                      <span className="material-symbols-outlined text-[80px]" style={{ fontVariationSettings: `'FILL' 1` }}>cloud</span>
                    </div>
                    <div className="absolute -top-10 right-40 text-white/80 animate-float" style={{ animationDelay: '2s' }}>
                      <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings: `'FILL' 1` }}>cloud</span>
                    </div>

                    {/* Day 12 Clouds (Y is around 260 in this container) */}
                    <div className="absolute top-[240px] left-[150px] text-white opacity-50 animate-float" style={{ animationDelay: '1s' }}>
                      <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: `'FILL' 1` }}>cloud</span>
                    </div>
                    <div className="absolute top-[280px] right-[100px] text-white opacity-50 animate-float" style={{ animationDelay: '2.5s' }}>
                      <span className="material-symbols-outlined text-[42px]" style={{ fontVariationSettings: `'FILL' 1` }}>cloud</span>
                    </div>
                  </div>

                  {/* Forest Details (Trees & Bushes/Rocks) - safely away from the path */}
                  {nodePositions.map((pos, i) => {
                    const decorElements = [];
                    // Center of the 1200px container is 600px
                    const centerX = 600;

                    // Reduce amount of decor elements (2 per node area instead of 5)
                    for (let j = 0; j < 2; j++) {
                      // Pseudo-random side selection
                      const side = Math.sin(i * 5 + j * 3) > 0 ? 1 : -1;

                      // Push elements further away: at least 140px from center, up to 400px away
                      const spreadX = 140 + Math.abs(Math.sin(i * 13 + j * 7) * 260);
                      const rX = side * spreadX;

                      // Huge vertical spread to make them unevenly scattered (-100 to +100)
                      const rY = Math.cos(i * 17 + j * 11) * 100;

                      const isMountainAlt = i >= 9; // Day 10+
                      const type = isMountainAlt ? 'landscape' : (Math.sin(i * 10 + j + 5) > 0 ? 'park' : 'forest');
                      const color = isMountainAlt ? 'text-emerald-900/40 drop-shadow-xl' : 'text-emerald-700/60 drop-shadow-md';

                      decorElements.push(
                        <div
                          key={`tree-${i}-${j}`}
                          className={`absolute pointer-events-none ${color}`}
                          style={{
                            left: `${(centerX + pos.xOffset + rX).toFixed(2)}px`,
                            top: `${(pos.yOffset + rY).toFixed(2)}px`,
                            zIndex: 2,
                            fontSize: `${(22 + Math.abs(Math.sin(i * j) * 16)).toFixed(2)}px`,
                            transform: `translateY(${(Math.sin(i + j) * 5).toFixed(2)}px)`
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' 1`, fontSize: 'inherit' }}>
                            {type}
                          </span>
                        </div>
                      )
                    }
                    return decorElements;
                  })}

                  {/* The 2.5D Path connecting nodes */}
                  <svg className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: `${mapHeight}px`, zIndex: 15 }}>
                    {nodePositions.map((pos, i) => {
                      if (i === nodePositions.length - 1) return null;
                      const nextPos = nodePositions[i + 1];

                      const getCenterY = (p: typeof nodePositions[0]) => p.yOffset + 28;
                      const isLineCompleted = nextPos.day <= activeDay;
                      const centerX = 600;
                      const isMountainPath = i >= 9; // Path starting from Day 10

                      return (
                        <g key={`line-group-${i}`}>
                          {/* 3D Drop Shadow for the line */}
                          <line
                            x1={`${(centerX + pos.xOffset).toFixed(2)}`}
                            y1={getCenterY(pos) + 6}
                            x2={`${(centerX + nextPos.xOffset).toFixed(2)}`}
                            y2={getCenterY(nextPos) + 6}
                            stroke={isLineCompleted ? (isMountainPath ? "#064e3b" : "#064e3b") : "#065f46"}
                            strokeWidth={isMountainPath ? "16" : "12"}
                            strokeDasharray={isLineCompleted ? (isMountainPath ? "20 6" : "none") : "16 16"}
                            strokeLinecap={isMountainPath ? "square" : "round"}
                            className={isMountainPath ? "opacity-30" : "opacity-50"}
                          />
                          {/* Top surface of the line */}
                          <line
                            x1={`${(centerX + pos.xOffset).toFixed(2)}`}
                            y1={getCenterY(pos)}
                            x2={`${(centerX + nextPos.xOffset).toFixed(2)}`}
                            y2={getCenterY(nextPos)}
                            stroke={isLineCompleted ? (isMountainPath ? "#10b981" : "#10b981") : "#34d399"}
                            strokeWidth={isMountainPath ? "16" : "12"}
                            strokeDasharray={isLineCompleted ? (isMountainPath ? "20 6" : "none") : "16 16"}
                            strokeLinecap={isMountainPath ? "square" : "round"}
                            className={isLineCompleted ? "opacity-100" : "opacity-90"}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* The 2.5D individual nodes */}
                  {nodePositions.map((pos) => {
                    const isCompleted = pos.day < activeDay;
                    const isCurrent = pos.day === activeDay;
                    const isDay14 = pos.day === 14;

                    const progressRatio = pos.day / activeDay;
                    const nodeScale = isCurrent ? 'scale-125' : (isCompleted ? `scale-[${1.05 + progressRatio * 0.1}]` : 'scale-100');
                    const centerX = 600;

                    return (
                      <div
                        key={`node-${pos.day}`}
                        className="absolute top-0 -translate-x-1/2 -translate-y-0"
                        style={{ left: `${(centerX + pos.xOffset).toFixed(2)}px`, top: `${pos.yOffset}px`, zIndex: 20 }}
                      >
                        <div className={`relative flex items-center justify-center ${isDay14 ? 'w-20 h-20' : 'w-14 h-14'}`}>
                          {isCurrent && !isDay14 && (
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping scale-150"></div>
                          )}

                          {/* The 2.5D Button styling */}
                          <div className={`relative ${isDay14 ? 'w-16 h-16' : 'w-14 h-14'} rounded-full flex items-center justify-center font-extrabold transition-all duration-300 ${nodeScale}
                            ${isDay14
                              ? 'bg-gradient-to-tr from-yellow-500 via-yellow-300 to-yellow-600 text-white border-[3px] border-yellow-100 shadow-[0_6px_0_0_#b45309] ring-8 ring-yellow-400/30 transform hover:-translate-y-2 hover:shadow-[0_8px_0_0_#b45309] text-[24px]'
                              : isCompleted
                                ? 'bg-[#5ca853] text-white border-[3px] border-[#a6f09e] shadow-[0_6px_0_0_#2f6b27] transform hover:-translate-y-1 hover:shadow-[0_8px_0_0_#2f6b27] text-[20px]'
                                : isCurrent
                                  ? 'bg-white text-primary border-[3px] border-primary shadow-[0_6px_0_0_#065f46] animate-bounce-slow text-[20px]'
                                  : 'bg-[#f8fafc] text-[#94a3b8] border-[3px] border-[#e2e8f0] shadow-[0_6px_0_0_#cbd5e1] text-[20px]'}`}
                          >
                            {pos.day % 3 === 0 && !isDay14 ? (
                              <span className="text-[24px]">🏆</span>
                            ) : (
                              isDay14 ? "14" : pos.day
                            )}
                          </div>

                          {/* Day 14 Crown */}
                          {isDay14 && (
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                              <span className="text-[40px] drop-shadow-2xl animate-pulse">👑</span>
                            </div>
                          )}

                          {isCurrent && !isDay14 && (
                            <div className="absolute -top-3 -right-6 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-3 py-1 rounded-full shadow-[0_3px_0_0_#b45309] rotate-12 z-20 border border-yellow-200">
                              HEUTE
                            </div>
                          )}

                          {/* Small TOLL tag for other completed days without a trophy */}
                          {isCompleted && pos.day % 3 !== 0 && !isDay14 && (
                            <div className="absolute -bottom-2 -right-4 bg-tertiary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_3px_0_0_#831843] z-20 rotate-[-15deg] border border-pink-300">
                              TOLL!
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Actions Section */}
        <section className="w-full max-w-[440px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <div className="bg-white rounded-[24px] border border-secondary/10 shadow-sm p-3 flex gap-3 relative overflow-hidden">
            <Link
              href="/log/meal"
              className="flex-1 group relative rounded-[16px] bg-[#78CDFB]/5 border border-transparent hover:border-[#78CDFB]/30 flex flex-col items-center justify-center p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm active:scale-95"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#78CDFB]/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/3 transition-transform duration-700 group-hover:scale-150"></div>
              <div className="w-12 h-12 bg-[#78CDFB] rounded-xl rotate-3 flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative z-10">
                <span className="material-symbols-outlined text-white text-[24px]">restaurant</span>
              </div>
              <h2 className="text-on-surface font-bold text-[15px] leading-tight mb-1 group-hover:text-[#78CDFB] transition-colors relative z-10">
                Mahlzeit
              </h2>
              <p className="text-on-surface-variant text-[12px] leading-tight relative z-10">
                Was gab es heute?
              </p>
            </Link>

            <div className="w-[1px] bg-secondary/10 my-2"></div>

            <Link
              href="/log/symptom"
              className="flex-1 group relative rounded-[16px] bg-[#4B202C]/5 border border-transparent hover:border-[#4B202C]/30 flex flex-col items-center justify-center p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm active:scale-95"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#4B202C]/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/3 transition-transform duration-700 group-hover:scale-150"></div>
              <div className="w-12 h-12 bg-[#4B202C] rounded-xl -rotate-3 flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 relative z-10">
                <span className="material-symbols-outlined text-white text-[24px]">health_and_safety</span>
              </div>
              <h2 className="text-on-surface font-bold text-[15px] leading-tight mb-1 group-hover:text-[#4B202C] transition-colors relative z-10">
                Symptome
              </h2>
              <p className="text-on-surface-variant text-[12px] leading-tight relative z-10">
                Wie fühlst du dich?
              </p>
            </Link>
          </div>
        </section>

      </main>

      <BottomNavBar />
    </div>
  );
}
