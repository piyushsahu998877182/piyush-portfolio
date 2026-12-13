import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="aero-glass-strong flex flex-col items-center justify-between gap-4 rounded-full px-6 py-4 sm:flex-row">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="font-display text-stroke-aero hidden text-lg font-extrabold sm:inline-block">
            {PROFILE.initials}
          </span>
          <div>
            <p className="font-display text-sm font-extrabold text-slate-900">
              {PROFILE.name}{' '}
              <span className="font-sans font-normal text-slate-500">· {PROFILE.location}</span>
            </p>
            <p className="text-xs text-slate-600">
              © {year} {PROFILE.name}. Crafted in Frutiger Aero Minimalism.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="aero-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:-translate-y-0.5 hover:text-indigo-700"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="aero-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:-translate-y-0.5 hover:text-cyan-700"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="aero-glass inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:-translate-y-0.5 hover:text-violet-700"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
