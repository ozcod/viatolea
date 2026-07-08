"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface TopAppBarProps {
  streak: number;
}

export default function TopAppBar({ streak }: TopAppBarProps) {
  const router = useRouter();

  return (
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
  );
}
