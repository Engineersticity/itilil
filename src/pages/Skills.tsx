import { motion } from "framer-motion";
import AnimatedSection from "../components/ui/AnimatedSection";
import { Link } from "react-router-dom";

const capabilities = [
  {
    category: "Cleaning Services",
    gradient: "from-violet-600 to-cyan-500",
    emoji: "🧹",
    items: [
      { name: "End of Tenancy", desc: "Move in, move out & house cleaning" },
      { name: "Upholstery", desc: "Carpet, sofa & stain removal" },
      {
        name: "Deep Cleaning",
        desc: "Declutter, organising, ironing & shoe care",
      },
      { name: "Regular Cleaning", desc: "Daily, weekly, bi-weekly or monthly" },
      { name: "Kitchen Cleaning", desc: "Cabinets, appliances & full kitchen" },
    ],
  },
  {
    category: "Why Choose Us",
    gradient: "from-cyan-600 to-fuchsia-500",
    emoji: "⭐",
    items: [
      {
        name: "Vetted & Trained Staff",
        desc: "Background-checked, professional team",
      },
      {
        name: "Eco-Friendly Products",
        desc: "Safe for children, pets, and the planet",
      },
      {
        name: "Same-Day Availability",
        desc: "Urgent cleans when you need them most",
      },
      {
        name: "Flexible Scheduling",
        desc: "Weekly, bi-weekly, or one-off bookings",
      },
      {
        name: "100% Satisfaction",
        desc: "We re-clean free if you're not happy",
      },
    ],
  },
  {
    category: "Service Areas",
    gradient: "from-fuchsia-600 to-violet-600",
    emoji: "📍",
    items: [
      {
        name: "Doha Central & West Bay",
        desc: "City centre and business district",
      },
      { name: "The Pearl & Lusail", desc: "Luxury apartments and residences" },
      { name: "Al Rayyan & Muaither", desc: "Family villas and compounds" },
      { name: "Al Wakrah & Al Wukair", desc: "Residential neighbourhoods" },
      { name: "Greater Doha", desc: "Expanding to serve more areas" },
    ],
  },
];

export default function Skills() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-fuchsia-600/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-16 left-0 h-64 w-64 rounded-full bg-violet-600/20 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-fuchsia-600 dark:text-fuchsia-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
              ✦ Why ITILIL
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              What Makes Us{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Exceptional
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              The capabilities and commitment that make ITILIL Cleaners your
              best choice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CAPABILITY CARDS */}
      <section className="bg-alt">
        <div className="section-container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((group, gi) => (
              <AnimatedSection key={group.category} delay={gi * 0.1}>
                <div
                  className="overflow-hidden rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] backdrop-blur-sm"
                  style={{
                    boxShadow:
                      "0 0 20px rgba(139,92,246,0.05), inset 0 1px 0 rgba(255,255,255,0.04)",
                  }}
                >
                  <div
                    className={`flex items-center gap-3 bg-gradient-to-r ${group.gradient} px-6 py-4`}
                  >
                    <span className="text-2xl">{group.emoji}</span>
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                      {group.category}
                    </h3>
                  </div>
                  <ul className="space-y-4 p-6">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-500">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3}>
            <div className="mt-12 text-center">
              <Link to="/contact" className="btn-primary px-8 py-3.5 text-sm">
                Book a Clean Today
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
