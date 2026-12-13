import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="aero-glass-strong flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6"
      >
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="aero-pill-primary relative flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
            <span className="absolute inset-x-1 top-0.5 h-2.5 rounded-full bg-white/40 blur-[1px]" />
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[11px] font-medium text-slate-500">
              Full-Stack · AI
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-white/75 hover:text-indigo-700"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={PROFILE.resumePath}
            download="Piyush_Sahu_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-white hover:text-indigo-700"
          >
            <FileDown className="h-3.5 w-3.5 text-cyan-600" />
            Resume
          </a>
          <button
            type="button"
            onClick={onOpenChat}
            className="aero-pill-primary aero-shimmer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Ask PiyushAI
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-slate-800 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="aero-glass-strong mt-2 rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-white/80"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/70 pt-3">
              <a
                href={PROFILE.resumePath}
                download="Piyush_Sahu_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/85 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                <FileDown className="h-3.5 w-3.5 text-cyan-600" />
                Resume PDF
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenChat();
                }}
                className="aero-pill-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask PiyushAI
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
