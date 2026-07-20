import {
  BrainCircuit,
  LineChart,
  MessageCircleMore,
  Radar,
  CalendarClock,
  BookOpenCheck,
} from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionContainer from "@/components/shared/SectionContainer";
import SectionTitle from "@/components/shared/SectionTitle";
import SectionDescription from "@/components/shared/SectionDescription";

const features = [
  {
    icon: BrainCircuit,
    title: "Roadmaps built around you",
    description:
      "Tell it your goal, your level, and your deadline. It designs a day-by-day path — not a generic course outline.",
    span: "lg:col-span-2",
  },
  {
    icon: MessageCircleMore,
    title: "A mentor that remembers",
    description:
      "Ask anything, anytime. It recalls your goals, your weak spots, and every conversation before this one.",
    span: "",
  },
  {
    icon: Radar,
    title: "Catches what you're missing",
    description:
      "The moment a topic starts slipping, your plan quietly adjusts to reinforce it before it becomes a gap.",
    span: "",
  },
  {
    icon: LineChart,
    title: "Progress you can actually see",
    description:
      "Study hours, streaks, and milestones rendered as live charts — so momentum is never just a feeling.",
    span: "lg:col-span-2",
  },
  {
    icon: CalendarClock,
    title: "Every day has a next step",
    description:
      "Daily tasks, weekly targets, monthly milestones — always one clear action, never a blank page.",
    span: "",
  },
  {
    icon: BookOpenCheck,
    title: "Any subject, any goal",
    description:
      "Code, languages, exams, certifications. Name it, and the plan is built for exactly that.",
    span: "",
  },
];

export default function Features() {
  return (
    <SectionContainer
      id="features"
      className="relative overflow-hidden bg-slate-950 py-28"
    >
      {/* soft ambient glow, echoes the hero */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      <AnimatedSection className="relative mx-auto max-w-2xl text-center">
        <SectionTitle eyebrow="Why AI Tutor">
          <span className="text-white">
            Not another course library.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
              A mentor that adapts to you.
            </span>
          </span>
        </SectionTitle>
        <SectionDescription>
          <span className="text-white/60">
            Planning, tracking, and real-time guidance — folded into one system
            built around how you actually learn.
          </span>
        </SectionDescription>
      </AnimatedSection>

      <div className="relative mt-16 grid gap-4 lg:grid-cols-3">
        {features.map((feature, i) => (
          <AnimatedSection
            key={feature.title}
            delay={i * 0.08}
            className={feature.span}
          >
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
              {/* gradient glow that appears on hover */}
              <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/0 to-cyan-400/0 opacity-0 blur-2xl transition-opacity duration-300 group-hover:from-indigo-500/30 group-hover:to-cyan-400/30 group-hover:opacity-100" />

              <div className="relative inline-flex rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-3">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="relative mt-5 text-lg font-bold text-white">
                {feature.title}
              </h3>
              <p className="relative mt-2 text-sm leading-6 text-white/55">
                {feature.description}
              </p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
}
