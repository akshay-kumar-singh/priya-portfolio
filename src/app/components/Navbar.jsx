"use client";
import { useState } from "react";
import Icon from "./Icon";
import { site } from "../data/site";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4">
      <nav aria-label="Main" className="nav-pill mx-auto flex max-w-5xl items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg pr-2 font-display text-[0.95rem] font-extrabold text-fg">
          <span className="brand-tile" aria-hidden="true">
            {site.initials}
          </span>
          {site.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Wrapped, because .btn's own display would override `hidden` on the link. */}
          <span className="hidden md:inline-flex">
            <a href="#contact" className="btn btn-primary btn-sm">
              Get in touch
            </a>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="icon-btn md:hidden"
          >
            <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-line bg-surface p-2 shadow-[var(--shadow-lift)] md:hidden">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-muted hover:bg-accent-soft hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
