"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useAppStore } from "../hooks/useAppStore";

export default function TopAppBar() {
  const { state } = useAppStore();
  const streak = state.streakCount;
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [initials, setInitials] = useState("");
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsDemoMode(localStorage.getItem('demoMode') === 'true');
      const name = localStorage.getItem("demoName") || "";
      const parts = name.trim().split(/\s+/);
      if (parts.length >= 2 && parts[0] && parts[parts.length - 1]) {
        setInitials((parts[0][0] + parts[parts.length - 1][0]).toUpperCase());
      } else if (parts.length > 0 && parts[0].length >= 1) {
        setInitials(parts[0].substring(0, 2).toUpperCase());
      }
    }
  }, []);

  return (
    <>
      {/* Drawer Overlay & Constrained Wrapper */}
      <div className={`fixed inset-0 z-[60] flex justify-center pointer-events-none ${isMenuOpen ? "" : "delay-300"}`}>
        <div className="w-full max-w-[440px] relative h-full overflow-hidden">
          
          {/* Dark Overlay */}
          <div 
            className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${isMenuOpen ? "opacity-100 pointer-events-auto cursor-pointer" : "opacity-0 pointer-events-none"}`}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Side Drawer */}
          <div 
            className={`absolute top-0 left-0 bottom-0 w-[280px] bg-white z-[70] transition-all duration-300 ease-in-out flex flex-col pointer-events-auto ${isMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-[110%] shadow-none"}`}
          >
            <div className="p-6 bg-mint-surface border-b border-secondary/10 flex items-center justify-between">
              <Image src="/logo.png" alt="Viatolea" width={120} height={28} className="object-contain h-7 w-auto" />
              <button onClick={() => setIsMenuOpen(false)} className="p-2 -mr-2 text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-2 px-4">
              <button 
                onClick={() => { setIsMenuOpen(false); router.push("/profile"); }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-container-lowest text-on-surface transition-colors w-full text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container/40 text-primary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `"FILL" 1` }}>person</span>
                </div>
                <span className="font-bold text-[16px]">Mein Profil</span>
              </button>
              <button 
                onClick={() => { setIsMenuOpen(false); router.push("/settings"); }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-container-lowest text-on-surface transition-colors w-full text-left"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-water-accent/20 text-[#0284c7]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `"FILL" 1` }}>settings</span>
                </div>
                <span className="font-bold text-[16px]">Einstellungen</span>
              </button>
              
              <button className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-container-lowest text-on-surface transition-colors w-full text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container/30 text-tertiary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: `"FILL" 1` }}>help</span>
                </div>
                <span className="font-bold text-[16px]">Hilfe & Support</span>
              </button>
            </nav>
            
            <div className="p-6 border-t border-secondary/10">
              <button 
                onClick={() => { 
                  setIsMenuOpen(false); 
                  if (typeof window !== "undefined") {
                    localStorage.clear();
                  }
                  router.push("/welcome"); 
                }}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-error-container/20 text-[#b91c1c] w-full text-left transition-colors"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: `"FILL" 1` }}>logout</span>
                <span className="font-bold text-[16px]">Abmelden</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="bg-mint-surface dark:bg-background w-full top-0 sticky z-50 flex justify-between items-center px-margin-mobile py-md">
      <div className="flex-1">
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center justify-center h-10 w-10 rounded-full bg-white text-primary font-bold text-[14px] shadow-sm hover:scale-105 transition-transform border border-secondary/20"
          aria-label="Menü öffnen"
        >
          {initials ? initials : <span className="material-symbols-outlined text-[20px]">person</span>}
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
      <div className="flex-1 flex justify-end items-center gap-2">
        <button
          onClick={() => {
            const nextMode = !isDemoMode;
            setIsDemoMode(nextMode);
            localStorage.setItem('demoMode', nextMode.toString());
            window.dispatchEvent(new CustomEvent('demoModeChanged', { detail: nextMode }));
          }}
          className={`flex items-center justify-center h-8 w-8 rounded-full transition-colors border ${
            isDemoMode 
              ? "bg-primary text-white border-primary shadow-md" 
              : "bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:bg-primary-container/20 border-secondary/10"
          }`}
          aria-label="Demo-Steuerung umschalten"
        >
          <span className="material-symbols-outlined text-[20px]">{isDemoMode ? 'science' : 'science'}</span>
        </button>
        <div className={`flex items-center gap-xs px-sm py-1 rounded-full border transition-colors ${
          streak > 0
            ? "bg-gradient-to-r from-orange-500 to-amber-500 border-orange-400 shadow-sm text-white"
            : "bg-tertiary-fixed/20 border-tertiary/20"
        }`}>
          <span
            className={`material-symbols-outlined text-[20px] ${streak > 0 ? "text-white" : "text-tertiary"}`}
            style={{ fontVariationSettings: `"FILL" 1` }}
          >
            local_fire_department
          </span>
          <span className={`font-label-lg ${streak > 0 ? "text-white font-extrabold tracking-wide" : "text-on-tertiary-fixed-variant"}`}>
            {streak}
          </span>
        </div>
      </div>
    </header>
    </>
  );
}
