import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogPosts } from "../data/blog";
import AnimatedSection from "../components/ui/AnimatedSection";
import { ArrowRightIcon } from "../components/ui/Icons";

const tagColors = [
  "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
  "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300",
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="section-container text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-flex items-center gap-1 text-violet-400 hover:text-violet-300">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/15 blur-[80px]" />
        <div className="section-container relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl">
            <Link to="/blog" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-violet-400 hover:text-violet-300">
              ← Back to Blog
            </Link>
            <div className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((tag, ti) => (
                <span key={tag} className={`rounded-full border px-3 py-1 text-xs font-semibold ${tagColors[ti % tagColors.length]}`}>
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">{post.title}</h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </time>
              <span>·</span>
              <span>{post.readingTime} min read</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BODY */}
      <section className="bg-base">
        <div className="section-container">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl">
              <div className="prose max-w-none">
                {post.content.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) {
                    return (
                      <h2 key={i} className="mt-10 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-2xl font-extrabold text-transparent">
                        {line.slice(3)}
                      </h2>
                    );
                  }
                  if (line.startsWith("### ")) {
                    return <h3 key={i} className="mt-6 text-xl font-bold text-fuchsia-600 dark:text-fuchsia-400">{line.slice(4)}</h3>;
                  }
                  if (line.trim() === "") return <br key={i} />;
                  if (line.startsWith("\`\`\`")) return null;
                  return <p key={i} className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{line}</p>;
                })}
              </div>

              <div className="mt-16 flex items-center justify-between rounded-2xl border border-violet-500/20 bg-violet-500/5 px-6 py-4">
                <Link to="/blog" className="text-sm font-semibold text-violet-400 hover:text-violet-300">← All posts</Link>
                <Link to="/contact" className="flex items-center gap-1 text-sm font-semibold text-violet-400 hover:text-violet-300">
                  Book a Clean <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
