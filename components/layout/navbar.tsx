"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { navSections } from "@/config/sections";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrollThreshold } from "@/hooks/use-scroll-threshold";
import { cn } from "@/utils/cn";

const navIds = navSections.map((section) => section.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navIds);
  const scrolled = useScrollThreshold(8);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape and return focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors",
        scrolled
          ? "border-base-300 bg-base-100/90 backdrop-blur"
          : "border-base-300/70 bg-base-100/85 backdrop-blur",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="text-sm font-semibold tracking-tight sm:text-base">
          {siteConfig.name}
        </a>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="btn btn-ghost btn-square btn-sm"
            aria-expanded={open}
            aria-controls="primary-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close navigation panel"
            className="fixed inset-x-0 top-16 bottom-0 z-20 cursor-default bg-black/35"
            onClick={() => setOpen(false)}
          />
          <aside
            id="primary-menu"
            aria-labelledby="primary-menu-title"
            className="dithered-surface border-base-300 bg-base-100 fixed inset-y-16 left-0 z-30 w-80 max-w-[calc(100vw-1rem)] overflow-y-auto border-r shadow-xl"
          >
            <Container className="relative py-8">
              <p className="text-primary font-mono text-xs tracking-[0.18em] uppercase">
                Navigation
              </p>
              <h2 id="primary-menu-title" className="mt-2 text-2xl font-semibold tracking-tight">
                Explore the site
              </h2>
              <p className="text-base-content/60 mt-1 font-mono text-xs">
                {String(navSections.length).padStart(2, "0")} sections
              </p>
              <nav aria-label="Primary" className="mt-7">
                <ul>
                  {navSections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        aria-current={active === section.id ? "location" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "group border-base-300 hover:text-primary flex items-center gap-4 border-t py-4 transition-colors",
                          active === section.id && "text-primary",
                        )}
                      >
                        <span className="text-base-content/55 font-mono text-xs">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-lg font-medium">{section.label}</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="size-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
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
            </Container>
          </aside>
        </>
      ) : null}
    </header>
  );
}
