/* Illustrated covers for the project cards, drawn in the site's colours.
   Swap them for real screenshots later if you like (an <img> in .cover works the same). */

const CODE = [
  { indent: 0, segs: [[46, "#93b4f8"], [74, "#cbd5e1"], [30, "#64748b"]] },
  { indent: 1, segs: [[34, "#7dd3fc"], [52, "#e2e8f0"], [22, "#64748b"]] },
  { indent: 1, segs: [[28, "#93b4f8"], [96, "#cbd5e1"]] },
  { indent: 2, segs: [[36, "#7dd3fc"], [70, "#e2e8f0"]] },
  { indent: 2, segs: [[22, "#93b4f8"], [48, "#a7c4f9"], [34, "#e2e8f0"]] },
  { indent: 3, segs: [[52, "#7dd3fc"], [60, "#cbd5e1"]] },
  { indent: 2, segs: [[12, "#64748b"]] },
  { indent: 2, segs: [[64, "#e2e8f0"], [40, "#a7c4f9"]] },
  { indent: 1, segs: [[12, "#64748b"]] },
  { indent: 0, segs: [[118, "#64748b"]] },
];

function DsaForgeCover() {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Illustration of the DSA Forge code editor with an AI coach giving a hint">
      <defs>
        <filter id="pf-dsa-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#0f1b33" floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="360" fill="#e6ecf6" />
      <circle cx="590" cy="38" r="92" fill="#ffffff" opacity="0.5" />
      <circle cx="36" cy="330" r="72" fill="#ffffff" opacity="0.35" />

      {/* Editor window */}
      <g filter="url(#pf-dsa-shadow)">
        <rect x="54" y="48" width="380" height="268" rx="16" fill="#0f1b33" />
      </g>
      <path d="M54 64a16 16 0 0 1 16-16h348a16 16 0 0 1 16 16v16H54z" fill="#17264a" />
      <circle cx="76" cy="64" r="5" fill="#94a3b8" />
      <circle cx="93" cy="64" r="5" fill="#94a3b8" />
      <circle cx="110" cy="64" r="5" fill="#94a3b8" />
      <rect x="140" y="58" width="86" height="12" rx="6" fill="#243660" />
      <rect x="366" y="55.5" width="56" height="17" rx="8.5" fill="#1d4ed8" />
      <text x="394" y="67.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" letterSpacing="0.6">
        RUN
      </text>

      <rect x="54" y="168" width="380" height="19" fill="#1b2c52" />
      {CODE.map((row, i) => {
        const y = 98 + i * 19;
        let x = 98 + row.indent * 16;
        return (
          <g key={i}>
            <rect x="72" y={y} width="10" height="6" rx="3" fill="#334870" />
            {row.segs.map(([w, color], j) => {
              const seg = <rect key={j} x={x} y={y} width={w} height="6" rx="3" fill={color} />;
              x += w + 7;
              return seg;
            })}
          </g>
        );
      })}
      <rect x="256" y="173" width="2" height="12" rx="1" fill="#7dd3fc" />

      {/* AI coach */}
      <g filter="url(#pf-dsa-shadow)">
        <rect x="356" y="136" width="236" height="152" rx="18" fill="#ffffff" />
      </g>
      <circle cx="384" cy="166" r="14" fill="#1d4ed8" />
      <path d="M384 157.5l2.4 6 6 2.5-6 2.5-2.4 6-2.4-6-6-2.5 6-2.5z" fill="#ffffff" />
      <text x="406" y="163" fontSize="12" fontWeight="800" fill="#0f1b33">
        AI coach
      </text>
      <text x="406" y="178" fontSize="9.5" fill="#7c8798">
        Hints, never the answer
      </text>
      <rect x="374" y="198" width="198" height="8" rx="4" fill="#e8eef8" />
      <rect x="374" y="214" width="172" height="8" rx="4" fill="#e8eef8" />
      <rect x="374" y="230" width="120" height="8" rx="4" fill="#e8eef8" />
      <rect x="374" y="254" width="96" height="22" rx="11" fill="#eaf0fe" />
      <text x="422" y="268.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4ed8">
        Next hint →
      </text>
    </svg>
  );
}

