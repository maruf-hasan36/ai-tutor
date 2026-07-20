import Link from "next/link";
import { Globe, MessageCircle, Rss, Mail } from "lucide-react";

const linkGroups = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Learning Categories", href: "#learning-categories" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Explore Roadmaps", href: "/explore-roadmaps" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

function AiTutorLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id="aiTutorGradientFooter"
          x1="4"
          y1="6"
          x2="60"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id="aiTutorShineFooter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#aiTutorGradientFooter)" />
      <circle cx="32" cy="32" r="30" fill="url(#aiTutorShineFooter)" />
      <circle
        cx="32"
        cy="32"
        r="29.25"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      <path d="M32 17L54 26.5L32 36L10 26.5L32 17Z" fill="#FFFFFF" />
      <path
        d="M20 30.5V39.5C20 39.5 24 44 32 44C40 44 44 39.5 44 39.5V30.5L32 35.5L20 30.5Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M48 28.5V38"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="48" cy="40" r="2" fill="#FFFFFF" />

      <path
        d="M32 6L34.3 11.7L40 14L34.3 16.3L32 22L29.7 16.3L24 14L29.7 11.7L32 6Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950">
      {/* faint ambient glow, consistent with hero/features */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-0 right-1/4 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      </div>

      <div className="relative container mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold text-white"
            >
              <AiTutorLogo />
              AI Tutor
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/50">
              The AI mentor that plans your path, tracks your progress, and
              keeps you moving — one clear step at a time.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Globe, href: "/", label: "Website" },
                { icon: Rss, href: "/blog", label: "Blog" },
                { icon: MessageCircle, href: "/contact", label: "Community" },
                {
                  icon: Mail,
                  href: "mailto:hello@aitutor.com",
                  label: "Email",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 backdrop-blur-md transition-colors hover:border-cyan-300/30 hover:bg-white/10 hover:text-cyan-300"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-bold text-white">{group.title}</p>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition-colors hover:text-cyan-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          © {new Date().getFullYear()} AI Tutor. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
