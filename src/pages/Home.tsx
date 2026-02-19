import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "../components/ui/Icons";
import { projects } from "../data/projects";
import { blogPosts } from "../data/blog";
import AnimatedSection from "../components/ui/AnimatedSection";

const stats = [
  {
    emoji: "🏠",
    stat: "500+",
    label: "Homes Cleaned",
    color: "text-violet-400",
  },
  {
    emoji: "⭐",
    stat: "5-Star",
    label: "Rated Service",
    color: "text-cyan-400",
  },
  {
    emoji: "🛡️",
    stat: "100%",
    label: "Vetted & Insured",
    color: "text-fuchsia-400",
  },
  {
    emoji: "📅",
    stat: "Same Day",
    label: "Available",
    color: "text-violet-400",
  },
];

const reviews = [
  {
    name: "Sarah M.",
    location: "Doha",
    rating: 5,
    avatar: "SM",
    text: "ITILIL Cleaners completely transformed my home. The deep clean was immaculate — every corner spotless. I highly recommend them!",
  },
  {
    name: "James K.",
    location: "West Bay",
    rating: 5,
    avatar: "JK",
    text: "Booked the carpet and sofa clean and I was blown away. They arrived on time, worked efficiently, and left everything looking brand new.",
  },
  {
    name: "Amina O.",
    location: "The Pearl",
    rating: 5,
    avatar: "AO",
    text: "The home organisation service changed my life. The team is professional, warm, and genuinely cares about your home. Will rebook every month!",
  },
  {
    name: "David N.",
    location: "Lusail",
    rating: 5,
    avatar: "DN",
    text: "Move-out clean was flawless. Got my full deposit back thanks to ITILIL Cleaners. Worth every penny — fast, thorough, and reliable.",
  },
];

const serviceIcons: Record<string, string> = {
  "home-deep-cleaning": "🏠",
  "carpet-sofa-cleaning": "🛋️",
  "home-organisation": "📦",
  "regular-maintenance": "🔄",
  "move-in-out-cleaning": "🚚",
  "post-event-cleaning": "🎉",
};

const cardAccents = [
  {
    stripe: "from-violet-500 to-cyan-500",
    icon: "bg-violet-500/15 border border-violet-500/25",
  },
  {
    stripe: "from-cyan-500 to-fuchsia-500",
    icon: "bg-cyan-500/15 border border-cyan-500/25",
  },
  {
    stripe: "from-fuchsia-500 to-violet-500",
    icon: "bg-fuchsia-500/15 border border-fuchsia-500/25",
  },
  {
    stripe: "from-violet-600 to-cyan-400",
    icon: "bg-violet-500/15 border border-violet-500/25",
  },
];

const reviewAccents = [
  "border-violet-500/20 hover:border-violet-500/45",
  "border-cyan-500/20 hover:border-cyan-500/45",
  "border-fuchsia-500/20 hover:border-fuchsia-500/45",
  "border-violet-500/20 hover:border-violet-500/45",
];

const avatarGradients = [
  "from-violet-600 to-cyan-500",
  "from-cyan-600 to-fuchsia-500",
  "from-fuchsia-600 to-violet-600",
  "from-violet-500 to-fuchsia-600",
];

