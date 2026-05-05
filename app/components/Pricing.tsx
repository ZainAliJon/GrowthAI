"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

type Cycle = "monthly" | "annual";

const tiers = [
  {
    name: "Starter",
    blurb: "For solo founders & small teams getting their first wins.",
    monthly: 29,
    annual: 23,
    cta: "Start free",
    features: [
      "1 brand workspace",
      "Up to 50k AI words / month",
      "Ads, email, social, SEO modules",
      "Native integrations (10)",
      "Email support",
    ],
  },
  {
    name: "Growth",
    blurb: "For growth teams scaling across multiple channels.",
    monthly: 99,
    annual: 79,
    popular: true,
    cta: "Start 14-day trial",
    features: [
      "5 brand workspaces",
      "Unlimited AI generation",
      "Auto-optimization + budget agent",
      "Unlimited integrations",
      "A/B testing & multivariate",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For brands with complex needs, multiple regions, and security reviews.",
    monthly: null,
    annual: null,
    cta: "Talk to sales",
    features: [
      "Unlimited workspaces & seats",
      "SSO, SCIM, audit logs",
      "Custom data residency",
      "Dedicated success manager",
      "Bring-your-own-model",
      "Premium SLA",
    ],
  },
];

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("annual");

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="pill">Pricing</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Simple pricing.{" "}
              <span className="text-gradient">Outsized returns.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 text-zinc-400 md:text-lg">
              Replace 12 tools and a freelancer or two. Most teams break even in
              the first month.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-7 inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm">
              {(["monthly", "annual"] as Cycle[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCycle(c)}
                  className={`relative rounded-full px-4 py-1.5 capitalize transition-colors ${
                    cycle === c
                      ? "bg-white text-zinc-900"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {c}
                  {c === "annual" && (
                    <span
                      className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                        cycle === c
                          ? "bg-zinc-900 text-emerald-300"
                          : "bg-emerald-400/10 text-emerald-300"
                      }`}
                    >
                      −20%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
          {tiers.map((t, i) => {
            const price = cycle === "monthly" ? t.monthly : t.annual;
            const isPopular = t.popular;
            return (
              <Reveal key={t.name} delay={i * 80}>
                <article
                  className={`card-glass relative flex h-full flex-col p-6 md:p-8 ${
                    isPopular ? "ring-glow" : ""
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 px-3 py-1 text-[11px] font-semibold text-zinc-900">
                        <Sparkles className="h-3 w-3" />
                        Most popular
                      </span>
                    </div>
                  )}

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {t.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{t.blurb}</p>
                  </div>

                  <div className="mt-6 flex items-end gap-1">
                    {price !== null ? (
                      <>
                        <span className="text-5xl font-semibold tracking-tight text-white">
                          ${price}
                        </span>
                        <span className="mb-2 text-sm text-zinc-400">
                          /seat /mo
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-semibold tracking-tight text-white">
                        Custom
                      </span>
                    )}
                  </div>
                  {price !== null && cycle === "annual" && (
                    <div className="mt-1 text-xs text-zinc-500">
                      Billed annually. Cancel anytime.
                    </div>
                  )}

                  <a
                    href="#cta"
                    className={`mt-6 ${
                      isPopular ? "btn-primary" : "btn-ghost"
                    } justify-center`}
                  >
                    {t.cta}
                  </a>

                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
