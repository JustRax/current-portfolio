"use client";

import { MoonIcon, SunIcon } from "@/components/ui/icons";

const STORAGE_KEY = "theme";

/**
 * Manual light/dark toggle. The choice is saved in localStorage and read by the inline
 * theme script on the next visit. Icons and the accessible label are switched with CSS
 * (`dark:` variant), so server and client markup always match.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode). The theme still changes for this visit.
    }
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
