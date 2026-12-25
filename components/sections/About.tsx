import { Bot, MapPin, MonitorSmartphone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { about } from "@/data/profile";

export function About() {
  const { facts, body } = about;
  const card = "flex h-full min-h-40 flex-col justify-between gap-6 p-5 sm:p-6";
  const label = "font-display text-xl font-semibold leading-tight tracking-tight sm:text-2xl";

  return (
    <Section id="about">
      <div className="container-page">
        <p
          data-scroll-words
          className="max-w-[62rem] font-display text-[clamp(1.4rem,2.9vw,2.35rem)] font-medium leading-[1.35] tracking-[-0.02em]"
        >
          {body.split(" ").map((word, i) => (
            <span key={i}>
              <span data-word>{word}</span>{" "}
            </span>
          ))}
        </p>

        <div className="mt-14 grid grid-cols-2 gap-4 md:mt-20 lg:grid-cols-4">
          <Reveal>
            <SpotlightCard className="fact-glow flex h-full min-h-40 items-end p-5 sm:p-6">
              <p
                data-count
                className="font-display text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                {facts.years}
              </p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className={card}>
              <MonitorSmartphone className="size-8 text-accent-3" strokeWidth={1.25} aria-hidden />
              <p className={label}>{facts.platforms}</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.16}>
            <SpotlightCard className={card}>
              <Bot className="size-8 text-accent" strokeWidth={1.25} aria-hidden />
              <p className={label}>{facts.ai}</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.24}>
            <SpotlightCard className={card}>
              <MapPin className="size-8 text-accent-3" strokeWidth={1.25} aria-hidden />
              <p className={label}>{facts.location}</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
