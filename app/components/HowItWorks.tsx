import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Connect your stack",
    body: "One-click integrations for Shopify, HubSpot, Salesforce, GA4, Meta, TikTok, Google Ads, Klaviyo, Mailchimp, and more.",
  },
  {
    n: "02",
    title: "Brief the agent",
    body: "Describe your goal in plain English. GrowthAI proposes a multi-channel plan, creative, audiences, budget, and KPIs.",
  },
  {
    n: "03",
    title: "Approve & ship",
    body: "Review the plan, hit launch. GrowthAI ships every asset across channels — and starts optimizing within hours.",
  },
  {
    n: "04",
    title: "Compound forever",
    body: "The model learns from every test, every channel, every dollar. Performance compounds while you sleep.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-violet-500/[0.04] to-transparent" />
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="pill">How it works</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              From brief to{" "}
              <span className="text-gradient">live campaign in 4 steps.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 text-zinc-400 md:text-lg">
              No prompt engineering. No tab switching. Just outcomes.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="card-glass relative h-full p-6">
                <div className="font-display text-3xl font-semibold tracking-tight text-zinc-700">
                  {s.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {s.body}
                </p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-4 top-7 hidden h-px w-10 bg-gradient-to-r from-violet-400/40 to-transparent lg:block"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
