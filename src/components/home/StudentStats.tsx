"use client";

import { Users, FileText, Clock, Trophy, Activity, Zap } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionContainer from "@/components/shared/SectionContainer";
import SectionTitle from "@/components/shared/SectionTitle";
import { motion } from "framer-motion";

const stats = [
  {
    icon: Users,
    value: "12,000+",
    label: "Active Learners",
    metric: "+18% this month",
    progress: 85,
  },
  {
    icon: FileText,
    value: "45,000+",
    label: "AI Study Plans",
    metric: "Real-time sync",
    progress: 92,
  },
  {
    icon: Clock,
    value: "1.2M+",
    label: "Study Hours Tracked",
    metric: "Optimized focus",
    progress: 78,
  },
  {
    icon: Trophy,
    value: "94%",
    label: "Goal Completion",
    metric: "High accuracy",
    progress: 94,
  },
];

export default function StudentStats() {
  return (
    <SectionContainer
      className="relative overflow-hidden bg-(--background) py-28 border-y border-white/10"
      containerClassName="relative max-w-6xl"
    >
      {/* Background Cyber Ambient Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--ternary)/10 blur-[150px]" />
      <div className="pointer-events-none absolute -left-20 top-1/3 -z-10 h-72 w-72 rounded-full bg-(--secondary)/10 blur-[130px]" />

      {/* Header Section */}
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--ternary)/30 bg-(--ternary)/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--ternary) backdrop-blur-xl">
          <Activity className="h-3.5 w-3.5 animate-pulse" />
          Real-Time Agent Analytics
        </div>

        <SectionTitle
          eyebrow=""
          titleClassName="text-3xl font-black tracking-tight sm:text-5xl mt-4 text-(--primary)"
        >
          Empowering Learners Worldwide
        </SectionTitle>

        <p className="mt-4 text-center text-base text-gray-500 sm:text-lg">
          Our autonomous AI mentor monitors progress and optimizes study
          roadmaps to accelerate learning outcomes for thousands of students
          daily.
        </p>
      </AnimatedSection>

      {/* Stats Cards Grid */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <AnimatedSection key={stat.label} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/40 p-7 backdrop-blur-xl transition-all duration-300 hover:border-(--ternary)/40 hover:bg-white/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            >
              {/* Radial Glow Highlight on Hover */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-(--ternary)/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl" />

              {/* Header Status & Metric Indicator */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-(--ternary) animate-ping" />
                  {stat.metric}
                </span>
                <Zap className="h-4 w-4 text-gray-300 transition-colors group-hover:text-(--ternary)" />
              </div>

              {/* Main Icon & Number */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200/60 bg-white/80 text-(--ternary) shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-(--ternary)/40">
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-4xl font-extrabold tracking-tight text-(--primary)">
                  {stat.value}
                </h3>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {stat.label}
                </p>
              </div>

              {/* Cyber Progress Indicator */}
              <div className="mt-6 pt-4 border-t border-gray-200/50">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200/60">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.progress}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-(--secondary) to-(--ternary)"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
}
