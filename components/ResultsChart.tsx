"use client";

import { useState } from "react";

type D = {
  short: [string, string];
  pooled: number;
  ci: number;
  scenarios: number[];
  verdict: string;
};

// Real measured ROC-AUC (AIT-LDS v2.1, DNS channel, 3 scenarios x 5 seeds).
const DATA: D[] = [
  { short: ["DeepLog", "log-key"], pooled: 0.51, ci: 0.002, scenarios: [0.507, 0.512, 0.51], verdict: "blind" },
  { short: ["DeepLog", "param"], pooled: 0.432, ci: 0.116, scenarios: [0.58, 0.425, 0.29], verdict: "blind" },
  { short: ["LogBERT", "MLKP"], pooled: 0.572, ci: 0.027, scenarios: [0.56, 0.573, 0.582], verdict: "weak" },
  { short: ["LogBERT", "sphere"], pooled: 0.416, ci: 0.115, scenarios: [0.322, 0.424, 0.501], verdict: "blind" },
  { short: ["Content", "control"], pooled: 0.978, ci: 0, scenarios: [0.978], verdict: "sighted" },
  { short: ["Defence", "ours"], pooled: 0.98, ci: 0.013, scenarios: [0.992, 0.992, 0.955], verdict: "sighted" },
];

const W = 760;
const H = 400;
const M = { l: 46, r: 18, t: 20, b: 76 };
const plotW = W - M.l - M.r;
const plotH = H - M.t - M.b;

function color(a: number) {
  return a >= 0.85 ? "#49c27e" : a >= 0.6 ? "#f0a23c" : "#ff5a4d";
}
const y = (a: number) => M.t + (1 - a) * plotH;

export default function ResultsChart() {
  const [hover, setHover] = useState<number | null>(null);
  const slot = plotW / DATA.length;
  const barW = Math.min(64, slot * 0.5);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }} role="img"
      aria-label="ROC-AUC per detector">
      {/* y gridlines */}
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <g key={g}>
          <line x1={M.l} x2={W - M.r} y1={y(g)} y2={y(g)}
            stroke={g === 0.5 ? "#ff5a4d" : "rgba(255,255,255,.08)"}
            strokeWidth={g === 0.5 ? 1.5 : 1} strokeDasharray={g === 0.5 ? "5 4" : undefined} />
          <text x={M.l - 8} y={y(g) + 3} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" fill="#6f645d">{g.toFixed(2)}</text>
        </g>
      ))}
      <text x={W - M.r} y={y(0.5) - 6} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="#ff5a4d">chance = 0.5</text>

      {DATA.map((d, i) => {
        const cx = M.l + slot * (i + 0.5);
        const c = color(d.pooled);
        const faded = hover !== null && hover !== i;
        return (
          <g key={i} opacity={faded ? 0.45 : 1}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            style={{ transition: "opacity .15s", cursor: "default" }}>
            {/* bar */}
            <rect x={cx - barW / 2} y={y(d.pooled)} width={barW} height={M.t + plotH - y(d.pooled)}
              rx={6} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={1.5} />
            {/* CI whisker */}
            {d.ci > 0 && (
              <g stroke={c} strokeWidth={1.5}>
                <line x1={cx} x2={cx} y1={y(d.pooled + d.ci)} y2={y(d.pooled - d.ci)} />
                <line x1={cx - 6} x2={cx + 6} y1={y(d.pooled + d.ci)} y2={y(d.pooled + d.ci)} />
                <line x1={cx - 6} x2={cx + 6} y1={y(d.pooled - d.ci)} y2={y(d.pooled - d.ci)} />
              </g>
            )}
            {/* per-scenario dots */}
            {d.scenarios.map((s, j) => (
              <circle key={j} cx={cx + (j - (d.scenarios.length - 1) / 2) * 9} cy={y(s)} r={2.6}
                fill="#f4efe9" fillOpacity={0.85} />
            ))}
            {/* value label */}
            <text x={cx} y={y(d.pooled) - 10} textAnchor="middle" fontSize="13" fontWeight={700}
              fontFamily="var(--font-mono)" fill={c}>{d.pooled.toFixed(3)}</text>
            {/* x labels */}
            <text x={cx} y={H - M.b + 20} textAnchor="middle" fontSize="12" fontWeight={600} fill="#f4efe9">{d.short[0]}</text>
            <text x={cx} y={H - M.b + 35} textAnchor="middle" fontSize="11" fill="#a89c93">{d.short[1]}</text>
            <text x={cx} y={H - M.b + 52} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={c}>{d.verdict}</text>
          </g>
        );
      })}
      <text x={M.l} y={H - 6} fontSize="10.5" fill="#6f645d">
        bar = pooled ROC-AUC · whisker = 95% CI · dots = per-scenario
      </text>
    </svg>
  );
}
