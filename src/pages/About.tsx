import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "../components/ui/AnimatedSection";
import { ArrowRightIcon } from "../components/ui/Icons";

const highlights = [
  { emoji: "🏠", label: "500+ Homes Cleaned", color: "text-violet-400" },
  { emoji: "⭐", label: "5-Star Rated", color: "text-cyan-400" },
  { emoji: "🌿", label: "Eco-Friendly", color: "text-fuchsia-400" },
  { emoji: "🛡️", label: "Fully Insured", color: "text-violet-400" },
];

const values = [
  {
    emoji: "✨",
    title: "Quality First",
    desc: "Every clean is thorough, consistent, and up to our exacting standards. We never cut corners.",
  },
  {
    emoji: "🤝",
    title: "Trust & Safety",
    desc: "All team members are vetted, trained, and insured. Your home is in safe hands.",
  },
  {
    emoji: "📚",
    title: "Flexibility",
    desc: "No long-term contracts. Book weekly, bi-weekly, or one-off cleans that fit your life.",
  },
  {
    emoji: "💚",
    title: "Eco-Conscious",
    desc: "We use eco-friendly, non-toxic products that are safe for children, pets, and the planet.",
  },
];

const milestones = [
  {
    year: "2024",
    title: "ITILIL Cleaners Founded",
    desc: "Launched with a mission to provide flexible, professional cleaning for busy families across Doha, Qatar.",
  },
  {
    year: "2024",
    title: "100 Homes Milestone",
    desc: "Reached 100 homes cleaned within the first six months through word of mouth and exceptional service.",
  },
  {
    year: "2025",
    title: "Team Expansion",
    desc: "Grew from a solo operation to a team of trained, vetted professional cleaners.",
  },
  {
    year: "2026",
    title: "500+ Homes & Growing",
    desc: "Continuing to grow with carpet & sofa cleaning, home organisation, and same-day availability.",
  },
];

export default function About() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-600/15 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              ✦ About Us
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              The Story Behind{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                ITILIL Cleaners
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Professional cleaning services built around busy families.
            </p>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="border-y border-violet-200/60 dark:border-violet-900/30 bg-alt">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-violet-200 dark:divide-violet-900/30 sm:grid-cols-4">
          {highlights.map(({ emoji, label, color }) => (
            <div
              key={label}
              className="flex flex-col items-center py-6 text-center"
            >
              <span className="text-2xl">{emoji}</span>
              <span className={`mt-1 text-sm font-bold ${color}`}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-base">
        <div className="section-container max-w-5xl">
          <AnimatedSection delay={0.1}>
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  ✦ Who We Are
                </span>
                <h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
                  Professional Home Cleaning, Done Right
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
                  <span className="font-bold text-violet-400">
                    ITILIL Cleaners
                  </span>{" "}
                  was founded with one simple belief: every family deserves a
                  clean, organised home without the stress of managing a
                  full-time maid.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
                  We specialise in home deep cleans, carpet and sofa care, and
                  home organisation — on your schedule, done brilliantly.
                  Perfect for busy families who want professional results.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary">
                    Book a Service <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link to="/services" className="btn-outline">
                    Our Services
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 scale-105 rounded-3xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-xl" />
                  <div
                    className="relative h-64 w-64 overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-900/60 via-violet-800/40 to-cyan-900/60"
                    style={{ boxShadow: "0 0 40px rgba(139,92,246,0.25)" }}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                      <span className="text-5xl">✨</span>
                      <span className="text-lg font-extrabold text-gray-900 dark:text-white">
                        ITILIL
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-violet-300">
                        Cleaners
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-alt">
        <div className="section-container">
          <AnimatedSection>
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                ✦ Our Values
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
                What We Stand For
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div
                  className="rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/35"
                  style={{
                    boxShadow:
                      "0 0 20px rgba(139,92,246,0.04), inset 0 1px 0 rgba(255,255,255,0.04)",
                  }}
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="bg-base">
        <div className="section-container max-w-3xl">
          <AnimatedSection>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400">
              ✦ Our Journey
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white">
              Key Milestones
            </h2>
          </AnimatedSection>
          <div className="relative mt-10 border-l border-violet-500/20 pl-8">
            {milestones.map((item, i) => (
              <AnimatedSection
                key={i}
                delay={i * 0.1}
                className="mb-10 last:mb-0"
              >
                <div
                  className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-violet-500 bg-violet-500/20"
                  style={{ boxShadow: "0 0 12px rgba(139,92,246,0.5)" }}
                />
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  {item.year}
                </span>
                <h4 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="mt-1 text-gray-500 dark:text-gray-400">
                  {item.desc}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br dark:from-violet-950/90 from-violet-100/90 via-[var(--bg-base)] dark:to-cyan-950/70 to-cyan-50/70" />
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-96 rounded-full bg-violet-600/25 blur-3xl" />
        </div>
        <div className="section-container relative text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
              Ready for a Spotless Home?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-gray-500 dark:text-gray-400">
              Book your first clean today — flexible slots, zero contracts.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary px-8 py-3.5 text-sm">
                Book a Clean
              </Link>
              <Link to="/services" className="btn-outline px-8 py-3.5 text-sm">
                View Services
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
