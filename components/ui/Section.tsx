import { getSection, type SectionId } from "@/data/ui";
import { Reveal } from "./Reveal";
import { SplitWords } from "./SplitWords";

type Props = { id: SectionId; children: React.ReactNode };

export function Section({ id, children }: Props) {
  const { number, label, heading } = getSection(id);
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="page-section py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mb-4">
          <p className="font-mono text-sm uppercase text-accent-3" aria-hidden="true">
            {`// ${number} — ${label}`}
          </p>
        </Reveal>
        <h2
          id={`${id}-heading`}
          className="mb-10 text-[clamp(2.5rem,6.4vw,5rem)] leading-none tracking-[-0.045em] md:mb-16"
        >
          <SplitWords text={heading} />
        </h2>
      </div>
      {children}
    </section>
  );
}
