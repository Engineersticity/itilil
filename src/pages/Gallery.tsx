import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../components/ui/AnimatedSection";
import { galleryItems } from "../data/gallery";

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = galleryItems.find((g) => g.id === selected);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-12 left-12 h-56 w-56 rounded-full bg-cyan-600/15 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-fuchsia-600 dark:text-fuchsia-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
              ✦ Gallery
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Before &{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">After</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              A glimpse of the transformations we create in every home we touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* GRID */}
      <section className="bg-alt">
        <div className="section-container">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {galleryItems.map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.06} className="mb-4 break-inside-avoid">
                <button
                  className="group relative block w-full overflow-hidden rounded-2xl border border-violet-500/15 transition-all duration-500 hover:-translate-y-0.5 focus:outline-none"
                  style={{ boxShadow: "0 0 20px rgba(139,92,246,0.05)" }}
                  onClick={() => setSelected(item.id)}
                >
                  <img src={item.src} alt={item.alt} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  {item.caption && (
                    <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {item.caption}
                    </span>
                  )}
                  <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-violet-500/30 bg-black/50 text-xs opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-sm">
                    ✨
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-violet-500/30"
              style={{ boxShadow: "0 0 60px rgba(139,92,246,0.3)" }}
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.src} alt={active.alt} className="max-h-[85vh] w-full object-contain" />
              {active.caption && (
                <p className="bg-gradient-to-r from-violet-900/80 to-cyan-900/80 px-4 py-2 text-center text-sm font-medium text-gray-900 dark:text-white">
                  {active.caption}
                </p>
              )}
              <button
                className="absolute right-3 top-3 rounded-full border border-violet-500/40 bg-black/60 p-1.5 text-white transition hover:bg-violet-600/60 backdrop-blur-sm"
                onClick={() => setSelected(null)} aria-label="Close"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
