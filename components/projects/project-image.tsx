import Image from "next/image";
import { ImageIcon } from "@/components/ui/icons";

/**
 * Shows the project screenshot, or a clearly temporary placeholder when `src` is null.
 * Set a project's `image` in data/projects.json (e.g. "/images/projects/levictas.png").
 */
export function ProjectImage({
  src,
  alt,
  title,
  priority = false,
}: {
  src: string | null;
  alt: string;
  title: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`Placeholder: screenshot of ${title} coming soon`}
        className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-box border border-dashed border-base-300 bg-base-200 text-base-content/70"
      >
        <ImageIcon className="size-8" />
        <span className="font-mono text-xs tracking-wide uppercase">Screenshot coming soon</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-box border border-base-300 bg-base-200">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
