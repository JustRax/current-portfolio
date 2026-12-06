"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import { SettingsMenu } from "@/components/layout/settings-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  ActivityIcon,
  AwardIcon,
  BriefcaseIcon,
  CloseIcon,
  CodeIcon,
  FolderIcon,
  MailIcon,
  MenuIcon,
  UserIcon,
} from "@/components/ui/icons";
import { navSections } from "@/config/sections";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/utils/cn";

const navIds = navSections.map((section) => section.id);
// The hero has no nav entry, but tracking it keeps the active item empty at the top.
const trackedIds = ["hero", ...navIds];

const sectionIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  about: UserIcon,
  skills: CodeIcon,
  experience: BriefcaseIcon,
  certifications: AwardIcon,
  projects: FolderIcon,
  github: ActivityIcon,
  contact: MailIcon,
};

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

function NavigationLinks({
  active,
  onNavigate,
}: {
  active: string | null;
  onNavigate: (id: string) => void;
}) {
  return (
    <nav aria-label="Primary">
      <ul>
        {navSections.map((section, index) => {
          const Icon = sectionIcons[section.id] ?? CodeIcon;
          const current = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={current ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(section.id);
                }}
                className={cn(
                  "group border-base-300 relative flex items-center gap-3 border-t py-4 pr-1 pl-3 transition-colors",
                  current
                    ? "text-base-content font-semibold"
                    : "text-base-content/70 hover:text-base-content",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-base-content absolute inset-y-2 left-0 w-0.5 rounded-full transition-opacity",
                    current ? "opacity-100" : "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "rounded-field flex size-8 shrink-0 items-center justify-center border transition-colors",
                    current
                      ? "border-primary/60 bg-primary/10 text-primary"
                      : "border-base-300 text-base-content/60 group-hover:border-primary/40 group-hover:text-primary",
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="flex-1 text-base">{section.label}</span>
                <span className="text-base-content/45 font-mono text-[11px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={cn(
                    "size-4 transition-all",
                    current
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
          );
        })}
      </ul>
    </nav>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(trackedIds);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function navigateTo(id: string) {
    setOpen(false);
    // Wait for the drawer's scroll lock to be released before moving the page.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => scrollToSection(id));
    });
  }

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
        <div className="border-base-300 border-b px-6 py-5">
          <a href="#top" className="flex items-center gap-3 text-base font-semibold tracking-tight">
            <span
              aria-hidden="true"
              className="border-primary/50 bg-base-200 text-primary rounded-field flex size-9 items-center justify-center border font-mono text-sm"
            >
              MC
            </span>
            <span className="flex flex-col leading-tight">
              {siteConfig.name}
              <span className="text-base-content/55 font-mono text-[11px] font-normal">
                Portfolio
              </span>
            </span>
          </a>
        </div>
        <div className="px-6 pt-7">
          <p className="text-primary font-mono text-xs tracking-[0.18em] uppercase">Navigation</p>
          <p className="text-base-content/60 mt-2 font-mono text-xs">
            {String(navSections.length).padStart(2, "0")} sections
          </p>
        </div>
        <div className="mt-4 flex-1 overflow-y-auto px-6">
          <NavigationLinks active={active} onNavigate={navigateTo} />
        </div>
        <div className="border-base-300 flex items-center gap-1 border-t px-3 py-3">
          <ThemeToggle />
          <SettingsMenu />
        </div>
      </aside>

      <header className="border-base-300 bg-base-100/90 sticky top-0 z-30 border-b backdrop-blur md:hidden">
        <div className="flex h-16 items-center justify-between gap-4 px-4">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span
              aria-hidden="true"
              className="border-primary/50 bg-base-200 text-primary rounded-field flex size-8 items-center justify-center border font-mono text-xs"
            >
              MC
            </span>
            {siteConfig.name}
          </a>
          <div
            className={cn(
              "flex items-center gap-1 transition-opacity",
              // The drawer has its own close button; hide the header controls so a second
              // "X" does not show through the dimmed overlay.
              open && "invisible",
            )}
          >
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
            <div className="border-base-300 flex items-center justify-between border-b px-5 py-4">
              <a
                href="#top"
                className="flex items-center gap-2 text-sm font-semibold tracking-tight"
                onClick={() => setOpen(false)}
              >
                <span
                  aria-hidden="true"
                  className="border-primary/50 bg-base-200 text-primary rounded-field flex size-8 items-center justify-center border font-mono text-xs"
                >
                  MC
                </span>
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
            <div className="px-5 pt-6">
              <p className="text-primary font-mono text-xs tracking-[0.18em] uppercase">
                Navigation
              </p>
              <p className="text-base-content/60 mt-2 font-mono text-xs">
                {String(navSections.length).padStart(2, "0")} sections
              </p>
            </div>
            <div className="mt-3 flex-1 overflow-y-auto px-5">
              <NavigationLinks active={active} onNavigate={navigateTo} />
            </div>
            <div className="border-base-300 flex items-center gap-1 border-t px-3 py-3">
              <ThemeToggle />
              <SettingsMenu />
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}
