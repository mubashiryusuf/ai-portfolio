import { Download, MapPin } from "lucide-react";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <Section id="contact">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-display text-xl font-semibold tracking-tight text-accent-3 underline decoration-accent-3/40 underline-offset-8 transition-colors hover:decoration-accent-3 sm:text-2xl"
            >
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          <SocialLinks />
          <p className="flex items-center gap-2.5 text-muted">
            <MapPin className="size-4" aria-hidden />
            <span className="sr-only">{ui.location}: </span>
            {profile.location}
          </p>
          {profile.resume && (
            <a href={profile.resume} download className="btn btn-ghost">
              <Download className="size-4" aria-hidden />
              {ui.resume}
            </a>
          )}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="glass beam p-6 sm:p-9">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
