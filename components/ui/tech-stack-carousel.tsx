"use client";

import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { TechIcon } from "@/components/ui/tech-icon";

const technologies = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({ ...skill, id: `${category.id}-${skill.name}` })),
);

export function TechStackCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  return (
    <div
      role="region"
      aria-label="Technology stack"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
    >
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          className="btn btn-square btn-sm"
          aria-label={isPaused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
          aria-pressed={isPaused}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="m8 5 11 7-11 7V5Z"
                fill="currentColor"
                stroke="currentColor"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="M8 5h3v14H8zM15 5h3v14h-3z"
                fill="currentColor"
                stroke="currentColor"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
      <div className="overflow-hidden">
        <div
          className="tech-stack-marquee flex w-max"
          style={{ animationPlayState: isPaused || isInteracting ? "paused" : "running" }}
        >
          {[false, true].map((duplicate) => (
            <ul
              key={duplicate ? "duplicate-technologies" : "technologies"}
              aria-label={duplicate ? undefined : "Technologies"}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 gap-4 pe-4"
            >
              {technologies.map((technology, index) => (
                <li
                  key={`${duplicate ? "duplicate-" : ""}${technology.id}`}
                  className="rounded-box border-base-300 bg-base-200/40 flex size-24 shrink-0 items-center justify-center border"
                >
                  {duplicate ? (
                    <TechIcon icon={technology.icon} size={44} />
                  ) : (
                    <span
                      role="img"
                      aria-label={`${technology.name}, ${index + 1} of ${technologies.length}`}
                    >
                      <TechIcon icon={technology.icon} size={44} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
