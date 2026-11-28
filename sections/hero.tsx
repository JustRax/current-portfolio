import Image from "next/image";
import { Container } from "@/components/ui/container";
import { DownloadIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";
import { ViewfinderFrame } from "@/components/ui/viewfinder-frame";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="dithered-surface scroll-mt-20 py-12 md:py-20"
    >
      <Container className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <p className="border-base-300 bg-base-200 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="bg-primary absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping" />
              <span className="bg-primary relative inline-flex size-2 rounded-full" />
            </span>
            {profile.availability}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="text-primary mt-4 font-mono text-base sm:text-lg">{profile.title}</p>
          <p className="text-base-content/80 mt-6 max-w-xl text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className="btn btn-primary"
            >
              <DownloadIcon className="size-4" />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <SocialLinks className="mt-6" />
        </div>

        <div className="mx-auto w-full max-w-56 md:max-w-64">
          <ViewfinderFrame caption={profile.image.isPlaceholder ? "Photo placeholder" : undefined}>
            <div className="dithered-photo">
              <Image
                src={profile.image.src}
                alt={profile.image.alt}
                width={640}
                height={800}
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="h-auto w-full object-cover contrast-110 grayscale"
              />
            </div>
          </ViewfinderFrame>
        </div>
      </Container>
    </section>
  );
}
