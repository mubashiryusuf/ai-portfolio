import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { education, experience } from "@/data/experience";
import { ui } from "@/data/ui";
import { CareerPath } from "./CareerPath";
import { Timeline } from "./Timeline";

export function Experience() {
  return (
    <Section id="experience">
      <div className="container-page">
        <Timeline>
          <ol className="space-y-14">
            {experience.map(({ role, company, period, current, points, stages }) => (
              <li key={`${role}-${period}`} data-timeline-item className="relative">
                <span
                  aria-hidden="true"
                  className={`timeline-dot absolute -left-9 top-2 size-[15px] rounded-full border-2 sm:-left-14 ${
                    current
                      ? "border-accent bg-accent shadow-[0_0_20px_var(--accent)]"
                      : "border-accent-3 bg-bg"
                  }`}
                />
                <Reveal
                  className={stages ? "" : "grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.1fr]"}
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl">{role}</h3>
                    <p className="mt-2 text-lg">{company}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
                      {period}
                      {current && (
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-sans text-xs font-semibold text-bg">
                          {ui.current}
                        </span>
                      )}
                    </p>
                  </div>
                  {points && (
                    <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent-3 lg:pt-1">
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {stages && <CareerPath stages={stages} />}
                </Reveal>
              </li>
            ))}
          </ol>
        </Timeline>

        <Reveal className="mt-20">
          <h3 className="mb-6 text-2xl sm:text-3xl">{ui.education}</h3>
          <ul className="glass divide-y divide-line px-6 sm:px-8">
            {education.map(({ title, school, period, note }) => (
              <li
                key={title}
                className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_1.4fr_auto] sm:items-baseline"
              >
                <p className="font-display text-lg font-semibold">{title}</p>
                <p className="text-muted">
                  {school}
                  {note && <span className="block text-text">{note}</span>}
                </p>
                <p className="font-mono text-sm text-muted">{period}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
