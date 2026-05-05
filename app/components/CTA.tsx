"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="card-glass relative overflow-hidden p-8 text-center md:p-16">
            <div aria-hidden className="aurora opacity-90" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                Ship your first AI-optimized campaign{" "}
                <span className="text-gradient">in under 24 hours.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-zinc-300 md:text-lg">
                14-day free trial. No credit card. Cancel any time. Onboarding
                in 12 minutes.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="cta-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-violet-300/50 focus:bg-white/[0.06]"
                />
                <button type="submit" className="btn-primary justify-center">
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
                <li>· No credit card</li>
                <li>· Cancel anytime</li>
                <li>· SOC 2 Type II</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
