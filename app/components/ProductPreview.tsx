import {
  TrendingUp,
  Target,
  Mail,
  Megaphone,
  Sparkles,
  CheckCircle2,
  Zap,
} from "lucide-react";

export function ProductPreview() {
  return (
    <div className="card-glass ring-glow mx-auto max-w-6xl overflow-hidden">
      {/* Top window chrome */}
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          app.growthai.com / campaigns
        </div>
        <div className="text-xs text-zinc-500">v3.0</div>
      </div>

      {/* App body */}
      <div className="grid grid-cols-12 gap-0">
        {/* Sidebar */}
        <aside className="col-span-3 hidden border-r border-white/5 p-4 md:block lg:col-span-2">
          <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            Workspace
          </div>
          <ul className="mt-3 space-y-1 text-sm">
            {[
              { icon: Sparkles, label: "Campaigns", active: true },
              { icon: Megaphone, label: "Ads" },
              { icon: Mail, label: "Email" },
              { icon: Target, label: "SEO" },
              { icon: TrendingUp, label: "Analytics" },
            ].map((it) => (
              <li
                key={it.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                  it.active
                    ? "bg-white/5 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <it.icon className="h-3.5 w-3.5" />
                <span>{it.label}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main column */}
        <div className="col-span-12 p-4 md:col-span-9 md:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-zinc-400">Campaign</div>
              <div className="text-base font-semibold">Q4 Product launch</div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          {/* Stats row */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Reach", value: "2.4M", trend: "+38%" },
              { label: "CTR", value: "5.7%", trend: "+1.2pt" },
              { label: "ROAS", value: "6.1x", trend: "+0.8x" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
              >
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                  {s.label}
                </div>
                <div className="mt-1 text-lg font-semibold">{s.value}</div>
                <div className="text-[11px] text-emerald-400">{s.trend}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-zinc-300">
                Performance · 30d
              </div>
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  GrowthAI
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-zinc-500" />
                  Baseline
                </span>
              </div>
            </div>
            <svg viewBox="0 0 600 160" className="mt-3 h-32 w-full">
              <defs>
                <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="line" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
              {/* grid lines */}
              {[40, 80, 120].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="600"
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
              ))}
              {/* baseline */}
              <path
                d="M0,120 C60,118 120,116 180,114 S300,110 360,108 S480,104 600,100"
                fill="none"
                stroke="rgba(161,161,170,0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {/* growthai area */}
              <path
                d="M0,130 C60,120 120,108 180,96 C240,84 300,60 360,52 C420,44 480,30 600,18 L600,160 L0,160 Z"
                fill="url(#area)"
              />
              <path
                d="M0,130 C60,120 120,108 180,96 C240,84 300,60 360,52 C420,44 480,30 600,18"
                fill="none"
                stroke="url(#line)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="600" cy="18" r="4" fill="#22d3ee" />
              <circle cx="600" cy="18" r="9" fill="#22d3ee" fillOpacity="0.18" />
            </svg>
          </div>
        </div>

        {/* Right rail / agent */}
        <aside className="col-span-12 border-t border-white/5 p-4 md:col-span-12 md:p-6 lg:col-span-3 lg:border-l lg:border-t-0">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-cyan-400 text-[10px] font-bold text-zinc-900">
              AI
            </span>
            GrowthAI Agent
          </div>

          <div className="mt-3 space-y-2.5">
            {[
              {
                icon: CheckCircle2,
                tone: "text-emerald-400",
                title: "Generated 14 ad variants",
                meta: "Meta · TikTok · Google",
              },
              {
                icon: Zap,
                tone: "text-amber-300",
                title: "Reallocated $2.4k to TikTok",
                meta: "+38% projected ROAS",
              },
              {
                icon: Mail,
                tone: "text-cyan-300",
                title: "Drafted 3-step nurture",
                meta: "Awaiting your review",
              },
            ].map((it) => (
              <div
                key={it.title}
                className="rounded-lg border border-white/5 bg-white/[0.02] p-3"
              >
                <div className="flex items-start gap-2">
                  <it.icon className={`mt-0.5 h-4 w-4 shrink-0 ${it.tone}`} />
                  <div>
                    <div className="text-xs font-medium text-zinc-100">
                      {it.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500">
                      {it.meta}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-violet-400/20 bg-violet-500/5 p-3">
            <div className="text-[11px] font-medium text-violet-200">
              Suggestion
            </div>
            <div className="mt-1 text-xs text-zinc-300">
              Pause underperforming ad set
              <span className="text-zinc-100"> &quot;Audience-3&quot;</span>?
              Saves est. $480/wk.
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-900"
              >
                Apply
              </button>
              <button
                type="button"
                className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-zinc-300"
              >
                Dismiss
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
