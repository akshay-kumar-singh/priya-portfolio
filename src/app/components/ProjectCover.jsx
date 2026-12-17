/* Illustrated covers for the project cards, drawn in the site's rose and plum.
   Swap them for real screenshots later if you like (an <img> in .cover works the same). */

const CODE = [
  { indent: 0, segs: [[46, "#f4a6c3"], [74, "#ead6de"], [30, "#9c7d8c"]] },
  { indent: 1, segs: [[34, "#f7c6d7"], [52, "#f3e6eb"], [22, "#9c7d8c"]] },
  { indent: 1, segs: [[28, "#f4a6c3"], [96, "#ead6de"]] },
  { indent: 2, segs: [[36, "#f7c6d7"], [70, "#f3e6eb"]] },
  { indent: 2, segs: [[22, "#f4a6c3"], [48, "#fbd5c4"], [34, "#f3e6eb"]] },
  { indent: 3, segs: [[52, "#f7c6d7"], [60, "#ead6de"]] },
  { indent: 2, segs: [[12, "#9c7d8c"]] },
  { indent: 2, segs: [[64, "#f3e6eb"], [40, "#fbd5c4"]] },
  { indent: 1, segs: [[12, "#9c7d8c"]] },
  { indent: 0, segs: [[118, "#9c7d8c"]] },
];

