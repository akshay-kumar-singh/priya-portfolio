import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Icon from "./Icon";
import { experiences } from "../data/experience";
import { emphasize } from "../lib/emphasize";

export default function Experience() {
  return (
    <section id="experience" className="section section-tint">
      <div className="shell">
        <SectionHeader eyebrow="Experience" title="Where I've" accent="worked" />

        <ol className="timeline">
          {experiences.map((exp, i) => (
            <li key={exp.id} className="timeline-item">
              <span className={`timeline-dot${exp.current ? " is-current" : ""}`} aria-hidden="true" />
              <Reveal delay={i * 0.06}>
                <article className="card p-6 md:p-8">
                  <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-fg md:text-[1.35rem]">{exp.position}</h3>
                      <p className="mt-1 text-sm">
                        <span className="font-semibold text-accent">{exp.company}</span>
                        <span className="text-faint"> · {exp.context}</span>
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col sm:items-end">
                      <span className="date-chip">{exp.duration}</span>
                      <span className="chip">{exp.type}</span>
                    </div>
                  </header>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.93rem] leading-relaxed text-muted">
                        <span className="check" aria-hidden="true">
                          <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                        </span>
                        <span>{emphasize(point, "font-bold text-fg")}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech used">
                    {exp.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
