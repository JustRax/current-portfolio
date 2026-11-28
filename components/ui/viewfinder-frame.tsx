import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

const corner = "pointer-events-none absolute size-6 border-primary";

/**
 * Photography-inspired framing: corner brackets like a camera viewfinder.
 * The brackets are purely decorative (aria-hidden).
 */
export function ViewfinderFrame({
  children,
  caption,
  className,
}: {
  children: ReactNode;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("relative p-3", className)}>
      <span aria-hidden="true" className={cn(corner, "top-0 left-0 border-t-2 border-l-2")} />
      <span aria-hidden="true" className={cn(corner, "top-0 right-0 border-t-2 border-r-2")} />
      <span aria-hidden="true" className={cn(corner, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span aria-hidden="true" className={cn(corner, "right-0 bottom-0 border-r-2 border-b-2")} />
      <div className="overflow-hidden rounded-sm">{children}</div>
      {caption ? (
        <figcaption
          aria-hidden="true"
          className="mt-3 font-mono text-xs tracking-widest text-base-content/60 uppercase"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
