export function TexasCoverageVisual() {
  const markers = [
    { name: 'Lubbock', x: 112, y: 88 },
    { name: 'El Paso', x: 28, y: 146 },
    { name: 'Dallas / Fort Worth', x: 222, y: 108 },
    { name: 'Austin', x: 204, y: 184 },
    { name: 'San Antonio', x: 184, y: 208 },
    { name: 'Houston', x: 264, y: 198 },
    { name: 'Corpus Christi', x: 218, y: 256 },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="font-display text-sm font-bold text-slate-900">
          Texas Regional Corridors
        </span>
        <span className="text-xs text-slate-500">Metro &amp; Surrounding Towns</span>
      </div>

      <svg
        viewBox="0 0 340 310"
        role="img"
        aria-label="Map diagram of major Texas metro areas covered by the Haulbin directory"
        className="mt-4 w-full h-auto"
      >
        {/* Simplified clean geometric Texas silhouette */}
        <path
          d="M 105 22 L 154 22 L 154 78 L 222 86 L 278 96 L 288 158 L 298 184 L 266 218 L 228 250 L 214 294 L 182 288 L 160 242 L 116 212 L 88 228 L 54 188 L 18 148 L 56 142 L 96 142 L 105 90 Z"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {markers.map((city) => (
          <g key={city.name}>
            <circle cx={city.x} cy={city.y} r="4.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={city.x + 8}
              y={city.y + 3}
              fill="#1E293B"
              fontSize="10"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              {city.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
