import { ArrowRight, Sparkles, PlayCircle, ShieldCheck, Zap } from "lucide-react";
import { Reveal } from "./Reveal";
import { ProductPreview } from "./ProductPreview";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden className="aurora" />
      <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />

      <div className="container-page relative">
        <Reveal>
          <div className="flex justify-center">
            <span className="pill">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span>New · GrowthAI 3.0 — Agents that ship campaigns</span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-balance text-center text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient">AI marketing</span>
            <br className="hidden sm:block" /> on autopilot.
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-center text-base text-zinc-300 md:text-lg">
            GrowthAI plans, writes, ships, and optimizes every campaign — across
            ads, email, SEO, and social. Replace 12 tools with one workspace
            and 10× your output without growing the team.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#cta" className="btn-primary">
              Start free for 14 days
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#how-it-works" className="btn-ghost">
              <PlayCircle className="h-4 w-4" />
              Watch 90-sec demo
            </a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <li className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              SOC 2 Type II
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              Setup in under 5 minutes
            </li>
            <li>No credit card required</li>
          </ul>
        </Reveal>

        <Reveal delay={420}>
          <div className="relative mt-14 md:mt-20">
            <div className="absolute -inset-x-10 -top-10 -bottom-6 -z-10 rounded-[2.5rem] bg-gradient-to-b from-violet-500/15 via-cyan-400/10 to-transparent blur-2xl" />
            <ProductPreview />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
