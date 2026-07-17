"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", icon: "home", label: "Start" },
  { href: "/journal", icon: "calendar_today", label: "Journal" },
  { href: "/log", icon: "add", label: "Neu" },
  { href: "/analyse", icon: "insights", label: "Analyse" },
  { href: "/wissenpfad", icon: "menu_book", label: "Wissenpfad" },
];

const NavItem = ({
  href,
  icon,
  label,
  isActive,
}: {
  href: string;
  icon: string;
  label: string;
  isActive: boolean;
}) => {
  return (
    <Link
      href={href}
      className={`relative flex flex-col items-center justify-center transition-all duration-300 ${isActive ? "text-primary -translate-y-1.5" : "text-on-surface-variant hover:text-primary"}`}
      style={{ width: "64px" }}
    >
      <div 
        className={`absolute -top-1 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#8ac590] transition-all duration-300 ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} 
      />
      
      <span
        className={`material-symbols-outlined transition-all duration-300 ${isActive ? 'text-[28px] drop-shadow-sm' : 'text-[24px]'}`}
        style={{ fontVariationSettings: isActive ? `"FILL" 1` : `"FILL" 0` }}
      >
        {icon}
      </span>
      <span className={`text-[10px] font-bold tracking-wide transition-all duration-300 mt-1 ${isActive ? 'opacity-100 scale-100' : 'opacity-70 scale-95'}`}>
        {label}
      </span>
    </Link>
  );
};

export default function BottomNavBar() {
  const pathname = usePathname();
  const [isAddMenuOpen, setAddMenuOpen] = useState(false);

  return (
    <>
      {/* Backdrop to close menu on outside click */}
      {isAddMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/10 transition-opacity"
          onClick={() => setAddMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Professional Circular Action Menu */}
      {isAddMenuOpen && (
        <div className="fixed bottom-[110px] left-1/2 z-50 flex w-full max-w-[440px] -translate-x-1/2 items-center justify-center gap-8 px-5 animate-in slide-in-from-bottom-4 fade-in duration-200">
          <Link
            href="/log/meal"
            className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-on-surface shadow-2xl border border-secondary/10 transition-transform active:scale-95 hover:scale-105"
            onClick={() => setAddMenuOpen(false)}
          >
            <span className="material-symbols-outlined text-[#78CDFB]" style={{ fontSize: "32px", fontVariationSettings: `"FILL" 1` }}>restaurant</span>
            <span className="text-[12px] font-bold mt-1">Mahlzeit</span>
          </Link>
          
          <Link
            href="/log/symptom"
            className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-on-surface shadow-2xl border border-secondary/10 transition-transform active:scale-95 hover:scale-105"
            onClick={() => setAddMenuOpen(false)}
          >
            <span className="material-symbols-outlined text-[#4B202C]" style={{ fontSize: "32px", fontVariationSettings: `"FILL" 1` }}>health_and_safety</span>
            <span className="text-[12px] font-bold mt-1">Symptome</span>
          </Link>
        </div>
      )}

      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[400px] bg-[#eef3ee] shadow-sm rounded-full border border-secondary/10">
        <nav className="flex w-full items-center justify-between px-6 py-3">
          {navItems.map((item) => {
            if (item.href === "/log") {
              // Special handling for the floating "Add" button
              return (
                <div key={item.href} className="relative flex flex-col items-center justify-center" style={{ width: "64px" }}>
                  <button
                    onClick={() => setAddMenuOpen(!isAddMenuOpen)}
                    className="absolute -top-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform active:scale-95 hover:scale-105 border-4 border-[#eef3ee]"
                  >
                    <span className="material-symbols-outlined text-[32px] transition-transform duration-300" style={{ transform: isAddMenuOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                      {item.icon}
                    </span>
                  </button>
                  <span className="text-[11px] font-bold tracking-wide text-on-surface-variant mt-7">{item.label}</span>
                </div>
              );
            }
            // Default NavItem for all other buttons
            return (
              <NavItem
                key={item.href}
                {...item}
                isActive={pathname === item.href}
              />
            );
          })}
        </nav>
      </footer>
    </>
  );
}
