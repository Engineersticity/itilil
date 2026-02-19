import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/ui/AnimatedSection";
import { ArrowRightIcon } from "../components/ui/Icons";
import { projects } from "../data/projects";

const serviceConfig: Record<
  string,
  {
    emoji: string;
    gradient: string;
    iconBg: string;
    glow: string;
    activeBorder: string;
    activeBg: string;
    activeText: string;
    tagColor: string;
  }
> = {
  "end-of-tenancy": {
    emoji: "🏠",
    gradient: "from-violet-500 to-cyan-500",
    iconBg: "bg-violet-500/15 border border-violet-500/25",
    glow: "rgba(139,92,246,0.35)",
    activeBorder: "border-violet-500/60",
    activeBg: "bg-violet-500/10 dark:bg-violet-500/15",
    activeText: "text-violet-700 dark:text-violet-300",
    tagColor:
      "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  },
  upholstery: {
    emoji: "🛋️",
    gradient: "from-cyan-500 to-fuchsia-500",
    iconBg: "bg-cyan-500/15 border border-cyan-500/25",
    glow: "rgba(34,211,238,0.35)",
    activeBorder: "border-cyan-500/60",
    activeBg: "bg-cyan-500/10 dark:bg-cyan-500/15",
    activeText: "text-cyan-700 dark:text-cyan-300",
    tagColor:
      "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
  },
  "deep-cleaning": {
    emoji: "✨",
    gradient: "from-fuchsia-500 to-violet-600",
    iconBg: "bg-fuchsia-500/15 border border-fuchsia-500/25",
    glow: "rgba(232,121,249,0.35)",
    activeBorder: "border-fuchsia-500/60",
    activeBg: "bg-fuchsia-500/10 dark:bg-fuchsia-500/15",
    activeText: "text-fuchsia-700 dark:text-fuchsia-300",
    tagColor:
      "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300",
  },
  "regular-cleaning": {
    emoji: "🔄",
    gradient: "from-violet-600 to-cyan-400",
    iconBg: "bg-violet-500/15 border border-violet-500/25",
    glow: "rgba(139,92,246,0.30)",
    activeBorder: "border-violet-500/60",
    activeBg: "bg-violet-500/10 dark:bg-violet-500/15",
    activeText: "text-violet-700 dark:text-violet-300",
    tagColor:
      "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  },
  "kitchen-cleaning": {
    emoji: "🍳",
    gradient: "from-cyan-400 to-fuchsia-500",
    iconBg: "bg-cyan-500/15 border border-cyan-500/25",
    glow: "rgba(34,211,238,0.30)",
    activeBorder: "border-cyan-500/60",
    activeBg: "bg-cyan-500/10 dark:bg-cyan-500/15",
    activeText: "text-cyan-700 dark:text-cyan-300",
    tagColor:
      "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
  },
};

export default function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.id === activeId) ?? null;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-64 w-64 rounded-full bg-violet-600/15 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              ✦ Our Services
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              What We{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Offer
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Select a service category to see exactly what's included.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-alt">
        <div className="section-container">
          {/* ── CATEGORY CARDS ── */}
          <AnimatedSection delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {projects.map((project) => {
                const cfg = serviceConfig[project.id];
                const isActive = activeId === project.id;
                return (
                  <Fragment key={project.id}>
                    <button
                      onClick={() => setActiveId(isActive ? null : project.id)}
                      className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 focus:outline-none ${
                        isActive
                          ? `${cfg.activeBorder} ${cfg.activeBg} -translate-y-1`
                          : "border-gray-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] hover:-translate-y-0.5 hover:border-violet-500/30"
                      }`}
                      style={
                        isActive
                          ? { boxShadow: `0 0 28px ${cfg.glow}` }
                          : { boxShadow: "0 0 16px rgba(139,92,246,0.04)" }
                      }
                    >
                      <div
                        className={`h-1 w-full bg-gradient-to-r ${cfg.gradient} transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40 group-hover:opacity-80"}`}
                      />
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div
                            className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-xl ${cfg.iconBg}`}
                          >
                            {cfg.emoji}
                          </div>
                          <span
                            className={`text-lg leading-none text-gray-300 dark:text-gray-500 transition-transform duration-300 ${isActive ? `rotate-180 ${cfg.activeText}` : ""}`}
                          >
                            ▾
                          </span>
                        </div>
                        <h3
                          className={`mt-3 text-sm font-extrabold uppercase tracking-wide ${
                            isActive
                              ? cfg.activeText
                              : "text-gray-900 dark:text-white"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p
                          className={`mt-1.5 text-xs font-semibold ${
                            isActive
                              ? cfg.activeText
                              : "text-gray-400 dark:text-gray-500"
                          }`}
                        >
                          {project.subServices?.length ?? 0} services
                        </p>
                      </div>
                    </button>

                    {/* ── MOBILE INLINE EXPANSION (hidden on sm+) ── */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          key={`mobile-${project.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="col-span-full overflow-hidden sm:hidden"
                        >
                          <div className="pt-3">
                            <div
                              className="overflow-hidden rounded-2xl border bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm"
                              style={{
                                borderColor: "rgba(139,92,246,0.25)",
                                boxShadow: `0 0 40px ${cfg.glow}`,
                              }}
                            >
                              <div
                                className={`flex items-center justify-between bg-gradient-to-r ${cfg.gradient} px-6 py-4`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{cfg.emoji}</span>
                                  <div>
                                    <h2 className="text-base font-extrabold uppercase tracking-wider text-white">
                                      {project.title}
                                    </h2>
                                    <p className="text-xs text-white/70">
                                      {project.subServices?.length} services
                                      included
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveId(null);
                                  }}
                                  className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                                >
                                  Close ✕
                                </button>
                              </div>
                              <div className="grid gap-0">
                                <div className="border-b border-gray-100 dark:border-white/5 p-6">
                                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                                    {project.description}
                                  </p>
                                  <Link
                                    to={`/contact?service=${encodeURIComponent(project.title)}`}
                                    className="mt-6 inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-bold text-violet-600 dark:text-violet-300 transition hover:bg-violet-500/20"
                                  >
                                    Book full service{" "}
                                    <ArrowRightIcon className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                                <div className="p-6">
                                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                                    Included in this service
                                  </p>
                                  <ul className="space-y-2.5">
                                    {project.subServices?.map((sub) => (
                                      <li
                                        key={sub}
                                        className="flex items-center justify-between gap-3"
                                      >
                                        <div className="flex items-center gap-3">
                                          <span
                                            className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs ${cfg.gradient}`}
                                          >
                                            <span className="text-white">
                                              ✓
                                            </span>
                                          </span>
                                          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                            {sub}
                                          </span>
                                        </div>
                                        <Link
                                          to={`/contact?service=${encodeURIComponent(project.title)}&sub=${encodeURIComponent(sub)}`}
                                          className={`flex-shrink-0 rounded-lg border px-2.5 py-1 text-xs font-bold transition hover:scale-105 ${cfg.tagColor}`}
                                        >
                                          Book →
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Fragment>
                );
              })}
            </div>
          </AnimatedSection>

          {/* ── EXPANDED SERVICE DETAIL (sm and above) ── */}
          <div className="hidden sm:block">
            <AnimatePresence mode="wait">
              {activeProject &&
                (() => {
                  const cfg = serviceConfig[activeProject.id];
                  return (
                    <motion.div
                      key={activeProject.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3 }}
                      className="mt-8"
                    >
                      <div
                        className="overflow-hidden rounded-2xl border bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm"
                        style={{
                          borderColor: "rgba(139,92,246,0.25)",
                          boxShadow: `0 0 40px ${cfg.glow}`,
                        }}
                      >
                        {/* coloured header bar */}
                        <div
                          className={`flex items-center justify-between bg-gradient-to-r ${cfg.gradient} px-6 py-4`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{cfg.emoji}</span>
                            <div>
                              <h2 className="text-base font-extrabold uppercase tracking-wider text-white">
                                {activeProject.title}
                              </h2>
                              <p className="text-xs text-white/70">
                                {activeProject.subServices?.length} services
                                included
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveId(null)}
                            className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                          >
                            Close ✕
                          </button>
                        </div>

                        <div className="grid gap-0 sm:grid-cols-2">
                          {/* left: description + book button */}
                          <div className="border-b border-gray-100 dark:border-white/5 p-6 sm:border-b-0 sm:border-r">
                            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                              {activeProject.description}
                            </p>
                            <Link
                              to={`/contact?service=${encodeURIComponent(activeProject.title)}`}
                              className="mt-6 inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-bold text-violet-600 dark:text-violet-300 transition hover:bg-violet-500/20"
                            >
                              Book full service{" "}
                              <ArrowRightIcon className="h-3.5 w-3.5" />
                            </Link>
                          </div>

                          {/* right: sub-services list */}
                          <div className="p-6">
                            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                              Included in this service
                            </p>
                            <ul className="space-y-2.5">
                              {activeProject.subServices?.map((sub) => (
                                <li
                                  key={sub}
                                  className="flex items-center justify-between gap-3"
                                >
                                  <div className="flex items-center gap-3">
                                    <span
                                      className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs ${cfg.gradient}`}
                                    >
                                      <span className="text-white">✓</span>
                                    </span>
                                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                      {sub}
                                    </span>
                                  </div>
                                  <Link
                                    to={`/contact?service=${encodeURIComponent(activeProject.title)}&sub=${encodeURIComponent(sub)}`}
                                    className={`flex-shrink-0 rounded-lg border px-2.5 py-1 text-xs font-bold transition hover:scale-105 ${cfg.tagColor}`}
                                  >
                                    Book →
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
            </AnimatePresence>
          </div>

          {/* placeholder when nothing selected */}
          {!activeProject && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 text-center text-sm text-gray-400 dark:text-gray-500"
            >
              ↑ Tap a category above to see what's included
            </motion.p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br dark:from-cyan-950/80 from-cyan-50/80 via-[var(--bg-base)] dark:to-violet-950/80 to-violet-50/80" />
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-96 rounded-full bg-cyan-600/20 blur-3xl" />
        </div>
        <div className="section-container relative text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-gray-500 dark:text-gray-400">
              Drop us a message and we'll recommend the perfect clean for your
              home.
            </p>
            <div className="mt-8">
              <Link to="/contact" className="btn-primary px-8 py-3.5 text-sm">
                Get a Free Recommendation
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
