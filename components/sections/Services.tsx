import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { services } from "@/data/profile";
import { ServiceScene } from "./ServiceScenes";

export function Services() {
  return (
    <Section id="services">
      <div className="container-page grid gap-4 sm:grid-cols-2 sm:gap-5">
        {services.map(({ icon, title, description }, i) => (
          <Reveal key={title} delay={(i % 2) * 0.1}>
            <SpotlightCard className="flex h-full flex-col overflow-hidden">
              <ServiceScene name={icon} />
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl sm:text-3xl">{title}</h3>
                <p className="mt-3 max-w-[27rem] text-muted">{description}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
