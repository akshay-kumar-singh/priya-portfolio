import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { impact } from "../data/experience";

export default function Impact() {
  return (
    <section id="impact" className="section">
      <div className="shell">
        <SectionHeader
          eyebrow="Impact"
          title="Small changes,"
          accent="real results"
          description="What changed on the production apps I worked on, and how I did it."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {impact.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.06}>
              <article className="card card-hover h-full p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <p className="impact-value">{item.value}</p>
                  <span className="chip">{item.where}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-fg">{item.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.how}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
