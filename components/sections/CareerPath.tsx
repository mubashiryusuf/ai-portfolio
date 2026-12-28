import type { CareerStage } from "@/data/experience";
import { ui } from "@/data/ui";

/** Growth inside one job: a rising staircase on desktop, a stacked list on smaller screens. */
export function CareerPath({ stages }: { stages: CareerStage[] }) {
  return (
    <div className="mt-8">
      <h4 className="font-mono text-sm text-accent-3">{ui.careerPath}</h4>
      <ol
        className="career-path mt-5"
        style={{ "--steps": stages.length } as React.CSSProperties}
      >
        {stages.map(({ title, summary, skills, period }, i) => (
          <li
            key={title}
            className="career-step"
            style={{ "--step": i } as React.CSSProperties}
          >
            <span aria-hidden="true" className="font-mono text-sm text-accent-3">
              {String(i + 1).padStart(2, "0")}
            </span>
            {period && <p className="font-mono text-sm text-muted">{period}</p>}
            <h5 className="mt-1 font-display text-xl font-semibold leading-tight tracking-tight">
              {title}
            </h5>
            <p className="mt-2 text-muted">{summary}</p>
            <ul aria-label={`${title}: ${ui.stack}`} className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
