import React from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, Trophy } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';

export default function Credentials() {
  return (
    <section id="credentials" className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-100/60 px-3 py-1 font-mono text-xs font-semibold text-violet-800">
              <Trophy className="h-3.5 w-3.5 text-violet-600" />
              03 · HACKATHONS &amp; EVENTS
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Competitions &amp; Builder Arenas
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Rapid prototyping, collaborative problem solving, and shipping working AI/full-stack
            demos under real-world hackathon pressure.
          </p>
        </div>

        <div className="bg-aero-grid mt-8 rounded-[2rem] border border-white/70 p-4 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {CREDENTIALS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="aero-glass-strong relative overflow-hidden rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-glass-hover"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/90 to-cyan-500/90 text-white shadow-sm">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-700">
                    {item.type}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{item.title}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
                  <span>{item.organizer}</span>
                  <span className="text-slate-400">•</span>
                  <span className="inline-flex items-center gap-1 text-cyan-700">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
