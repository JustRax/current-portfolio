"use client";

import { useEffect, useRef, type ComponentType, type SVGProps } from "react";
import {
  CheckIcon,
  MonitorIcon,
  MoonIcon,
  SettingsIcon,
  SparklesIcon,
  SunIcon,
  TypeIcon,
} from "@/components/ui/icons";
import { usePreferences } from "@/hooks/use-preferences";
import { updatePreferences, type FontSize, type ThemeChoice } from "@/lib/preferences";
import { cn } from "@/utils/cn";

const themes: {
  value: ThemeChoice;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  { value: "system", label: "System", Icon: MonitorIcon },
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
];

const sizes: { value: FontSize; label: string; sample: string }[] = [
  { value: "compact", label: "Compact", sample: "A−" },
  { value: "default", label: "Default", sample: "A" },
  { value: "large", label: "Large", sample: "A+" },
];

/** Display settings: theme, reading size, motion, and the cursor accent. */
export function SettingsMenu() {
  const preferences = usePreferences();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const details = detailsRef.current;
      if (!details?.open) return;
      if (event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <details ref={detailsRef} className="dropdown dropdown-top">
      <summary className="btn btn-ghost btn-sm gap-2" aria-label="Display settings">
        <SettingsIcon className="size-4" />
        <span>Display</span>
      </summary>
      <div className="border-base-300 bg-base-100 rounded-box mb-2 max-h-[min(70dvh,26rem)] w-64 overflow-y-auto border p-4 shadow-xl">
        <p className="text-sm font-semibold">Display settings</p>
        <p className="text-base-content/65 mt-1 text-xs">
          Adjust how the portfolio reads. Your choices are saved on this device.
        </p>

        <fieldset className="mt-4">
          <legend className="text-base-content/70 font-mono text-[11px] tracking-wide uppercase">
            Theme
          </legend>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {themes.map(({ value, label, Icon }) => {
              const selected = preferences.theme === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updatePreferences({ theme: value })}
                  className={cn(
                    "rounded-field flex flex-col items-center gap-1 border py-2 text-xs transition-colors",
                    selected
                      ? "border-primary bg-primary/10 text-base-content"
                      : "border-base-300 text-base-content/70 hover:border-primary/50",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-base-content/70 flex items-center gap-1.5 font-mono text-[11px] tracking-wide uppercase">
            <TypeIcon className="size-3.5" />
            Text size
          </legend>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {sizes.map(({ value, label, sample }) => {
              const selected = preferences.fontSize === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updatePreferences({ fontSize: value })}
                  className={cn(
                    "rounded-field border px-1 py-1.5 text-center transition-colors",
                    selected
                      ? "border-primary bg-primary/10"
                      : "border-base-300 text-base-content/70 hover:border-primary/50",
                  )}
                >
                  <span aria-hidden="true" className="block text-sm font-semibold">
                    {sample}
                  </span>
                  <span className="block text-[10px]">{label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <ul className="border-base-300 mt-4 space-y-1 border-t pt-3">
          <li className="flex items-center justify-between gap-3 py-1">
            <span className="flex items-center gap-2 text-sm">
              <SparklesIcon className="text-primary size-4" />
              Reduce motion
            </span>
            <input
              type="checkbox"
              className="toggle toggle-sm"
              aria-label="Reduce motion"
              checked={preferences.reducedMotion}
              onChange={(event) => updatePreferences({ reducedMotion: event.target.checked })}
            />
          </li>
          <li className="flex items-center justify-between gap-3 py-1">
            <span className="flex items-center gap-2 text-sm">
              <CursorGlyph />
              Cursor accent
            </span>
            <input
              type="checkbox"
              className="toggle toggle-sm"
              aria-label="Show cursor accent"
              checked={preferences.cursor}
              onChange={(event) => updatePreferences({ cursor: event.target.checked })}
            />
          </li>
        </ul>

        <p className="text-base-content/55 mt-3 flex items-center gap-1.5 text-[11px]">
          <CheckIcon className="size-3.5" />
          Applies to every section on this device.
        </p>
      </div>
    </details>
  );
}

function CursorGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="text-primary size-4"
    >
      <path d="m5 3 14 7-6 2-2 6z" strokeLinejoin="round" />
    </svg>
  );
}
