import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  FolderGit2,
  Github,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All', count: PROJECTS.length },
  {
    id: 'flagship',
    label: 'Flagship',
    count: PROJECTS.filter((p) => p.flagship).length,
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'flagship' ? PROJECTS.filter((p) => p.flagship) : PROJECTS;

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
      >
        {/* Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200/90 bg-cyan-100/60 px-3 py-1 font-mono text-xs font-semibold text-cyan-900">
              <FolderGit2 className="h-3.5 w-3.5 text-cyan-600" />
              02 · SELECTED WORK
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Shipped Projects &amp; AI Builds
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="aero-glass inline-flex w-fit items-center gap-1 rounded-2xl p-1.5"
          >
            {FILTERS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    selected ? 'text-white' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="projectFilterIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="aero-pill-primary absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        selected ? 'bg-white/25 text-white' : 'bg-white/80 text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: index * 0.04 }}
                className="aero-glass-strong group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover sm:p-7"
              >
                {/* Soft Top Gradient Aura */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${project.gradient} opacity-65 transition-opacity group-hover:opacity-90`}
                />

                <div className="relative z-10">
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 shadow-sm">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {project.flagship && (
                        <span className="aero-pill-primary inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white">
                          <Sparkles className="h-3 w-3" />
                          Flagship
                        </span>
                      )}
                      {!project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/95 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                          <Clock className="h-3 w-3" />
                          Link Coming Soon
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.summary}</p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech + Action Footer */}
                <div className="relative z-10 mt-6 border-t border-white/75 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/85 bg-white/75 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="aero-pill-primary aero-shimmer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        aria-label="Live deployment link coming soon"
                        className="inline-flex cursor-default items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50/90 px-4 py-2 text-xs font-semibold text-violet-800"
                      >
                        <Clock className="h-3.5 w-3.5 text-violet-600" />
                        Link Coming Soon
                      </span>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/90 bg-white/85 px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-white hover:text-indigo-700"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
