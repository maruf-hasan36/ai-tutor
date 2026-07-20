"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Search, Sparkles, Star, Users, Zap } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import SectionContainer from "@/components/shared/SectionContainer";

const QUICK_CATEGORIES = ["All", ...CATEGORIES.slice(0, 6)];

const STATS = [
  { icon: Users, label: "50K+ learners", position: "left" as const },
  { icon: Zap, label: "1,200+ roadmaps", position: "right" as const },
  { icon: Star, label: "4.9 average rating", position: "left" as const },
];

export default function Hero() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: SubmitEvent) => {
    e.preventDefault();
    const query = search.trim();
    router.push(
      query
        ? `/explore-roadmaps?search=${encodeURIComponent(query)}`
        : "/explore-roadmaps",
    );
  };

  const handleCategoryClick = (category: string) => {
    router.push(
      category === "All"
        ? "/explore-roadmaps"
        : `/explore-roadmaps?category=${encodeURIComponent(category)}`,
    );
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 pt-28 pb-32 sm:pt-36 sm:pb-40">
      {/* aurora mesh background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-indigo-600/40 blur-[120px]" />
        <div className="absolute -top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/30 blur-[120px]" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-violet-600/30 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <SectionContainer containerClassName="relative max-w-5xl text-center">
        {/* floating glass stat chips — desktop only, asymmetric placement */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="absolute top-6 left-0 hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md lg:flex"
        >
          <Users className="h-3.5 w-3.5 text-cyan-300" />
          50K+ learners growing daily
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="absolute top-24 right-0 hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md lg:flex"
        >
          <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
          4.9/5 from real learners
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Your learning, mapped by AI
          </span>

          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Stop guessing.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
              Start mastering
            </span>{" "}
            anything.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
            Tell your AI tutor what you want to learn. It builds the roadmap,
            adapts to your pace, and keeps you moving — one clear step at a
            time.
          </p>

          <form onSubmit={handleSearch} className="mx-auto mt-10 max-w-xl">
            <div className="group relative rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-xl transition-colors focus-within:border-cyan-300/50">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-white/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Try 'System Design' or 'UI/UX for beginners'"
                  className="h-12 w-full rounded-xl bg-transparent pr-32 pl-12 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03]"
                >
                  Build my path
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </form>

          <div className="mt-8">
            <p className="text-xs font-semibold tracking-widest text-white/35 uppercase">
              Popular starting points
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {QUICK_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/70 backdrop-blur-md transition-all hover:border-cyan-300/40 hover:bg-white/10 hover:text-white"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </SectionContainer>
    </section>
  );
}
