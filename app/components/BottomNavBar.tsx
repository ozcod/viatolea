"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/journey", icon: "auto_awesome", label: "Journey" },
  { href: "/log", icon: "add_circle", label: "Log" },
  { href: "/insights", icon: "insights", label: "Insights" },
  { href: "/profile", icon: "person", label: "Profile" },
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
  const activeClasses =
    "bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed-variant rounded-full px-4 py-1 bounce-effect scale-110";
  const inactiveClasses =
    "text-on-surface-variant dark:text-outline-variant px-4 py-1 hover:text-primary transition-colors";

  return (
    <Link
      href={href}
      className={`flex flex-col items-center justify-center ${isActive ? activeClasses : inactiveClasses}`}
    >
      <span
        className="material-symbols-outlined"
        style={{ fontVariationSettings: isActive ? `"FILL" 1` : "" }}
      >
        {icon}
      </span>
      <span className="font-label-sm text-label-sm">{label}</span>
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
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setAddMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating Action Menu */}
      {isAddMenuOpen && (
        <div className="fixed bottom-[100px] left-1/2 z-50 flex w-full -translate-x-1/2 items-center justify-center gap-8 px-margin-mobile">
          <Link
            href="/log/meal"
            className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-full bg-surface-container-high text-on-surface shadow-lg transition-transform hover:scale-105"
            onClick={() => setAddMenuOpen(false)}
          >
            <span className="material-symbols-outlined">restaurant</span>
            <span className="font-label-md">Meal</span>
          </Link>
          <Link
            href="/log/symptom"
            className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-full bg-surface-container-high text-on-surface shadow-lg transition-transform hover:scale-105"
            onClick={() => setAddMenuOpen(false)}
          >
            <span className="material-symbols-outlined">sick</span>
            <span className="font-label-md">Symptom</span>
          </Link>
        </div>
      )}

      <footer className="fixed bottom-0 left-0 right-0 z-50 w-full bg-surface-container-lowest shadow-lg dark:bg-inverse-surface rounded-t-xl">
        <nav className="mx-auto flex max-w-md items-center justify-around px-margin-mobile py-4">
          {navItems.map((item) => {
            if (item.href === "/log") {
              // Special handling for the "Log" button
              return (
                <button
                  key={item.href}
                  onClick={() => setAddMenuOpen(!isAddMenuOpen)}
                  className={`flex flex-col items-center justify-center rounded-full px-4 py-1 transition-all duration-300 ${
                    isAddMenuOpen
                      ? "scale-110 bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-primary dark:text-outline-variant"
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {isAddMenuOpen ? "close" : item.icon}
                  </span>
                  <span className="font-label-sm text-label-sm">
                    {item.label}
                  </span>
                </button>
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
