export function HeroInfographic() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Independent Comparison Framework</p>
          <p className="mt-0.5 font-display text-base font-bold text-slate-900">
            How Haulbin Evaluates Rental Options
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-amber-700">TEXAS</span>
      </div>

      {/* Architectural Roll-Off Container Capacity Diagram */}
      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-medium text-slate-500">Standard Roll-Off Capacity Spectrum</p>
        <svg
          viewBox="0 0 420 130"
          role="img"
          aria-label="Illustration comparing 10-yard, 20-yard, 30-yard, and 40-yard roll-off dumpster container profiles"
          className="mt-3 w-full h-auto"
        >
          {/* Baseline */}
          <line x1="12" y1="108" x2="408" y2="108" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* 10-Yard */}
          <g>
            <polygon points="20,104 20,78 76,78 82,104" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
            <line x1="38" y1="78" x2="38" y2="104" stroke="#94A3B8" strokeWidth="1" />
            <line x1="58" y1="78" x2="58" y2="104" stroke="#94A3B8" strokeWidth="1" />
            <text x="51" y="122" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              10 yd
            </text>
          </g>

          {/* 20-Yard */}
          <g>
            <polygon points="104,104 104,64 178,64 186,104" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            <line x1="128" y1="64" x2="128" y2="104" stroke="#64748B" strokeWidth="1" />
            <line x1="154" y1="64" x2="154" y2="104" stroke="#64748B" strokeWidth="1" />
            <text x="145" y="122" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              20 yd
            </text>
          </g>

          {/* 30-Yard */}
          <g>
            <polygon points="208,104 208,48 292,48 302,104" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
            <line x1="236" y1="48" x2="236" y2="104" stroke="#D97706" strokeWidth="1" />
            <line x1="264" y1="48" x2="264" y2="104" stroke="#D97706" strokeWidth="1" />
            <text x="255" y="122" textAnchor="middle" fill="#92400E" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              30 yd
            </text>
          </g>

          {/* 40-Yard */}
          <g>
            <polygon points="322,104 322,28 398,28 408,104" fill="#0F172A" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="348" y1="28" x2="348" y2="104" stroke="#334155" strokeWidth="1" />
            <line x1="374" y1="28" x2="374" y2="104" stroke="#334155" strokeWidth="1" />
            <text x="365" y="122" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              40 yd
            </text>
          </g>
        </svg>
      </div>

      {/* Four Core Evaluation Dimensions */}
      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <dt className="text-sm font-semibold text-slate-900">Customer Experiences</dt>
          <dd className="mt-1 text-xs leading-relaxed text-slate-600">
            Look beyond ratings to examine communication, reliability, and issue resolution.
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <dt className="text-sm font-semibold text-slate-900">Pricing Clarity</dt>
          <dd className="mt-1 text-xs leading-relaxed text-slate-600">
            Compare flat-rate vs. weight-based structures, overage terms, and rental windows.
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <dt className="text-sm font-semibold text-slate-900">Delivery &amp; Pickup</dt>
          <dd className="mt-1 text-xs leading-relaxed text-slate-600">
            Evaluate scheduling consistency, site access needs, and turnaround expectations.
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <dt className="text-sm font-semibold text-slate-900">Local Coverage</dt>
          <dd className="mt-1 text-xs leading-relaxed text-slate-600">
            Identify independent Texas operators serving your specific metro, town, or rural road.
          </dd>
        </div>
      </dl>
    </div>
  );
}