const steps = [
  {
    emoji: "📲",
    step: "01",
    title: "Book Online or Call",
    desc: "Choose your service and preferred time. We make scheduling effortless.",
    glow: "rgba(139,92,246,0.35)",
    bg: "bg-violet-500/10 border border-violet-500/25",
    text: "text-violet-400",
  },
  {
    emoji: "🚗",
    step: "02",
    title: "We Come to You",
    desc: "Our vetted, trained cleaners arrive on time with all products needed.",
    glow: "rgba(34,211,238,0.35)",
    bg: "bg-cyan-500/10 border border-cyan-500/25",
    text: "text-cyan-400",
  },
  {
    emoji: "✨",
    step: "03",
    title: "Enjoy Your Fresh Home",
    desc: "Sit back and relax. We leave every corner spotless and gleaming.",
    glow: "rgba(232,121,249,0.35)",
    bg: "bg-fuchsia-500/10 border border-fuchsia-500/25",
    text: "text-fuchsia-400",
  },
];

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const latestPosts = blogPosts.slice(0, 2);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[82vh] overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-600/15 blur-[100px]" />
        <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-fuchsia-600/10 blur-[80px]" />
        <div className="section-container relative flex min-h-[82vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full"
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              ✦ Professional Cleaning Services
            </span>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
              Your Home,{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Spotlessly Clean
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-gray-500 dark:text-gray-400">
              <span className="font-bold text-gray-900 dark:text-white">
                ITILIL Cleaners
              </span>{" "}
              — professional home cleaning, carpet &amp; sofa care, and home
              organisation for busy families. Flexible scheduling, vetted staff,
              zero contracts.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/services" className="btn-primary px-7 py-3 text-base">
                Our Services <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link to="/contact" className="btn-outline px-7 py-3 text-base">
                Book a Clean
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                "✅ Fully Vetted Staff",
                "🌿 Eco-Friendly Products",
                "📆 Flexible Scheduling",
                "💬 Free Consultation",
              ].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-gray-300/60 dark:border-white/10 bg-gray-100/80 dark:bg-white/5 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 backdrop-blur-sm"
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-violet-200/60 dark:border-violet-900/30 bg-alt">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-violet-200 dark:divide-violet-900/30 sm:grid-cols-4">
          {stats.map(({ emoji, stat, label, color }) => (
            <div key={label} className="flex flex-col items-center py-8">
              <span className="text-3xl">{emoji}</span>
              <span className={`mt-2 text-2xl font-extrabold ${color}`}>
                {stat}
              </span>
              <span className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-base">
        <div className="section-container">
          <AnimatedSection>
            <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  ✦ What We Do
                </span>
                <h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
                  Our Most Popular Services
                </h2>
              </div>
              <Link
                to="/services"
                className="flex items-center gap-1 text-sm font-semibold text-violet-400 hover:text-violet-300"
              >
                See all services <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {featured.map((project, i) => {
              const accent = cardAccents[i % cardAccents.length];
              return (
                <AnimatedSection key={project.id} delay={i * 0.1}>
                  <div
                    className="group relative overflow-hidden rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/35"
                    style={{
                      boxShadow:
                        "0 0 20px rgba(139,92,246,0.04), inset 0 1px 0 rgba(255,255,255,0.04)",
                    }}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-70 ${accent.stripe}`}
                    />
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${accent.icon}`}
                    >
                      {serviceIcons[project.id] ?? "🧹"}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 border-t border-white/5 pt-4">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300"
                      >
                        Book this service{" "}
                        <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-alt">
        <div className="section-container">
          <AnimatedSection>
            <div className="mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                ✦ Simple Process
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
                How It Works
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-gray-500 dark:text-gray-500">
                Three steps to a spotless home.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid gap-10 sm:grid-cols-3">
            {steps.map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${item.bg}`}
                    style={{ boxShadow: `0 0 22px ${item.glow}` }}
                  >
                    {item.emoji}
                  </div>
                  <span
                    className={`mt-3 text-xs font-extrabold uppercase tracking-wider ${item.text}`}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-500">
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-base">
        <div className="section-container">
          <AnimatedSection>
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400">
                ✦ What Clients Say
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
                Loved by{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Happy Families
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-gray-500 dark:text-gray-500">
                Real words from real clients across Qatar.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {reviews.map((review, i) => (
              <AnimatedSection key={review.name} delay={i * 0.1}>
                <div
                  className={`group relative overflow-hidden rounded-2xl border bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 ${reviewAccents[i]}`}
                  style={{
                    boxShadow:
                      "0 0 20px rgba(139,92,246,0.04), inset 0 1px 0 rgba(255,255,255,0.04)",
                  }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-extrabold text-white ${avatarGradients[i]}`}
                      style={{ boxShadow: "0 0 16px rgba(139,92,246,0.3)" }}
                    >
                      {review.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {review.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-600">
                        {review.location}
                      </p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, si) => (
                        <span key={si} className="text-sm text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    "{review.text}"
                  </p>
                  <div className="mt-4 flex items-center gap-1.5">
                    <span className="h-px flex-1 bg-gradient-to-r from-violet-500/20 to-transparent" />
                    <span className="text-xs font-semibold text-violet-500/60">
                      Verified Client
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-violet-500/20 bg-violet-500/5 px-6 py-4 backdrop-blur-sm">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="font-extrabold text-gray-900 dark:text-white">
                    4.9 / 5.0 Average Rating
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Based on 120+ verified reviews
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* BLOG */}
      <section className="bg-alt">
        <div className="section-container">
          <AnimatedSection>
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400">
                  ✦ From the Blog
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-gray-900 dark:text-white">
                  Cleaning Tips & Advice
                </h2>
              </div>
              <Link
                to="/blog"
                className="flex items-center gap-1 text-sm font-semibold text-violet-400 hover:text-violet-300"
              >
                All posts <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {latestPosts.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 0.1}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/35"
                >
                  <div className="mb-3 flex flex-wrap gap-2">
                    {post.tags.map((tag, ti) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${ti % 2 === 0 ? "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300" : "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300"}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white transition group-hover:text-violet-600 dark:group-hover:text-violet-300">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-violet-400">
                    Read article{" "}
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </p>
                </Link>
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
        <div className="pointer-events-none absolute right-20 top-10 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="section-container relative text-center">
          <AnimatedSection>
            <span className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-300">
              ✦ Ready to begin?
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
              A Spotless Home Is{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                One Click Away
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Join hundreds of happy families who trust ITILIL Cleaners.
              Same-day slots available — no contracts required.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary px-8 py-3.5 text-sm">
                Book a Clean Now
              </Link>
              <Link to="/services" className="btn-outline px-8 py-3.5 text-sm">
                View All Services
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
