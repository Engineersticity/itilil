import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "../components/ui/AnimatedSection";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "../components/ui/Icons";
import { projects } from "../data/projects";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  subService: string;
  preferredDate: string;
  preferredTime: string;
  address: string;
  notes: string;
}

const contactItems = [
  {
    Icon: MailIcon,
    label: "Email Us",
    value: "hello@itililcleaners.com",
    href: "mailto:hello@itililcleaners.com",
    color: "bg-violet-500/15 border-violet-500/25 text-violet-400",
  },
  {
    Icon: PhoneIcon,
    label: "Call Us",
    value: "+974 1234 5678",
    href: "tel:+97412345678",
    color: "bg-cyan-500/15 border-cyan-500/25 text-cyan-400",
  },
  {
    Icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/97412345678",
    color: "bg-green-500/15 border-green-500/25 text-green-400",
  },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preService = searchParams.get("service") ?? "";
  const preSub = searchParams.get("sub") ?? "";

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { service: preService, subService: preSub },
  });

  const watchService = watch("service");
  const selectedProject = projects.find((p) => p.title === watchService);
  const subOptions = selectedProject?.subServices ?? [];

  const onSubmit = async (data: FormValues) => {
    try {
      console.log("Booking data:", data);
      await new Promise((res) => setTimeout(res, 800));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-violet-500/30 bg-white dark:bg-white/[0.04] px-4 py-3 text-sm text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/20 backdrop-blur-sm";

  const selectClass =
    "w-full rounded-xl border border-violet-500/30 bg-white dark:bg-[#0e0e1e] px-4 py-3 text-sm text-gray-800 dark:text-gray-100 transition focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/20 cursor-pointer";

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-base">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-cyan-600/15 blur-[80px]" />
        <div className="section-container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              ✦ Book a Clean
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Let's Get Your Home{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Sparkling
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Ready to experience a spotless home? Get in touch and we'll
              arrange everything.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-alt">
        <div className="section-container">
          <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2 md:items-start">
            {/* Info */}
            <AnimatedSection delay={0.1} direction="left">
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
                Book Your Clean
              </h3>
              <p className="mt-3 text-gray-500 dark:text-gray-400">
                Pick your service, tell us your preferred date and address —
                we'll confirm your slot within 24 hours. You can also reach us
                directly via phone or WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                {contactItems.map(({ Icon, label, value, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-4 backdrop-blur-sm transition hover:border-violet-500/35"
                    style={{ boxShadow: "0 0 15px rgba(139,92,246,0.04)" }}
                  >
                    <div
                      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border ${color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-500">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5 backdrop-blur-sm">
                <p className="text-sm font-semibold text-violet-400">
                  🕕 We respond within 24 hours
                </p>
                <p className="mt-1 text-sm font-semibold text-cyan-400">
                  📝 No long-term contracts
                </p>
                <p className="mt-1 text-sm font-semibold text-fuchsia-400">
                  📅 Same-day slots available
                </p>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.15} direction="right">
              {status === "success" ? (
                <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-8 text-center backdrop-blur-sm">
                  <div className="mb-3 text-5xl">🎉</div>
                  <p className="text-xl font-extrabold text-violet-300">
                    Booking Received!
                  </p>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Thanks for booking! We'll confirm your slot within 24 hours.
                  </p>
                  <button
                    className="btn-primary mt-6"
                    onClick={() => setStatus("idle")}
                  >
                    Book Another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4 rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm"
                  noValidate
                >
                  <div className="mb-2 border-b border-white/5 pb-4">
                    <h4 className="font-extrabold text-gray-900 dark:text-white">
                      Book a Service
                    </h4>
                    <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-600">
                      We confirm within 24 hours.
                    </p>
                  </div>

                  {/* Pre-filled service banner */}
                  {preService && (
                    <div className="flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3">
                      <span className="text-violet-400">📋</span>
                      <span className="text-sm font-semibold text-violet-700 dark:text-violet-300">
                        Booking: {preService}
                        {preSub ? ` → ${preSub}` : ""}
                      </span>
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Full Name
                    </label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Email
                      </label>
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email",
                          },
                        })}
                        type="email"
                        placeholder="you@email.com"
                        className={inputClass}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Phone
                      </label>
                      <input
                        {...register("phone", {
                          required: "Phone is required",
                        })}
                        type="tel"
                        placeholder="+974 …"
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Service
                    </label>
                    <select
                      {...register("service", {
                        required: "Please select a service",
                      })}
                      className={selectClass}
                    >
                      <option value="">— Select a service —</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.service.message}
                      </p>
                    )}
                  </div>

                  {subOptions.length > 0 && (
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Specific Task{" "}
                        <span className="font-normal text-gray-400">
                          (optional — leave blank for full service)
                        </span>
                      </label>
                      <select
                        {...register("subService")}
                        className={selectClass}
                      >
                        <option value="">— Full service (all tasks) —</option>
                        {subOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Preferred Date
                      </label>
                      <input
                        {...register("preferredDate", {
                          required: "Please choose a date",
                        })}
                        type="date"
                        className={inputClass}
                        min={new Date().toISOString().split("T")[0]}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.preferredDate.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Preferred Time
                      </label>
                      <select
                        {...register("preferredTime", {
                          required: "Please choose a time",
                        })}
                        className={selectClass}
                      >
                        <option value="">— Select a time —</option>
                        <option value="7:00 AM">7:00 AM</option>
                        <option value="7:30 AM">7:30 AM</option>
                        <option value="8:00 AM">8:00 AM</option>
                        <option value="8:30 AM">8:30 AM</option>
                        <option value="9:00 AM">9:00 AM</option>
                        <option value="9:30 AM">9:30 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="12:30 PM">12:30 PM</option>
                        <option value="1:00 PM">1:00 PM</option>
                        <option value="1:30 PM">1:30 PM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="2:30 PM">2:30 PM</option>
                        <option value="3:00 PM">3:00 PM</option>
                        <option value="3:30 PM">3:30 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                        <option value="4:30 PM">4:30 PM</option>
                        <option value="5:00 PM">5:00 PM</option>
                      </select>
                      {errors.preferredTime && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.preferredTime.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Property Address
                    </label>
                    <input
                      {...register("address", {
                        required: "Address is required",
                      })}
                      placeholder="Your address in Doha"
                      className={inputClass}
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Notes{" "}
                      <span className="font-normal text-gray-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      {...register("notes")}
                      rows={3}
                      placeholder="Special requirements, access instructions, pets…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending…" : "📅 Request Booking"}
                  </button>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