function DsaForgeCover() {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Illustration of the DSA Forge code editor with an AI coach giving a hint">
      <defs>
        <filter id="pf-dsa-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#3b1f2e" floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="360" fill="#fbe4ec" />
      <circle cx="590" cy="38" r="92" fill="#ffffff" opacity="0.5" />
      <circle cx="36" cy="330" r="72" fill="#ffffff" opacity="0.35" />

      {/* Editor window */}
      <g filter="url(#pf-dsa-shadow)">
        <rect x="54" y="48" width="380" height="268" rx="16" fill="#3b1f2e" />
      </g>
      <path d="M54 64a16 16 0 0 1 16-16h348a16 16 0 0 1 16 16v16H54z" fill="#4a2939" />
      <circle cx="76" cy="64" r="5" fill="#c9a9b7" />
      <circle cx="93" cy="64" r="5" fill="#c9a9b7" />
      <circle cx="110" cy="64" r="5" fill="#c9a9b7" />
      <rect x="140" y="58" width="86" height="12" rx="6" fill="#5c3448" />
      <rect x="366" y="55.5" width="56" height="17" rx="8.5" fill="#c8326e" />
      <text x="394" y="67.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" letterSpacing="0.6">
        RUN
      </text>

      <rect x="54" y="168" width="380" height="19" fill="#4f2c3e" />
      {CODE.map((row, i) => {
        const y = 98 + i * 19;
        let x = 98 + row.indent * 16;
        return (
          <g key={i}>
            <rect x="72" y={y} width="10" height="6" rx="3" fill="#6e4459" />
            {row.segs.map(([w, color], j) => {
              const seg = <rect key={j} x={x} y={y} width={w} height="6" rx="3" fill={color} />;
              x += w + 7;
              return seg;
            })}
          </g>
        );
      })}
      <rect x="256" y="173" width="2" height="12" rx="1" fill="#f7c6d7" />

      {/* AI coach */}
      <g filter="url(#pf-dsa-shadow)">
        <rect x="356" y="136" width="236" height="152" rx="18" fill="#ffffff" />
      </g>
      <circle cx="384" cy="166" r="14" fill="#c8326e" />
      <path d="M384 157.5l2.4 6 6 2.5-6 2.5-2.4 6-2.4-6-6-2.5 6-2.5z" fill="#ffffff" />
      <text x="406" y="163" fontSize="12" fontWeight="800" fill="#3b1f2e">
        AI coach
      </text>
      <text x="406" y="178" fontSize="9.5" fill="#a08b96">
        Hints, never the answer
      </text>
      <rect x="374" y="198" width="198" height="8" rx="4" fill="#f8e8ee" />
      <rect x="374" y="214" width="172" height="8" rx="4" fill="#f8e8ee" />
      <rect x="374" y="230" width="120" height="8" rx="4" fill="#f8e8ee" />
      <rect x="374" y="254" width="96" height="22" rx="11" fill="#fde9f0" />
      <text x="422" y="268.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c8326e">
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
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#3b1f2e" floodOpacity="0.2" />
        </filter>
      </defs>

      <rect width="640" height="360" fill="#fbe4ec" />
      <circle cx="64" cy="36" r="84" fill="#ffffff" opacity="0.35" />
      <circle cx="604" cy="336" r="92" fill="#ffffff" opacity="0.3" />

      {/* Window */}
      <g filter="url(#pf-gh-shadow)">
        <rect x="56" y="52" width="528" height="272" rx="18" fill="#ffffff" />
      </g>
      <circle cx="80" cy="74" r="4.5" fill="#ead6de" />
      <circle cx="95" cy="74" r="4.5" fill="#ead6de" />
      <circle cx="110" cy="74" r="4.5" fill="#ead6de" />
      <rect x="132" y="69" width="110" height="10" rx="5" fill="#fdf1f5" />
      <line x1="56" y1="92" x2="584" y2="92" stroke="#f6e6ec" />

      {/* Stat tiles */}
      {[
        ["Commits", 56, "#c8326e"],
        ["Pull requests", 40, "#d9578a"],
        ["Streak", 48, "#e889ab"],
      ].map(([label, w, color], i) => {
        const x = 78 + i * 116;
        return (
          <g key={label}>
            <rect x={x} y="106" width="104" height="58" rx="12" fill="#fff6f9" />
            <text x={x + 12} y="126" fontSize="9.5" fontWeight="600" fill="#a08b96">
              {label}
            </text>
            <rect x={x + 12} y="136" width={w} height="14" rx="5" fill={color} opacity="0.85" />
          </g>
        );
      })}

      {/* Trend chart */}
      <rect x="78" y="178" width="336" height="128" rx="12" fill="#fffbfc" stroke="#f6e6ec" />
      <text x="92" y="198" fontSize="10" fontWeight="700" fill="#3b1f2e">
        Activity trends
      </text>
      {[222, 250, 278].map((y) => (
        <line key={y} x1="92" y1={y} x2="400" y2={y} stroke="#f7eaef" />
      ))}
      <path d={AREA} fill="#c8326e" fillOpacity="0.1" />
      <path d={LINE} fill="none" stroke="#c8326e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {POINTS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" fill="#ffffff" stroke="#c8326e" strokeWidth="2" />
      ))}

      {/* Top repositories */}
      <rect x="428" y="106" width="136" height="200" rx="12" fill="#fffbfc" stroke="#f6e6ec" />
      <text x="442" y="128" fontSize="10" fontWeight="700" fill="#3b1f2e">
        Top repos
      </text>
      {[78, 64, 52, 40, 30].map((w, i) => (
        <g key={w}>
          <circle cx="448" cy={150 + i * 30} r="6" fill={i % 2 ? "#f7c6d7" : "#f4a6c3"} />
          <rect x="460" y={146 + i * 30} width={w} height="8" rx="4" fill="#f6e3ea" />
        </g>
      ))}

      {/* Webhook toast */}
      <g filter="url(#pf-gh-shadow)">
        <rect x="402" y="22" width="200" height="42" rx="21" fill="#ffffff" />
      </g>
      <circle cx="425" cy="43" r="12.5" fill="#c8326e" />
      <path d="M427 35l-6.5 9.5h5.2L424.2 51l6.6-9.6h-5.2z" fill="#ffffff" />
      <text x="446" y="40" fontSize="10" fontWeight="800" fill="#3b1f2e">
        push event received
      </text>
      <text x="446" y="53" fontSize="8.5" fill="#a08b96">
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
