"use client";

import { useSyncExternalStore } from "react";
import {
  defaultPreferences,
  getPreferences,
  subscribePreferences,
  type Preferences,
} from "@/lib/preferences";

/** Current display preferences. Stable between changes, and safe during server render. */
export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribePreferences, getPreferences, () => defaultPreferences);
}
