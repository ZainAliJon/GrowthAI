export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span aria-hidden className="relative grid h-8 w-8 place-items-center">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <defs>
            <linearGradient id="lg-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="0.55" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#lg-grad)" />
          <path
            d="M11 21V12.5a4.5 4.5 0 0 1 9 0V14m0 0v7m0-7h-3"
            stroke="#0b0b13"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight">GrowthAI</span>
    </div>
  );
}
