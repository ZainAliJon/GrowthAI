import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "How is GrowthAI different from a generic AI writer?",
    a: "GrowthAI isn't just a generator — it's a closed-loop system. It plans campaigns, ships across channels, measures performance, and reallocates spend. Generic writers stop at a draft; GrowthAI optimizes outcomes.",
  },
  {
    q: "Will GrowthAI replace my marketing team?",
    a: "No — it makes them dramatically more effective. Customers report 8–12 hours saved per campaign, freeing the team to focus on strategy, brand, and high-leverage work.",
  },
  {
    q: "Do you train your models on my data?",
    a: "Never. Your data, prompts, and outputs are yours. We support customer-managed encryption keys and offer no-train guarantees on every plan, including a self-hosted option for Enterprise.",
  },
  {
    q: "Which channels and tools does it integrate with?",
    a: "Meta, TikTok, Google Ads, LinkedIn Ads, GA4, Shopify, HubSpot, Salesforce, Klaviyo, Mailchimp, Webflow, Notion, Slack, and 60+ more — with a public API for everything else.",
  },
  {
    q: "How fast can my team get value?",
    a: "Most teams ship their first AI-optimized campaign within 24 hours of signup. Onboarding is self-serve and takes about 12 minutes; Enterprise customers get a dedicated launch engineer.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days, no credit card required. You'll have full access to the Growth plan during the trial.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="pill">FAQ</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Frequently asked{" "}
                <span className="text-gradient">questions</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-3 text-sm text-zinc-400">
                Can&apos;t find what you&apos;re looking for?{" "}
                <a
                  href="#"
                  className="text-violet-300 underline-offset-4 hover:underline"
                >
                  Talk to our team
                </a>
                .
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              {faqs.map((f, i) => (
                <li key={f.q}>
                  <Reveal delay={i * 40}>
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-6 px-5 py-5 text-left text-base font-medium text-white transition-colors hover:bg-white/[0.02] md:px-6 md:py-6">
                        <span>{f.q}</span>
                        <span
                          aria-hidden
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-300 transition-transform duration-300 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <div className="px-5 pb-6 pr-12 text-sm leading-relaxed text-zinc-400 md:px-6">
                        {f.a}
                      </div>
                    </details>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
