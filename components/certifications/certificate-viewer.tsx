"use client";

import Image from "next/image";
import { useRef } from "react";
import { AwardIcon, CloseIcon } from "@/components/ui/icons";

/**
 * Centered certificate dialog. The native <dialog> is centered by `m-auto`: Tailwind's
 * reset removes the UA margin, which is what pushed it off-center before.
 */
export function CertificateViewer({
  id,
  title,
  issuer,
  year,
  image,
}: {
  id: string;
  title: string;
  issuer: string;
  year: number;
  image: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-outline btn-sm mt-4 gap-2"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <AwardIcon className="size-4" />
        View certificate
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`certificate-${id}-title`}
        className="border-base-300 bg-base-100 rounded-box m-auto max-h-[90dvh] w-[min(92vw,60rem)] max-w-none overflow-hidden border p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="border-base-300 flex items-center justify-between gap-4 border-b px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="border-base-300 bg-base-200 text-primary rounded-field flex size-9 shrink-0 items-center justify-center border">
              <AwardIcon className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 id={`certificate-${id}-title`} className="truncate font-semibold">
                {title}
              </h2>
              <p className="text-base-content/65 text-xs">
                {issuer} · {year}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-square btn-sm"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close certificate"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        {/* Hug the certificate on phones; use a taller fixed stage from sm upward. */}
        <div className="bg-base-200 relative aspect-[4/3] max-h-[70dvh] w-full sm:aspect-auto sm:h-[min(70dvh,42rem)]">
          <Image
            src={image}
            alt={`${title} certificate from ${issuer}`}
            fill
            sizes="(min-width: 1024px) 60rem, 92vw"
            className="object-contain p-3"
          />
        </div>

        <div className="border-base-300 flex items-center justify-between gap-3 border-t px-4 py-2.5">
          <p className="text-base-content/60 font-mono text-[11px] tracking-wide uppercase">
            Certificate preview
          </p>
          <a
            href={image}
            target="_blank"
            rel="noopener noreferrer"
            className="link link-hover text-sm"
          >
            Open full image
            <span className="sr-only"> for {title} (opens in a new tab)</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
