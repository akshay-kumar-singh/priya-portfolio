import Image from "next/image";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { site } from "../data/site";

const socials = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "Email", href: site.email ? `mailto:${site.email}` : "", icon: "mail" },
].filter((s) => s.href);

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-40">
      <div className="hero-grid" aria-hidden="true" />

      <div className="shell relative text-center">
        <Reveal>
          <div className="avatar mx-auto">
            <div className="avatar-ring">
              <div className="avatar-img">
                <Image
                  src={site.photo}
                  alt={`Profile picture of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 768px) 200px, 168px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              Open to opportunities
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mt-10 text-sm font-semibold text-muted">
            {site.role}
            <span className="mx-2 text-faint">·</span>
            {site.location}
          </p>
          <h1 className="hero-title mt-3">
            Hi, I&apos;m {site.name}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-display text-xl font-semibold text-fg md:text-2xl">
            {site.tagline} <span className="text-accent">{site.taglineAccent}</span>
          </p>
          <p className="lede mx-auto mt-5 max-w-3xl text-[0.97rem]">{site.summary}</p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn btn-primary">
              Get in touch
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={site.resume} download className="btn btn-secondary">
              <Icon name="download" className="h-4 w-4" />
              Download resume
            </a>
          </div>

          <ul className="mt-6 flex justify-center gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.icon === "mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="icon-btn"
                >
                  <Icon name={s.icon} className="h-[1.1rem] w-[1.1rem]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.18}>
          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <dt className="stat-value">{stat.value}</dt>
                <dd className="stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
