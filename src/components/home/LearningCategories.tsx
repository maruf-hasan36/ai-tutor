import {
  Code2,
  Cpu,
  Globe2,
  Calculator,
  Figma,
  TrendingUp,
  Award,
  Atom,
  Sparkles,
  ArrowUpRight,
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
  },
  {
    icon: Cpu,
    name: "AI & Machine Learning",
    description: "Explore LLMs, Python, Data Science & Neural Networks",
  },
  {
    icon: Globe2,
    name: "Linguistics & Languages",
    description: "Fluency in English, Spanish, Japanese & more",
  },
  {
    icon: Calculator,
    name: "Advanced Mathematics",
    description: "Calculus, Linear Algebra, Statistics & Logic",
  },
  {
    icon: Figma,
    name: "UI/UX & Visual Design",
    description: "Craft modern interfaces, design systems & 3D art",
  },
  {
    icon: TrendingUp,
    name: "Business & Finance",
    description: "Entrepreneurship, Marketing & Stock Markets",
  },
  {
    icon: Award,
    name: "Standardized Test Prep",
    description: "Excel in IELTS, GRE, SAT & Competitive Exams",
  },
  {
    icon: Atom,
    name: "Applied Physics & Science",
    description: "Deep dive into Quantum Physics, Chemistry & Bio",
  },
];

export default function LearningCategories() {
  return (
    <SectionContainer
      id="learning-categories"
      className="relative overflow-hidden bg-(--background) py-28"
    >
      {/* Background Decorator */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-(--ternary)/10 blur-[120px]" />

      {/* Section Header */}
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-(--secondary)">
          <Sparkles className="h-3.5 w-3.5" />
          Unlimited Horizons
        </div>

        <SectionTitle className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          Tailored Roadmaps for Any Domain
        </SectionTitle>

        <SectionDescription className="mt-4 text-base text-gray-600 sm:text-lg">
          Choose a discipline and let your personal AI mentor craft an
          interactive, step-by-step learning path engineered for your goals.
        </SectionDescription>
      </AnimatedSection>

      {/* Grid Cards */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, i) => (
          <AnimatedSection key={category.name} delay={i * 0.05}>
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gray-200/80 bg-white/60 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-(--ternary)/40 hover:bg-white hover:shadow-2xl hover:shadow-(--ternary)/10">
              {/* Subtle Top Gradient Line on Hover */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-(--ternary) to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div>
                {/* Header Icon & External Arrow */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--ternary)/10 text-(--ternary) transition-all duration-300 group-hover:scale-110 group-hover:bg-(--ternary) group-hover:text-white">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--ternary)" />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-bold text-(--primary) transition-colors group-hover:text-(--ternary)">
                  {category.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  {category.description}
                </p>
              </div>

              {/* Bottom Subtle Tag */}
              <div className="mt-6 border-t border-gray-100 pt-4">
                <span className="text-[11px] font-medium text-gray-400 group-hover:text-(--primary)">
                  Explore Roadmap →
                </span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
}
