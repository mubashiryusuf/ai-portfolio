import { ExternalLink } from "@/components/ui/ExternalLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile, publishedRecommendations } from "@/data/profile";
import { ui } from "@/data/ui";

/** Hidden until at least one quote is filled in (see data/profile.ts). */
export function Recommendations() {
  if (publishedRecommendations.length === 0) return null;
  return (
    <Section id="recommendations">
      <div className="container-page">
        <div className="grid gap-4 md:grid-cols-2">
          {publishedRecommendations.map(({ name, role, quote }) => (
            <Reveal key={name}>
              <figure className="glass flex h-full flex-col justify-between gap-8 p-7 sm:p-9">
                <blockquote className="text-lg leading-relaxed">“{quote}”</blockquote>
                <figcaption>
                  <span className="block font-display text-lg font-semibold">{name}</span>
                  <span className="text-muted">{role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <ExternalLink href={profile.linkedin} className="btn btn-ghost mt-8">
          {ui.readOnLinkedIn}
        </ExternalLink>
      </div>
    </Section>
  );
}
