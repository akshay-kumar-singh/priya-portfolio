import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Icon from "./Icon";
import { education } from "../data/site";

export default function Education() {
  return (
    <section id="education" className="section section-tint">
      <div className="shell">
        <SectionHeader eyebrow="Education" title="Where I" accent="studied" />

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.06}>
              <article className="card card-hover flex h-full gap-4 p-6">
                <span className="icon-tile">
                  <Icon name="cap" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-fg">{item.degree}</h3>
                  <p className="mt-1 text-sm text-muted">{item.school}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="date-chip">{item.years}</span>
                    {item.score && <span className="chip">{item.score}</span>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
