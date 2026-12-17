import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Icon from "./Icon";
import { about } from "../data/site";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeader eyebrow="About me" title="I like building things people" accent="enjoy using" />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <Reveal>
            <div className="space-y-4 text-[0.97rem] leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div key={fact.label} className="fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {about.focus.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="card card-hover h-full p-6">
                  <span className="icon-tile">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-fg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
