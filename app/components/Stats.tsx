import { Reveal } from "./Reveal";

const stats = [
  { value: "6.4×", label: "Average ROAS within 90 days" },
  { value: "12hr", label: "Avg time saved per campaign" },
  { value: "78%", label: "Lower CAC vs. agency baseline" },
  { value: "8,000+", label: "Growth teams shipping daily" },
];

export function Stats() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="container-page">
        <div className="card-glass overflow-hidden p-6 md:p-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="text-center">
                  <div className="num-shimmer text-4xl font-semibold tracking-tight md:text-5xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-xs text-zinc-400 md:text-sm">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
