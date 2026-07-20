import { Star, Quote, Bot, Sparkles, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionContainer from "@/components/shared/SectionContainer";
import SectionTitle from "@/components/shared/SectionTitle";

const testimonials = [
  {
    name: "Amara Okafor",
    role: "Learning JavaScript & React",
    quote:
      "My AI mentor broke React down into an interactive plan I could actually follow. I finally master complex hooks instead of endlessly copying tutorials.",
    initials: "AO",
    verified: "Verified Roadmap Completion",
  },
  {
    name: "Daniel Kim",
    role: "Preparing for GRE",
    quote:
      "The adaptive daily routine kept me consistent for the first time. The AI noticed I was weak on quant and dynamically re-calibrated my schedule.",
    initials: "DK",
    verified: "Score Target Reached",
  },
  {
    name: "Priya Nair",
    role: "Learning UI/UX Design",
    quote:
      "I love that the interactive mentor retains contextual memory of everything I've learned. It genuinely feels like having an elite dedicated tutor.",
    initials: "PN",
    verified: "Portfolio Milestone Met",
  },
];

function StarRow() {
  return (
    <div className="flex gap-1 text-(--ternary)">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className="h-4 w-4 fill-current drop-shadow-[0_0_8px_rgba(255,200,0,0.4)]"
        />
      ))}
    </div>
  );
}

function Avatar({
  initials,
  size = "md",
}: {
  initials: string;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-(--ternary) via-(--secondary) to-(--primary) font-bold text-white shadow-md ${
        size === "lg" ? "h-14 w-14 text-lg" : "h-11 w-11 text-sm"
      }`}
    >
      <span className="relative z-10">{initials}</span>
      {/* Glow Behind Avatar */}
      <div className="absolute inset-0 rounded-2xl bg-(--ternary) blur-sm opacity-40" />
    </div>
  );
}

export default function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <SectionContainer className="relative overflow-hidden bg-(--background) py-28 border-t border-white/10">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute right-10 top-1/4 -z-10 h-80 w-80 rounded-full bg-(--ternary)/10 blur-[140px]" />
      <div className="pointer-events-none absolute left-10 bottom-10 -z-10 h-80 w-80 rounded-full bg-(--secondary)/10 blur-[150px]" />

      {/* Header */}
      <AnimatedSection className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--ternary)/30 bg-(--ternary)/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-(--ternary) backdrop-blur-xl">
          <Bot className="h-4 w-4 animate-pulse" />
          Autonomous Feedback Matrix
        </div>

        <SectionTitle className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
          Loved by Learners Building Real Skills
        </SectionTitle>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-gray-500">
          <StarRow />
          <span className="font-extrabold text-(--primary)">4.9 / 5.0</span>
          <span>• Verified Feedback from Active AI Learners</span>
        </div>
      </AnimatedSection>

      {/* Testimonials Grid */}
      <div className="mt-16 grid gap-6 lg:grid-cols-5">
        {/* Featured Card */}
        <AnimatedSection className="lg:col-span-3">
          <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-white/40 p-8 backdrop-blur-xl transition-all duration-500 hover:border-(--ternary)/50 hover:bg-white/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] sm:p-10">
            {/* Top Hover Ambient Lighting */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-(--ternary)/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl" />

            <Quote
              className="absolute top-6 right-6 h-28 w-28 text-gray-200/40 pointer-events-none transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1}
            />

            <div className="relative flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <StarRow />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200/80 bg-white/60 px-3 py-1 text-[11px] font-semibold text-gray-500 backdrop-blur-md">
                    <CheckCircle2 className="h-3.5 w-3.5 text-(--ternary)" />
                    {featured.verified}
                  </span>
                </div>

                <blockquote className="mt-8 text-xl font-medium leading-relaxed text-(--primary) sm:text-2xl">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-10 flex items-center gap-4 border-t border-gray-200/50 pt-6">
                <Avatar initials={featured.initials} size="lg" />
                <div>
                  <p className="text-base font-bold text-(--primary)">
                    {featured.name}
                  </p>
                  <p className="text-xs font-medium text-gray-500">
                    {featured.role}
                  </p>
                </div>
              </figcaption>
            </div>
          </figure>
        </AnimatedSection>

        {/* Sub Cards */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {rest.map((t, i) => (
            <AnimatedSection
              key={t.name}
              delay={(i + 1) * 0.1}
              className="flex flex-1"
            >
              <figure className="group relative flex h-full flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-white/40 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-(--ternary)/40 hover:bg-white/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                <div>
                  <div className="flex items-center justify-between">
                    <StarRow />
                    <Sparkles className="h-4 w-4 text-gray-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:text-(--ternary)" />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-gray-600">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-200/50 pt-4">
                  <Avatar initials={t.initials} />
                  <div>
                    <p className="text-sm font-bold text-(--primary)">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
