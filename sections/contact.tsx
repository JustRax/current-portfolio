import { ContactForm } from "@/components/contact/contact-form";
import { MailIcon, MapPinIcon, MessengerIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { SocialLinks } from "@/components/ui/social-links";
import { siteConfig, enabledSocials } from "@/config/site";
import { profile } from "@/data/profile";

export function Contact() {
  const messenger = enabledSocials.find((social) => social.id === "messenger");

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      description="I'm looking for an OJT opportunity. If you have a placement, a question, or just want to say hello, send me a message."
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MailIcon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm text-base-content/75">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="link break-all">
                  {siteConfig.email}
                </a>
              </div>
            </li>
            {messenger ? (
              <li className="flex items-start gap-3">
                <MessengerIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-base-content/75">Messenger</p>
                  <a
                    href={messenger.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    m.me/qtdev404
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ) : null}
            <li className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm text-base-content/75">Location</p>
                <p>{profile.location}</p>
              </div>
            </li>
          </ul>

          <SocialLinks />
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
