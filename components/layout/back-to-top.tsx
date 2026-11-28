"use client";

import { ArrowUpIcon } from "@/components/ui/icons";
import { useScrollThreshold } from "@/hooks/use-scroll-threshold";

/** Floating back-to-top button, shown after the visitor scrolls down. */
export function BackToTop() {
  const visible = useScrollThreshold(600);
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="btn btn-primary btn-circle fixed right-4 bottom-4 z-40 shadow-lg sm:right-6 sm:bottom-6"
    >
      <ArrowUpIcon className="size-5" />
      <span className="sr-only">Back to top</span>
    </button>
  );
}
