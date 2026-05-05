import { Reveal } from "./Reveal";

const logos = [
  "Linear",
  "Notion",
  "Vercel",
  "Loom",
  "Ramp",
  "Stripe",
  "Figma",
  "Retool",
  "Plaid",
  "Webflow",
];

function LogoMark({ name }: { name: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2 text-zinc-400 transition-colors hover:text-zinc-200">
      <span className="grid h-6 w-6 place-items-center rounded-md border border-white/10 bg-white/5 text-[10px] font-bold">
        {name.charAt(0)}
      </span>
      <span className="text-base font-semibold tracking-tight">{name}</span>
    </div>
  );
}

export function LogoCloud() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="container-page">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-[0.2em] text-zinc-500">
            Trusted by 8,000+ growth teams
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="marquee mt-8">
            <div className="marquee-track">
              {logos.map((name) => (
                <LogoMark key={`a-${name}`} name={name} />
              ))}
            </div>
            <div aria-hidden className="marquee-track">
              {logos.map((name) => (
                <LogoMark key={`b-${name}`} name={name} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
