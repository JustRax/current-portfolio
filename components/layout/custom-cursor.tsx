"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePreferences } from "@/hooks/use-preferences";

const INTERACTIVE = "a, button, input, textarea, select, summary, [role='button']";

/**
 * Viewfinder-style pointer accent: a small dot plus four corner brackets that trail
 * the pointer and open into a diamond over links and buttons. It is an overlay only:
 * the native cursor stays visible, keyboard focus is untouched, and it is disabled on
 * touch devices, with reduced motion, or from the display settings.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const systemReduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const preferences = usePreferences();
  const enabled = finePointer && !systemReduced && !preferences.reducedMotion && preferences.cursor;

  const dotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current?.querySelector<HTMLElement>(".cursor-dot");
    const frame = frameRef.current?.querySelector<HTMLElement>(".cursor-frame");
    const dotWrap = dotRef.current;
    const frameWrap = frameRef.current;
    if (!dot || !frame || !dotWrap || !frameWrap) return;

    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    let frameId = 0;

    function setActive(active: boolean) {
      const value = String(active);
      // Compare against the DOM, not a ref: React can re-render these nodes and clear
      // an attribute we set outside its control, which previously left the state stuck.
      if (frame!.getAttribute("data-active") !== value) {
        frame!.setAttribute("data-active", value);
      }
      if (dot!.getAttribute("data-active") !== value) {
        dot!.setAttribute("data-active", value);
      }
    }

    function onMove(event: PointerEvent) {
      targetX = event.clientX;
      targetY = event.clientY;
      dotWrap!.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
      dotWrap!.style.opacity = "1";
      frameWrap!.style.opacity = "1";
      setActive(event.target instanceof Element && event.target.closest(INTERACTIVE) !== null);
    }

    function onLeave() {
      dotWrap!.style.opacity = "0";
      frameWrap!.style.opacity = "0";
      setActive(false);
    }

    function tick() {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      frameWrap!.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0)`;
      frameId = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-[60] opacity-0"
      >
        {/* data-active is written directly by the pointer loop, so React re-renders
            (theme or settings changes) cannot reset it mid-hover. */}
        <span className="cursor-dot bg-primary block size-1.5 rounded-full" />
      </div>
      <div
        ref={frameRef}
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-[60] size-10 opacity-0"
      >
        <div className="cursor-frame relative size-10">
          <span className="cursor-bracket border-primary top-0 left-0 border-t border-l" />
          <span className="cursor-bracket border-primary top-0 right-0 border-t border-r" />
          <span className="cursor-bracket border-primary bottom-0 left-0 border-b border-l" />
          <span className="cursor-bracket border-primary right-0 bottom-0 border-r border-b" />
        </div>
      </div>
    </>
  );
}
