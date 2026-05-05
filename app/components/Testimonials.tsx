import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const quotes = [
  {
    quote:
      "GrowthAI replaced an agency, two freelancers, and three SaaS tools. Our paid ROAS went from 2.1× to 6.8× in a single quarter.",
    name: "Maya Chen",
    title: "VP Growth, Halo Skincare",
    initials: "MC",
  },
  {
    quote:
      "The agent shipped 40 ad variants overnight, then auto-killed losers by morning. It's the closest thing to hiring a senior media buyer who never sleeps.",
    name: "Jordan Park",
    title: "Head of Performance, Lumen DTC",
    initials: "JP",
  },
  {
    quote:
      "We localized into 14 markets in two weeks. The native-quality copy is what stunned the regional leads — this isn't translation, it's transcreation.",
    name: "Sofia Alvarez",
    title: "CMO, Rivera & Co.",
    initials: "SA",
  },
  {
    quote:
      "I brief once, GrowthAI ships across email, ads, and SEO with consistent UTMs. Attribution finally tells a coherent story.",
    name: "Daniel Osei",
    title: "Founder, Orbit Analytics",
    initials: "DO",
  },
  {
    quote:
      "Onboarded in 12 minutes. Hit our quarterly pipeline target in three weeks. The board thinks we 3×'d the team.",
    name: "Priya Natarajan",
    title: "Director of Marketing, Northwind",
    initials: "PN",
  },
  {
    quote:
      "It's the only AI tool my team actually uses every day. The plan-and-ship workflow just maps to how growth teams really work.",
    name: "Theo Becker",
    title: "Growth Lead, Forge Robotics",
    initials: "TB",
  },
];

const accentByIndex = [
  "from-violet-400 to-fuchsia-400",
  "from-cyan-400 to-violet-400",
  "from-emerald-400 to-cyan-400",
  "from-rose-400 to-amber-300",
  "from-amber-300 to-rose-400",
  "from-violet-400 to-cyan-400",
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="pill">Loved by growth teams</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              The team behind your team’s{" "}
              <span className="text-gradient">best quarter ever.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={(i % 3) * 80}>
              <figure className="card-glass flex h-full flex-col gap-4 p-6">
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-zinc-200 md:text-[15px]">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br ${accentByIndex[i]} text-xs font-bold text-zinc-900`}
                  >
                    {q.initials}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {q.name}
                    </div>
                    <div className="text-xs text-zinc-400">{q.title}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
