import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="aero-glass flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-slate-900">
            {PROFILE.name}{' '}
            <span className="font-normal text-slate-500">· {PROFILE.location}</span>
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            © {year} {PROFILE.name}. Crafted with React, Tailwind &amp; Frutiger Aero Minimalism.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-slate-700 shadow-sm transition hover:text-indigo-700"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-slate-700 shadow-sm transition hover:text-cyan-700"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-slate-700 shadow-sm transition hover:text-violet-700"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
