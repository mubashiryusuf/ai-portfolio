import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills">
      <div className="container-page">
        <div className="border-t border-line">
          {skillGroups.map(({ name, skills }) => (
            <Reveal
              key={name}
              className="grid gap-4 border-b border-line py-7 md:grid-cols-[14rem_1fr] md:gap-8"
            >
              <h3 className="text-2xl sm:text-3xl">{name}</h3>
              <ul data-stagger className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className={`reveal tag skill-tag px-4 py-2 text-base ${name === "AI" ? "border-accent/40 bg-accent/8" : ""}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
