"use client";

import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { updatePreferences } from "@/lib/preferences";

/**
 * Quick light/dark switch. The full display options live in SettingsMenu.
 * Icons and labels are switched with CSS (`dark:` variant), so markup stays stable.
 */
export function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    updatePreferences({ theme: next });
  }

  return (
    <button type="button" onClick={toggle} className="btn btn-ghost btn-square btn-sm">
      <SunIcon className="hidden size-5 dark:block" />
      <MoonIcon className="size-5 dark:hidden" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
