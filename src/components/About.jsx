import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { PROFILE, SKILL_PILLARS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        {/* Giant Translucent Outlined Section Watermark */}
        <div
          aria-hidden="true"
          className="font-display text-watermark-stroke pointer-events-none absolute -top-8 right-0 -z-10 select-none text-[6.5rem] font-extrabold leading-none sm:-top-10 sm:text-[9.5rem]"
        >
          01
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-800">
              <Layers className="h-3.5 w-3.5 text-violet-600" />
              01 · About &amp; Capabilities
            </span>
            <h2 className="font-display group mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Engineering{' '}
              <span className="text-stroke-aero-bold inline-block uppercase">Clarity</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Built for product teams and hiring managers looking for someone who ships clean React
            frontends, reliable APIs, and purposeful AI workflows end to end.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Row */}
        <div className="mt-9 grid gap-5 lg:grid-cols-12">
          {/* Wide Narrative Card */}
          <div className="aero-glass-strong bg-aero-dots aero-shimmer relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:col-span-7">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
              Profile Brief
            </div>
            <h3 className="font-display mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
              B.Tech CSE undergraduate building production-minded systems
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[0.98rem]">
              I&apos;m <strong>{PROFILE.name}</strong>, a Computer Science &amp; Engineering student at{' '}
              <strong>{PROFILE.college}</strong> in <strong>{PROFILE.location}</strong>. Whether
              it&apos;s designing a child-safety learning game, streamlining citizen RTI &amp; civic
              workflows with AI, visualizing live Formula 1 telemetry, or orchestrating multi-step
              agentic simulations, I focus on turning ambitious ideas into crisp, deployable
              software.
            </p>
          </div>

          {/* Stacked HUD Spec Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="aero-glass aero-shimmer flex-1 rounded-[1.75rem] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700">
                  Education
                </span>
                <span className="font-display text-stroke-aero text-xl font-extrabold">B.Tech</span>
              </div>
              <div className="mt-2 text-base font-bold text-slate-900">{PROFILE.degree}</div>
              <div className="mt-1 text-xs text-slate-600">{PROFILE.college}</div>
            </div>

            <div className="aero-glass aero-shimmer flex-1 rounded-[1.75rem] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700">
                  Cloud Stack
                </span>
                <span className="font-display text-stroke-aero text-xl font-extrabold">CI/CD</span>
              </div>
              <div className="mt-2 text-base font-bold text-slate-900">
                Vercel · Render · Supabase
              </div>
              <div className="mt-1 text-xs text-slate-600">
                Production deployments &amp; Postgres RLS persistence
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Skill Pillar Bento */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {SKILL_PILLARS.map((pillar, idx) => {
            const isLavender = pillar.accent === 'lavender';
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`aero-glass-strong aero-shimmer relative overflow-hidden rounded-[2rem] p-6 transition-all hover:-translate-y-0.5 hover:shadow-glass-hover sm:p-7 ${
                  idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl ${
                    isLavender ? 'bg-violet-300/35' : 'bg-cyan-300/35'
                  }`}
                />

                <div className="relative z-10 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/90 shadow-sm ${
                      isLavender
                        ? 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white'
                        : 'bg-gradient-to-br from-cyan-500 to-sky-500 text-white'
                    }`}
                  >
                    {isLavender ? <Code2 className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition hover:-translate-y-0.5 ${
                        isLavender
                          ? 'border-violet-200/80 bg-white/85 text-slate-800 hover:border-violet-300'
                          : 'border-cyan-200/80 bg-white/85 text-slate-800 hover:border-cyan-300'
                      }`}
                    >
                      <Sparkles
                        className={`h-3 w-3 ${isLavender ? 'text-violet-500' : 'text-cyan-500'}`}
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
