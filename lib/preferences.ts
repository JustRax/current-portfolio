/**
 * Display preferences, saved per device and applied to <html> attributes so the
 * first paint is already correct (the bootstrap script in layout reads the same key).
 */
export type ThemeChoice = "system" | "light" | "dark";
export type FontSize = "compact" | "default" | "large";

export interface Preferences {
  theme: ThemeChoice;
  fontSize: FontSize;
  reducedMotion: boolean;
  cursor: boolean;
}

export const defaultPreferences: Preferences = {
  theme: "system",
  fontSize: "default",
  reducedMotion: false,
  cursor: true,
};

export const PREFERENCES_EVENT = "portfolio-preferences";
const STORAGE_KEY = "portfolio-preferences";
const LEGACY_THEME_KEY = "theme";

let cached: Preferences = defaultPreferences;
let loaded = false;

function isTheme(value: unknown): value is ThemeChoice {
  return value === "system" || value === "light" || value === "dark";
}

function isFontSize(value: unknown): value is FontSize {
  return value === "compact" || value === "default" || value === "large";
}

export function systemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getPreferences(): Preferences {
  if (typeof window === "undefined") return defaultPreferences;
  if (loaded) return cached;

  loaded = true;
  const next = { ...defaultPreferences };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Preferences>;
      if (isTheme(parsed.theme)) next.theme = parsed.theme;
      if (isFontSize(parsed.fontSize)) next.fontSize = parsed.fontSize;
      if (typeof parsed.reducedMotion === "boolean") next.reducedMotion = parsed.reducedMotion;
      if (typeof parsed.cursor === "boolean") next.cursor = parsed.cursor;
    } else {
      // Visitors from the older two-theme build keep their choice.
      const legacy = window.localStorage.getItem(LEGACY_THEME_KEY);
      if (legacy === "light" || legacy === "dark") next.theme = legacy;
    }
  } catch {
    // Storage can be unavailable (private mode); defaults still apply.
  }

  cached = next;
  return cached;
}

export function applyPreferences(preferences: Preferences) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = preferences.theme === "system" ? systemTheme() : preferences.theme;
  root.dataset.fontSize = preferences.fontSize;
  root.dataset.motion = preferences.reducedMotion ? "reduced" : "full";
  root.dataset.cursor = preferences.cursor ? "on" : "off";
}

export function updatePreferences(patch: Partial<Preferences>): Preferences {
  const next = { ...getPreferences(), ...patch };
  cached = next;
  loaded = true;
  applyPreferences(next);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // The change still applies for this visit.
  }

  window.dispatchEvent(new Event(PREFERENCES_EVENT));
  return next;
}

export function subscribePreferences(onChange: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function onSystemChange() {
    const preferences = getPreferences();
    if (preferences.theme === "system") applyPreferences(preferences);
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    loaded = false;
    cached = defaultPreferences;
    onChange();
  }

  window.addEventListener(PREFERENCES_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onSystemChange);

  return () => {
    window.removeEventListener(PREFERENCES_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSystemChange);
  };
}
