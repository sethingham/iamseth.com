"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Add, remove, or reorder themes here — edit lib/themes.ts.
const themes = [
  {
    name: "system",
    label: "System",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path strokeLinecap="round" d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    name: "dark",
    label: "Dark mode",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
      </svg>
    ),
  },
  {
    name: "light",
    label: "Light mode",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
  {
    name: "rainy",
    label: "Rainy mode",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25" />
        <line strokeLinecap="round" x1="8" y1="19" x2="8" y2="21" />
        <line strokeLinecap="round" x1="12" y1="19" x2="12" y2="21" />
        <line strokeLinecap="round" x1="16" y1="19" x2="16" y2="21" />
      </svg>
    ),
  },
  {
    name: "purdue",
    label: "Purdue mode - Boiler Up!",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M4 2h11C18.866 2 22 5.134 22 9s-3.134 7-7 7H9v6H4V2zm5 4v6h6a3 3 0 000-6H9z" />
      </svg>
    ),
  },
  {
    name: "iu",
    label: "IU mode - Go Hoosiers!",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 290 340" fill="currentColor" aria-hidden="true">
        <path d="M88.2 0v25.6h19.9v188H70.2V71H88V45.3H0V71h19.9v165.2l32.3 33h55.9v38.1H88.2v33h93.4v-33h-19.9v-38.1h55.9l32.3-33V71h19.9V45.3h-88V71h17.8v142.6h-37.9v-188h19.9V0H88.2z" />
      </svg>
    ),
  },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-8 h-8" />;

  const index = themes.findIndex((t) => t.name === theme);
  const current = index !== -1 ? themes[index] : themes[0];
  const next = themes[(index + 1) % themes.length];

  return (
    <div className="relative group">
      <button
        onClick={() => setTheme(next.name)}
        aria-label={`${current.label} — click for ${next.label.toLowerCase()}`}
        className="p-1.5 rounded-md text-foreground/60 hover:text-foreground hover:bg-foreground/8 transition-colors cursor-pointer"
      >
        {current.icon}
      </button>
      <div className="pointer-events-none absolute top-full right-0 mt-2 px-2 py-1 rounded text-xs font-medium bg-foreground text-background whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        {current.label}
      </div>
    </div>
  );
}
