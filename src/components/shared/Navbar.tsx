"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const publicLinks = [
  { label: "Explore Roadmaps", href: "/explore-roadmaps" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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
          id="aiTutorGradient"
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
        <linearGradient id="aiTutorShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* soft glass backing */}
      <circle cx="32" cy="32" r="30" fill="url(#aiTutorGradient)" />
      <circle cx="32" cy="32" r="30" fill="url(#aiTutorShine)" />
      <circle
        cx="32"
        cy="32"
        r="29.25"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* graduation cap */}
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

      {/* AI spark */}
      <path
        d="M32 6L34.3 11.7L40 14L34.3 16.3L32 22L29.7 16.3L24 14L29.7 11.7L32 6Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/60 backdrop-blur-xl backdrop-saturate-150 shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-(--primary)"
        >
          <AiTutorLogo />
          AI Tutor
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {publicLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                pathname === link.href
                  ? "font-semibold text-(--primary)"
                  : "font-medium text-gray-600 hover:text-(--primary)"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {isPending ? (
          <div className="h-9 w-24 animate-pulse rounded-lg bg-white/50 backdrop-blur-sm" />
        ) : session?.user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 rounded-full border border-white/30 bg-white/40 p-1 pr-2 backdrop-blur-md transition-colors hover:bg-white/70"
            >
              {session.user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={session?.user?.image}
                  alt={session?.user?.name || "user"}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--primary)/10 text-sm font-bold text-(--primary)">
                  {session?.user?.name?.charAt(0).toUpperCase() ?? "S"}
                </div>
              )}
              <span className="hidden text-sm font-semibold text-(--primary) sm:block">
                {session?.user?.name}
              </span>
              <ChevronDown className="hidden h-4 w-4 text-(--secondary) sm:block" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-white/30 bg-white/70 py-2 shadow-xl backdrop-blur-xl backdrop-saturate-150">
                <Link
                  href="/dashboard"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-(--secondary) hover:bg-white/60"
                >
                  <LayoutDashboard className="h-4 w-4 text-(--secondary)" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-red-500 hover:bg-red-50/60"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-5">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-(--primary)"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-white/30 bg-(--ternary)/90 px-5 py-2.5 text-sm font-bold text-white shadow-md backdrop-blur-sm transition-all hover:bg-(--ternary) hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
