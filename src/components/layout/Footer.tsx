import { Link } from "react-router-dom";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  PhoneIcon,
} from "../ui/Icons";

const socials = [
  {
    href: "https://facebook.com/itililcleaners",
    label: "Facebook",
    Icon: FacebookIcon,
    color: "hover:border-blue-500/50 hover:bg-blue-500/15 hover:text-blue-500",
  },
  {
    href: "https://instagram.com/itililcleaners",
    label: "Instagram",
    Icon: InstagramIcon,
    color: "hover:border-pink-500/50 hover:bg-pink-500/15 hover:text-pink-500",
  },
  {
    href: "https://tiktok.com/@itililcleaners",
    label: "TikTok",
    Icon: TikTokIcon,
    color:
      "hover:border-gray-400/50 hover:bg-gray-400/15 hover:text-gray-300 dark:hover:text-white",
  },
  {
    href: "https://wa.me/97412345678",
    label: "WhatsApp",
    Icon: WhatsAppIcon,
    color:
      "hover:border-green-500/50 hover:bg-green-500/15 hover:text-green-500",
  },
];

const footerLinks = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-200/60 dark:border-violet-900/30 bg-white dark:bg-[#05050f]">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <Link
              to="/"
              className="text-xl font-black tracking-tight text-gray-900 dark:text-white"
            >
              ITILIL
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                .
              </span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-gray-500">
              ITILIL Cleaners — professional home cleaning, carpet &amp; sofa
              care, and home organisation for busy families across Doha, Qatar.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400/70">
              Quick Links
            </p>
            <ul className="space-y-2">
              {footerLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-gray-500 transition hover:text-violet-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400/70">
              Connect
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {socials.map(({ href, label, Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/5 text-gray-500 transition ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href="tel:+97412345678"
                aria-label="Call us"
                className="flex h-9 items-center gap-1.5 rounded-xl border border-violet-500/20 bg-violet-500/5 px-3 text-gray-500 transition hover:border-violet-500/50 hover:bg-violet-500/15 hover:text-violet-500"
              >
                <PhoneIcon className="h-4 w-4" />
                <span className="text-xs font-semibold">Call Us</span>
              </a>
            </div>
            <Link to="/contact" className="btn-primary mt-4 inline-flex">
              Book a Clean ✦
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-violet-200/60 dark:border-violet-900/20 pt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-600">
            © {new Date().getFullYear()}{" "}
            <span className="text-violet-500">ITILIL Cleaners</span>. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
