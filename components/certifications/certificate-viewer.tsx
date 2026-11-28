"use client";

import Image from "next/image";
import { useRef } from "react";
import { Eye } from "jiggicons-react";

export function CertificateViewer({
  id,
  title,
  image,
}: {
  id: string;
  title: string;
  image: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-outline btn-sm mt-4"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Eye size={16} animate="none" variant="outline" />
        View certificate
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`certificate-${id}-title`}
        className="rounded-box bg-base-100 text-base-content max-h-[90dvh] w-[min(90vw,64rem)] max-w-none overflow-hidden p-0 backdrop:bg-black/70"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="border-base-300 flex items-center justify-between gap-4 border-b px-4 py-3">
          <h2 id={`certificate-${id}-title`} className="font-semibold">
            {title}
          </h2>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
        <div className="bg-base-200 relative h-[70dvh] w-full">
          <Image
            src={image}
            alt={`${title} certificate`}
            fill
            sizes="(min-width: 1024px) 64rem, 90vw"
            className="object-contain"
          />
        </div>
      </dialog>
    </>
  );
}
