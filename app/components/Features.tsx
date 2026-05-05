import {
  Wand2,
  Target,
  LineChart,
  Workflow,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  {
    icon: Wand2,
    title: "On-brand content, instantly",
    body: "Train GrowthAI on your voice, products, and audiences. Generate ads, emails, blogs, and social — always on-brand, always in-channel.",
    accent: "from-violet-400/30 to-fuchsia-400/10",
  },
  {
    icon: Target,
    title: "Audience targeting that adapts",
    body: "Real-time signals refine segments hourly. Stop guessing who to target — let the model find your highest-LTV cohorts.",
    accent: "from-cyan-400/30 to-violet-400/10",
  },
  {
    icon: LineChart,
    title: "Spend optimization, automated",
    body: "GrowthAI rebalances budgets across Meta, TikTok, and Google to maximize ROAS — with guardrails you control.",
    accent: "from-emerald-400/30 to-cyan-400/10",
  },
  {
    icon: Workflow,
    title: "Multi-channel campaigns in one flow",
    body: "Brief once. Ship across ads, email, SEO, and social. Every asset stays connected — including UTMs and attribution.",
    accent: "from-rose-400/30 to-amber-300/10",
  },
  {
    icon: Globe2,
    title: "Localized for 40+ markets",
    body: "Translate, transcreate, and culturally adapt every campaign. Native quality — without an agency on retainer.",
    accent: "from-amber-300/30 to-rose-400/10",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade by default",
    body: "SOC 2 Type II, SSO, audit logs, role-based access, and a no-train-on-your-data guarantee. Built for teams that ship safely.",
    accent: "from-violet-400/30 to-cyan-400/10",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="pill">Platform</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              One workspace.
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient">Every channel.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 text-pretty text-zinc-400 md:text-lg">
              Replace 12 disconnected tools with a single AI-native platform
              your whole team — and your CFO — will love.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <article className="card-glass group relative h-full overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-0.5">
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${f.accent} blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative">
                  <div className="inline-grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <f.icon className="h-5 w-5 text-violet-200" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {f.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
