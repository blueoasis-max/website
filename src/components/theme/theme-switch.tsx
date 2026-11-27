"use client";

import { setThemePref, useThemePref } from "@/lib/use-theme";
import type { ThemePref } from "@/lib/theme";

const OPTIONS: { value: ThemePref; label: string; icon: React.ReactNode }[] = [
  {
    value: "auto",
    label: "Auto (Lagos time)",
    icon: (
      <>
        <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 2.5a5.5 5.5 0 0 1 0 11z" />
      </>
    ),
  },
  {
    value: "light",
    label: "Light",
    icon: (
      <>
        <circle cx="8" cy="8" r="3" />
        <path
          d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    value: "dark",
    label: "Dark",
    icon: <path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" />,
  },
];

/** Auto (follows Lagos time) / Light / Dark. Remembered on this device. */
export function ThemeSwitch({ className = "" }: { className?: string }) {
  const pref = useThemePref();
  return (
    <fieldset className={`flex items-center rounded-brand border border-current/25 p-0.5 ${className}`}>
      <legend className="sr-only">Colour theme</legend>
      {OPTIONS.map((o) => (
        <label
          key={o.value}
          title={o.label}
          className="grid size-10 cursor-pointer place-items-center rounded-[6px] has-checked:bg-current/15 has-focus-visible:outline-3 has-focus-visible:outline-offset-1 has-focus-visible:outline-[var(--focus-ring)]"
        >
          <input
            type="radio"
            name="theme-pref"
            value={o.value}
            checked={pref === o.value}
            onChange={() => setThemePref(o.value)}
            className="sr-only"
          />
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor">
            {o.icon}
          </svg>
          <span className="sr-only">{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
