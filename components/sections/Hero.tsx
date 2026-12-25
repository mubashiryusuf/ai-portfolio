import { HeroOrb } from "@/components/three/HeroOrb";
import { OrbFallback } from "@/components/three/OrbFallback";
import { Magnetic } from "@/components/ui/Magnetic";
import { hero } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[min(100svh,62rem)] overflow-clip">
      <HeroOrb
        fallback={
          <div className="pointer-events-none absolute -right-40 top-16 size-[24rem] opacity-50 sm:-right-28 sm:size-[30rem] lg:right-[2%] lg:top-1/2 lg:size-[38rem] lg:-translate-y-1/2 lg:opacity-100">
            <OrbFallback />
          </div>
        }
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 -z-[1] size-[52rem] -translate-y-1/2"
        style={{
          background: "radial-gradient(closest-side, rgba(124,58,237,.38), transparent 80%)",
        }}
      />

      <div className="container-page pointer-events-none relative flex min-h-[min(100svh,62rem)] items-center pb-16 pt-32">
        <div className="pointer-events-auto max-w-[42rem]">
          <p className="hero-in glass-solid mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium">
            <span aria-hidden="true" className="live-dot size-2 rounded-full bg-accent" />
            {hero.availability}
          </p>
          <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.045em] lg:max-w-[5.6em]">
            {hero.headline.map(({ text, shape }, i) => (
              <span key={i}>
                <span className="headline-word pb-[0.12em]" data-shape-word={shape}>
                  <span style={{ "--i": i } as React.CSSProperties}>{text}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-muted sm:text-xl lg:max-xl:max-w-[25rem]">
            {hero.subtext}
          </p>
          <div
            className="hero-in mt-9 flex flex-wrap gap-3"
            style={{ "--delay": "350ms" } as React.CSSProperties}
          >
            <Magnetic>
              <a href="#work" className="btn btn-primary">
                {hero.primaryCta}
              </a>
            </Magnetic>
            <a href="#contact" className="btn btn-ghost">
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
