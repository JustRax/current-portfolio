"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { navSections } from "@/config/sections";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/utils/cn";

const navIds = navSections.map((section) => section.id);

function NavigationLinks({ active, onSelect }: { active: string | null; onSelect?: () => void }) {
  return (
    <nav aria-label="Primary">
      <ul>
        {navSections.map((section, index) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              onClick={onSelect}
              className={cn(
                "group border-base-300 relative flex items-center gap-4 border-t py-4 pr-1 pl-3 transition-colors",
                active === section.id
                  ? "text-base-content font-semibold"
                  : "text-base-content/70 hover:text-base-content",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "bg-base-content absolute inset-y-2 left-0 w-0.5 rounded-full transition-opacity",
                  active === section.id ? "opacity-100" : "opacity-0",
                )}
              />
              <span className="text-base-content/55 font-mono text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-base">{section.label}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className={cn(
                  "size-5 transition-all",
                  active === section.id
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                )}
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navIds);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function onBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  return (
    <>
      <aside
        aria-label="Site navigation"
        className="dithered-surface bg-base-100 border-base-300 fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r md:flex"
      >
        <div className="border-base-300 border-b px-6 py-6">
          <a href="#top" className="text-base font-semibold tracking-tight">
            {siteConfig.name}
          </a>
        </div>
        <div className="px-6 pt-8">
          <p className="text-primary font-mono text-xs tracking-[0.18em] uppercase">Navigation</p>
          <p className="text-base-content/60 mt-2 font-mono text-xs">
            {String(navSections.length).padStart(2, "0")} sections
          </p>
        </div>
        <div className="mt-5 flex-1 overflow-y-auto px-6">
          <NavigationLinks active={active} />
        </div>
        <div className="border-base-300 flex items-center gap-3 border-t px-6 py-4">
          <ThemeToggle />
          <span className="text-base-content/65 text-sm">Appearance</span>
        </div>
      </aside>

      <header className="border-base-300 bg-base-100/90 sticky top-0 z-30 border-b backdrop-blur md:hidden">
        <div className="flex h-16 items-center justify-between gap-4 px-4">
          <a href="#top" className="text-sm font-semibold tracking-tight">
            {siteConfig.name}
          </a>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="btn btn-ghost btn-square btn-sm"
              aria-expanded={open}
              aria-controls="mobile-primary-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close navigation panel"
            className="fixed inset-0 z-40 cursor-default bg-black/35 md:hidden"
            onClick={() => {
              setOpen(false);
              menuButtonRef.current?.focus();
            }}
          />
          <aside
            id="mobile-primary-menu"
            aria-label="Navigation menu"
            className="dithered-surface bg-base-100 border-base-300 fixed inset-y-0 left-0 z-50 flex w-80 max-w-[calc(100vw-3rem)] [animation:nav-drawer-in_180ms_ease-out] flex-col border-r shadow-xl md:hidden"
          >
            <div className="border-base-300 flex items-center justify-between border-b px-5 py-5">
              <a
                href="#top"
                className="text-sm font-semibold tracking-tight"
                onClick={() => setOpen(false)}
              >
                {siteConfig.name}
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-square btn-sm"
                aria-label="Close navigation menu"
                onClick={() => {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
            <div className="px-5 pt-7">
              <p className="text-primary font-mono text-xs tracking-[0.18em] uppercase">
                Navigation
              </p>
              <p className="text-base-content/60 mt-2 font-mono text-xs">
                {String(navSections.length).padStart(2, "0")} sections
              </p>
            </div>
            <div className="mt-5 flex-1 overflow-y-auto px-5">
              <NavigationLinks
                active={active}
                onSelect={() => {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                }}
              />
            </div>
            <div className="border-base-300 flex items-center gap-3 border-t px-5 py-4">
              <ThemeToggle />
              <span className="text-base-content/65 text-sm">Appearance</span>
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}
