import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ activeSection = 'about', onSelectSection, onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="aero-glass-strong relative flex items-center justify-between rounded-full px-3.5 py-2 sm:px-5"
      >
        {/* Top specular glass highlight line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        />

        {/* Brand with hollow-to-filled monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-indigo-400/50 bg-white/75 shadow-sm transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-orb">
            <span className="absolute inset-0 bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="font-display text-stroke-aero relative z-10 text-sm font-extrabold tracking-tight transition-all duration-300 group-hover:text-white group-hover:[-webkit-text-fill-color:#ffffff] group-hover:[-webkit-text-stroke-width:0px]">
              {PROFILE.initials}
            </span>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-extrabold tracking-tight text-slate-900 sm:text-[15px]">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Full-Stack · AI
            </span>
          </div>
        </a>

        {/* Desktop Pill Dock Links with smooth layoutId indicator */}
        <div className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/50 p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => onSelectSection?.(link.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive ? 'text-white' : 'text-slate-700 hover:text-indigo-700'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="aero-pill-primary absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={PROFILE.resumePath}
            download="Piyush_Sahu_Resume.pdf"
            className="aero-glass aero-shimmer inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:text-indigo-700"
          >
            <FileDown className="h-3.5 w-3.5 text-cyan-600" />
            Resume
          </a>
          <button
            type="button"
            onClick={onOpenChat}
            className="aero-pill-primary aero-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            PiyushAI
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/85 bg-white/75 text-slate-800 md:hidden"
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
            className="aero-glass-strong mt-2.5 rounded-3xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      onSelectSection?.(link.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'aero-pill-primary text-white'
                        : 'text-slate-800 hover:bg-white/80'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/75 pt-3">
              <a
                href={PROFILE.resumePath}
                download="Piyush_Sahu_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/85 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-800"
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
                className="aero-pill-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-white"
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
