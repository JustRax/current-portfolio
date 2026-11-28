"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

const INTERACTIVE = "a, button, input, textarea, select, summary, [role='button']";

/**
 * Subtle trailing ring that follows the pointer. It is an overlay only: the native cursor
 * stays visible, keyboard focus is untouched, and the ring is never rendered on touch
 * devices or when the visitor prefers reduced motion.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = finePointer && !reducedMotion;
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    let scale = 1;
    let frame = 0;

    function onMove(event: PointerEvent) {
      targetX = event.clientX;
      targetY = event.clientY;
      const hovering =
        event.target instanceof Element && event.target.closest(INTERACTIVE) !== null;
      scale = hovering ? 1.6 : 1;
    }

    function tick() {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      if (ring) {
        ring.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0) scale(${scale})`;
      }
      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 size-8 rounded-full border border-primary/70 transition-[border-color] duration-200"
    />
  );
}
