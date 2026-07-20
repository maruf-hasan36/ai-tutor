import {
  Code2,
  Cpu,
  Globe2,
  Calculator,
  Palette,
  TrendingUp,
  Award,
  Atom,
  Sparkles,
  ArrowUpRight,
  Bot,
} from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionContainer from "@/components/shared/SectionContainer";
import SectionTitle from "@/components/shared/SectionTitle";
import SectionDescription from "@/components/shared/SectionDescription";

const categories = [
  {
    icon: Code2,
    name: "Software & Web Engineering",
    description: "Master React, Node, Full-Stack & System Design",
    badge: "Agent v4.2 Active",
  },
  {
    icon: Cpu,
    name: "AI & Machine Learning",
    description: "Explore LLMs, Python, Data Science & Neural Networks",
    badge: "Neural Core Ready",
  },
  {
    icon: Globe2,
    name: "Linguistics & Languages",
    description: "Fluency in English, Spanish, Japanese & more",
    badge: "Polyglot Engine",
  },
  {
    icon: Calculator,
    name: "Advanced Mathematics",
    description: "Calculus, Linear Algebra, Statistics & Logic",
    badge: "Quantum Solvers",
  },
  {
    icon: Palette,
    name: "UI/UX & Visual Design",
    description: "Craft modern interfaces, design systems & 3D art",
    badge: "Generative UI",
  },
  {
    icon: TrendingUp,
    name: "Business & Finance",
    description: "Entrepreneurship, Marketing & Stock Markets",
    badge: "Market Analytics",
  },
  {
    icon: Award,
    name: "Standardized Test Prep",
    description: "Excel in IELTS, GRE, SAT & Competitive Exams",
    badge: "Adaptive Prep",
  },
  {
    icon: Atom,
    name: "Applied Physics & Science",
    description: "Deep dive into Quantum Physics, Chemistry & Bio",
    badge: "Simulations Active",
  },
];

export default function LearningCategories() {
  return (
    <SectionContainer
      id="learning-categories"
      className="relative overflow-hidden bg-(--background) py-28"
    >
      {/* AI Agent Style Ambient Glowing Backgrounds */}
      <div className="pointer-events-none absolute left-1/4 top-10 -z-10 h-72 w-72 rounded-full bg-(--ternary)/15 blur-[140px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 -z-10 h-80 w-80 rounded-full bg-(--secondary)/10 blur-[150px]" />

      {/* Section Header */}
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--ternary)/30 bg-(--ternary)/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--ternary) backdrop-blur-xl">
          <Bot className="h-4 w-4 animate-pulse" />
          AI-Driven Learning Matrices
        </div>

        <SectionTitle className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
          Tailored Roadmaps for Any Domain
        </SectionTitle>

        <SectionDescription className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">
          Select a discipline and deploy an autonomous AI mentor engineered to
          craft your dynamic, real-time progression path.
        </SectionDescription>
      </AnimatedSection>

      {/* Futuristic Grid Cards */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, i) => (
          <AnimatedSection key={category.name} delay={i * 0.05}>
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-white/40 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-(--ternary)/50 hover:bg-white/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              {/* Radial Cyber Glow Highlight on Hover */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-(--ternary)/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl" />

              {/* Top AI Status Badge & Icon */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200/80 bg-white/50 px-2.5 py-0.5 text-[10px] font-semibold text-gray-500 backdrop-blur-md transition-colors group-hover:border-(--ternary)/30 group-hover:text-(--ternary)">
                    <span className="h-1.5 w-1.5 rounded-full bg-(--ternary) animate-ping" />
                    {category.badge}
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100/80 text-gray-400 transition-all duration-300 group-hover:bg-(--ternary) group-hover:text-white group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Main Icon & Titles */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200/60 bg-white/80 text-(--ternary) shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-(--ternary)/40 group-hover:shadow-md">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold leading-tight text-(--primary) transition-colors group-hover:text-(--ternary)">
                    {category.name}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-gray-500">
                  {category.description}
                </p>
              </div>

              {/* Bottom Interactive Trigger Line */}
              <div className="mt-6 flex items-center justify-between border-t border-gray-200/50 pt-4">
                <span className="text-[11px] font-medium text-gray-400 transition-colors group-hover:text-(--primary)">
                  Initialize Agent Path
                </span>
                <Sparkles className="h-3.5 w-3.5 text-gray-300 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:text-(--ternary)" />
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
}
