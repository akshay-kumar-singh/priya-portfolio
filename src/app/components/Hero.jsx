import Image from "next/image";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Sparkle from "./Sparkle";
import { site } from "../data/site";

const socials = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "Email", href: site.email ? `mailto:${site.email}` : "", icon: "mail" },
].filter((s) => s.href);

/* Text on the left, photo on the right (photo first on phones). */
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-dots" aria-hidden="true" />

      <div className="shell relative grid items-center gap-14 pb-10 pt-28 md:grid-cols-[1.12fr_0.88fr] md:gap-10 md:pb-16 md:pt-40 lg:gap-16">
        <div className="text-center md:text-left">
          <Reveal>
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              Open to opportunities
            </span>
            <p className="mt-7 font-display text-lg font-semibold text-muted md:text-xl">Hi there, I&apos;m</p>
            <h1 className="hero-title mt-1">
              {site.name}
              <svg className="squiggle" viewBox="0 0 240 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 8c38-5 76-6 114-2s78 5 120-2" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </h1>
            <p className="mt-7 font-display text-xl font-semibold leading-snug text-fg md:text-[1.6rem]">
              {site.taglineStart} <span className="accent-serif">{site.taglineAccent}</span> {site.taglineEnd}
            </p>
            <p className="lede mx-auto mt-5 max-w-xl text-[0.97rem] md:mx-0">{site.summary}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
              <a href="#contact" className="btn btn-primary">
                Get in touch
                <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a href={site.resume} download className="btn btn-secondary">
                <Icon name="download" className="h-4 w-4" />
                Download resume
              </a>
            </div>

            <ul className="mt-6 flex justify-center gap-2.5 md:justify-start">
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
        </div>

        <Reveal delay={0.12} className="order-first md:order-last">
          <div className="photo-wrap">
            <span className="photo-backdrop" aria-hidden="true" />
            <span className="photo-ring" aria-hidden="true" />
            <div className="photo-frame">
              <Image
                src={site.photo}
                alt={`Profile picture of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 336px, 78vw"
                className="object-cover"
              />
            </div>
            <Sparkle className="sparkle -left-4 top-3 h-8 w-8" />
            <Sparkle className="sparkle -right-3 bottom-14 h-5 w-5 opacity-70" />
            <Sparkle className="sparkle -top-7 right-10 h-4 w-4 opacity-50" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
