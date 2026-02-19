import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "../components/ui/AnimatedSection";
import { ArrowRightIcon } from "../components/ui/Icons";
import { blogPosts } from "../data/blog";

const tagColors = [
  "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
  "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300",
];

const cardStripes = ["from-violet-500 to-cyan-500", "from-cyan-500 to-fuchsia-500", "from-fuchsia-500 to-violet-600"];

export default function Blog() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-600/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-12 left-12 h-56 w-56 rounded-full bg-violet-600/15 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              ✦ Blog & Tips
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Cleaning Tips &{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Insights</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Home organisation advice and cleaning insights from the ITILIL Cleaners team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* POSTS */}
      <section className="bg-alt">
        <div className="section-container">
          <div className="mx-auto max-w-2xl space-y-6">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 0.1}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40"
                  style={{ boxShadow: "0 0 20px rgba(139,92,246,0.04), inset 0 1px 0 rgba(255,255,255,0.04)" }}
                >
                  <div className={`h-px w-full bg-gradient-to-r ${cardStripes[i % cardStripes.length]}`} />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, ti) => (
                          <span key={tag} className={`rounded-full border px-3 py-1 text-xs font-semibold ${tagColors[ti % tagColors.length]}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-600">
                        {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white transition group-hover:text-violet-600 dark:group-hover:text-violet-300">{post.title}</h2>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">{post.excerpt}</p>
                    <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-violet-400">
                      Read article <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      <span className="ml-2 text-xs font-normal text-gray-500 dark:text-gray-600">{post.readingTime} min read</span>
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