const POINTS = [
  [100, 284],
  [137, 268],
  [174, 274],
  [211, 246],
  [248, 254],
  [285, 228],
  [322, 236],
  [359, 214],
  [396, 222],
];
const LINE = POINTS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const AREA = `${LINE} L396 292 L100 292 Z`;

function GithubDashboardCover() {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Illustration of the GitHub activity dashboard with stats, a trend chart and top repositories">
      <defs>
        <filter id="pf-gh-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#0f1b33" floodOpacity="0.2" />
        </filter>
      </defs>

      <rect width="640" height="360" fill="#e6ecf6" />
      <circle cx="64" cy="36" r="84" fill="#ffffff" opacity="0.35" />
      <circle cx="604" cy="336" r="92" fill="#ffffff" opacity="0.3" />

      {/* Window */}
      <g filter="url(#pf-gh-shadow)">
        <rect x="56" y="52" width="528" height="272" rx="18" fill="#ffffff" />
      </g>
      <circle cx="80" cy="74" r="4.5" fill="#cbd5e1" />
      <circle cx="95" cy="74" r="4.5" fill="#cbd5e1" />
      <circle cx="110" cy="74" r="4.5" fill="#cbd5e1" />
      <rect x="132" y="69" width="110" height="10" rx="5" fill="#eef2f8" />
      <line x1="56" y1="92" x2="584" y2="92" stroke="#e8edf5" />

      {/* Stat tiles */}
      {[
        ["Commits", 56, "#1d4ed8"],
        ["Pull requests", 40, "#3b6ae0"],
        ["Streak", 48, "#6b8fe8"],
      ].map(([label, w, color], i) => {
        const x = 78 + i * 116;
        return (
          <g key={label}>
            <rect x={x} y="106" width="104" height="58" rx="12" fill="#f3f6fb" />
            <text x={x + 12} y="126" fontSize="9.5" fontWeight="600" fill="#7c8798">
              {label}
            </text>
            <rect x={x + 12} y="136" width={w} height="14" rx="5" fill={color} opacity="0.85" />
          </g>
        );
      })}

      {/* Trend chart */}
      <rect x="78" y="178" width="336" height="128" rx="12" fill="#fafbfd" stroke="#e8edf5" />
      <text x="92" y="198" fontSize="10" fontWeight="700" fill="#0f1b33">
        Activity trends
      </text>
      {[222, 250, 278].map((y) => (
        <line key={y} x1="92" y1={y} x2="400" y2={y} stroke="#edf1f7" />
      ))}
      <path d={AREA} fill="#1d4ed8" fillOpacity="0.1" />
      <path d={LINE} fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {POINTS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
      ))}

      {/* Top repositories */}
      <rect x="428" y="106" width="136" height="200" rx="12" fill="#fafbfd" stroke="#e8edf5" />
      <text x="442" y="128" fontSize="10" fontWeight="700" fill="#0f1b33">
        Top repos
      </text>
      {[78, 64, 52, 40, 30].map((w, i) => (
        <g key={w}>
          <circle cx="448" cy={150 + i * 30} r="6" fill={i % 2 ? "#7dd3fc" : "#93b4f8"} />
          <rect x="460" y={146 + i * 30} width={w} height="8" rx="4" fill="#e5ebf5" />
        </g>
      ))}

      {/* Webhook toast */}
      <g filter="url(#pf-gh-shadow)">
        <rect x="402" y="22" width="200" height="42" rx="21" fill="#ffffff" />
      </g>
      <circle cx="425" cy="43" r="12.5" fill="#1d4ed8" />
      <path d="M427 35l-6.5 9.5h5.2L424.2 51l6.6-9.6h-5.2z" fill="#ffffff" />
      <text x="446" y="40" fontSize="10" fontWeight="800" fill="#0f1b33">
        push event received
      </text>
      <text x="446" y="53" fontSize="8.5" fill="#7c8798">
        via GitHub webhook
      </text>
    </svg>
  );
}

const COVERS = {
  "dsa-forge": DsaForgeCover,
  "github-dashboard": GithubDashboardCover,
};

export default function ProjectCover({ id }) {
  const Cover = COVERS[id];
  return Cover ? <Cover /> : null;
}
