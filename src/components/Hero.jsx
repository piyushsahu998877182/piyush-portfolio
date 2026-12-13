import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Sparkles,
  Bot,
  Activity,
} from 'lucide-react';
import { PROFILE, HERO_METRICS } from '../data/portfolioData';

export default function Hero({ onOpenChat }) {
  const [avatarMissing, setAvatarMissing] = useState(false);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16"
    >
      {/* Oversized Hollow Outlined Watermark */}
      <div
        aria-hidden="true"
        className="font-display text-watermark-stroke pointer-events-none absolute -top-2 left-3 -z-10 select-none text-[5.5rem] font-extrabold leading-none tracking-tighter opacity-80 sm:left-6 sm:text-[9.5rem] lg:text-[12rem]"
      >
        AERO
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Editorial Display Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Floating Glossy Status Pill */}
          <div className="aero-glass aero-shimmer inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-800">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          {/* Mixed Solid + Transparent Bordered Display Title */}
          <h1 className="font-display group mt-6 cursor-default text-[3.1rem] font-extrabold uppercase leading-[0.94] tracking-tight sm:text-[4.4rem] lg:text-[5.25rem]">
            <span className="block text-[#0f172a]">PIYUSH</span>
            <span className="text-stroke-aero-bold mt-1 inline-block">SAHU</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-base font-bold tracking-tight text-slate-900 sm:text-xl">
              {PROFILE.role}
            </p>
            <span className="hidden h-1.5 w-1.5 rounded-full bg-cyan-500 sm:inline-block" />
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700">
              Applied AI · Systems
            </span>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[1.03rem]">
            {PROFILE.tagline}
          </p>

          {/* Metadata Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-700">
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-violet-600" />
              {PROFILE.college}
            </span>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-600" />
              {PROFILE.location}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="aero-pill-primary aero-shimmer inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Piyush_Sahu_Resume.pdf"
              className="aero-glass aero-shimmer inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:shadow-glass-hover"
            >
              <Download className="h-4 w-4 text-cyan-600" />
              Resume PDF
            </a>

            <button
              type="button"
              onClick={onOpenChat}
              className="aero-glass inline-flex items-center gap-2 rounded-full border-violet-300/60 px-4 py-3 text-sm font-semibold text-indigo-800 transition hover:-translate-y-0.5 hover:text-cyan-700"
            >
              <Bot className="h-4 w-4 text-violet-600" />
              Ask PiyushAI
            </button>
          </div>

          {/* Asymmetric Editorial Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-12">
            {HERO_METRICS.map((item, idx) => (
              <div
                key={item.label}
                className={`aero-glass aero-shimmer rounded-2xl px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:shadow-glass-hover ${
                  idx === 2 ? 'col-span-2 sm:col-span-6' : 'col-span-1 sm:col-span-3'
                }`}
              >
                <div className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-700">{item.label}</div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-500">{item.detail}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column — Framed Glass Portrait & HUD Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          {/* Floating Glossy Aqua/Lavender Orbs */}
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -left-7 -top-7 h-24 w-24 rounded-full bg-gradient-to-br from-violet-300/75 via-white/90 to-cyan-300/65 shadow-orb"
          />
          <div
            aria-hidden="true"
            className="animate-float-slower pointer-events-none absolute -bottom-6 -right-5 h-20 w-20 rounded-full bg-gradient-to-br from-cyan-300/80 via-white/90 to-indigo-300/70 shadow-orb"
          />

          {/* Live Floating Telemetry Badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="aero-glass-strong absolute -left-4 top-8 z-20 hidden items-center gap-2 rounded-full px-3.5 py-2 sm:inline-flex"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 text-white shadow-sm">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                Telemetry · Live
              </span>
              <span className="block text-[11px] font-bold text-slate-900">
                5 Builds · 4 Hackathons
              </span>
            </div>
          </motion.div>

          <div className="aero-glass-strong relative overflow-hidden rounded-[2.25rem] p-3.5">
            {/* Curved Aqua-Glass Corner Accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-10 w-10 rounded-tl-[1.6rem] border-l-2 border-t-2 border-cyan-300/80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rounded-br-[1.6rem] border-b-2 border-r-2 border-violet-300/80"
            />
            {/* Top specular rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-1.5 h-12 rounded-full bg-gradient-to-b from-white/85 to-transparent"
            />

            <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[1.65rem] border border-white/90 bg-aqua-caustic">
              {!avatarMissing ? (
                <img
                  src={PROFILE.avatarPath}
                  alt={`${PROFILE.name} portrait`}
                  onError={() => setAvatarMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="bg-aero-dots flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-100/90 via-indigo-50/90 to-cyan-100/90 p-6 text-center">
                  <div className="aero-pill-primary relative flex h-28 w-28 items-center justify-center rounded-[2rem] text-4xl font-extrabold tracking-tight text-white shadow-orb">
                    <span className="absolute inset-x-3 top-2 h-5 rounded-full bg-white/45 blur-[1px]" />
                    <span className="font-display">{PROFILE.initials}</span>
                  </div>
                  <p className="font-display mt-5 text-lg font-extrabold tracking-tight text-slate-900">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    B.Tech CSE · TKREC, Hyderabad
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700 shadow-sm">
                    <Sparkles className="h-3 w-3 text-cyan-600" />
                    Full-Stack &amp; Applied AI
                  </span>
                </div>
              )}
            </div>

            {/* Social quick dock inside HUD frame */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/90 bg-white/75 px-3.5 py-2.5 shadow-sm">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">Connect with Piyush</p>
                <p className="truncate font-mono text-[10px] text-slate-500">
                  github.com/piyushsahu998877182
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Piyush Sahu GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white/90 text-slate-800 shadow-sm transition hover:scale-105 hover:text-indigo-700"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Piyush Sahu LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-white/90 text-slate-800 shadow-sm transition hover:scale-105 hover:text-cyan-700"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
