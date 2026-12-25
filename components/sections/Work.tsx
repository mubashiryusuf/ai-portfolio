import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { projects, type Project } from "@/data/projects";
import { ui } from "@/data/ui";
import { EarlierWork } from "./EarlierWork";

function Preview({ project, host }: { project: Project; host: string }) {
  const { screenshot } = project;
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-line px-4 py-2.5"
      >
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-3 truncate font-mono text-xs text-muted">{host}</span>
      </div>
      {screenshot ? (
        <div className="overflow-hidden">
          {/* Static export: next/image can't generate sizes here, so srcSet does it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-zoom
            src={screenshot.src}
            srcSet={`${screenshot.srcSmall} 720w, ${screenshot.src} 1440w`}
            sizes="(min-width: 1024px) 660px, 90vw"
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            alt={screenshot.alt}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="grid aspect-[16/10] place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,.35),transparent_60%)] p-6 text-center font-display text-3xl font-semibold"
        >
          {project.name}
        </div>
      )}
    </div>
  );
}

export function Work() {
  return (
    <Section id="work">
      {/* On desktop each card sticks while the next one slides over it. */}
      <div className="container-page space-y-6 md:space-y-10">
        {projects.map((project, i) => (
          <div key={project.slug} data-stack-card className="stack-card">
            <SpotlightCard tilt={0} className="project-card overflow-hidden p-5 sm:p-8 lg:p-10">
              <article
                className={`grid items-center gap-8 lg:gap-12 ${i % 2 ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]"}`}
              >
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <Preview project={project} host={new URL(project.url).host} />
                </div>
                <div>
                  <h3 className="text-3xl sm:text-5xl">{project.name}</h3>
                  <p className="mt-3 text-lg text-accent-3">{project.tagline}</p>
                  <p className="mt-5 text-muted">{project.description}</p>
                  <ul aria-label={ui.stack} className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <ExternalLink href={project.url} className="btn btn-ghost mt-8 max-w-full">
                    <span className="truncate">
                      {ui.visit} {project.name}
                    </span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                  </ExternalLink>
                </div>
              </article>
            </SpotlightCard>
          </div>
        ))}
      </div>
      <EarlierWork />
    </Section>
  );
}
