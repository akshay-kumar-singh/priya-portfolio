"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { site } from "../data/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { label: "LinkedIn", value: "Connect on LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", value: "See my code", href: site.github, icon: "github" },
].filter((c) => c.href && c.value);

export default function Contact() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    const id = toast.loading("Sending…");

    try {
      // Netlify Forms: public/__forms.html registers this form when the site deploys.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success("Thanks! Your message is on its way.", { id });
      form.reset();
    } catch {
      toast.error(`Could not send right now. Please email ${site.email}.`, { id });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section">
      <div className="shell">
        <Reveal>
          <div className="contact-card">
            <div className="grid gap-10 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10 lg:gap-14">
              <div>
                <span className="pill">Contact</span>
                <h2 className="section-title">
                  Let&apos;s build something <span className="accent-serif">together</span>
                </h2>
                <p className="lede mt-4">
                  I&apos;m open to software engineering roles where I can build fast, polished web apps. Send a message
                  here or reach me directly — email is the quickest.
                </p>

                <ul className="mt-8 space-y-2">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.icon === "mail" ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="channel"
                      >
                        <span className="icon-tile">
                          <Icon name={c.icon} className="h-[1.1rem] w-[1.1rem]" />
                        </span>
                        <span>
                          <span className="block text-xs font-bold uppercase tracking-wider text-faint">{c.label}</span>
                          <span className="block text-sm font-semibold text-fg">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="channel">
                    <span className="icon-tile">
                      <Icon name="pin" className="h-[1.1rem] w-[1.1rem]" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wider text-faint">Location</span>
                      <span className="block text-sm font-semibold text-fg">{site.location}</span>
                    </span>
                  </li>
                </ul>
              </div>

              <form name="contact" onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label">
                      Name
                    </label>
                    <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className="field" />
                  </div>
                  <div>
                    <label htmlFor="email" className="label">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="field" />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="label">
                    Subject
                  </label>
                  <input id="subject" name="subject" type="text" required placeholder="What is this about?" className="field" />
                </div>

                <div>
                  <label htmlFor="message" className="label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me a little about the role or project."
                    className="field resize-y"
                  />
                </div>

                <button type="submit" disabled={sending} className="btn btn-primary w-full sm:w-auto">
                  {sending ? "Sending…" : "Send message"}
                  <Icon name="send" className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
