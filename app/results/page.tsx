"use client";

import Link from "next/link";
import ResultsChart from "@/components/ResultsChart";

const POOLED: [string, string, string, string][] = [
  ["DeepLog · log-key", "0.510 ± 0.002", "blind — dead on chance", "red"],
  ["DeepLog · parameter", "0.432 ± 0.116", "blind — below chance", "red"],
  ["LogBERT · MLKP", "0.572 ± 0.027", "weak residual", "amber"],
  ["LogBERT · hypersphere", "0.416 ± 0.115", "blind — unstable", "red"],
  ["Content-aware control", "0.978", "sighted — proves blindness", "orange2"],
  ["Defence (entropy × length)", "0.980 ± 0.013", "sighted — detection restored", "green"],
];

const FP: [string, string, string, string][] = [
  ["russellmitchell", "110", "91", "81"],
  ["santos", "322", "102", "90"],
  ["fox", "1,925", "541", "498"],
];

export default function ResultsPage() {
  return (
    <div className="wrap" style={{ maxWidth: 1000 }}>
      <div className="dhead">
        <span className="mk">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3z" fill="#1a0d06" />
            <path d="M8.5 12.2l2.6 2.6 4.6-5.2" stroke="#ffd9c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <b>PARSEGUARD<small>log exfiltration defense</small></b>
        <Link className="btn ghost sm" href="/" style={{ marginLeft: "auto" }}>← Back to site</Link>
      </div>

      <h1>Results — how the models actually did</h1>
      <p className="dlede">
        Every bar is a real ROC-AUC from our runs on AIT-LDS v2.1 (DNS channel, 3 scenarios × 5
        seeds). The dashed line is <b>chance (0.5)</b> — the template detectors sit right on it, while
        the content-aware control and our defence clear it. Hover a bar for detail.
      </p>

      <div className="chartwrap">
        <ResultsChart />
        <div className="chartlegend">
          <span><i style={{ background: "#ff5a4d" }} />blind (≈ chance)</span>
          <span><i style={{ background: "#f0a23c" }} />weak residual</span>
          <span><i style={{ background: "#49c27e" }} />sighted</span>
        </div>
      </div>

      <div className="rgrid">
        <div className="panel">
          <span className="plabel">Pooled ROC-AUC (DNS, 15 runs)</span>
          <table className="rtable">
            <tbody>
              {POOLED.map(([d, v, verdict, col]) => (
                <tr key={d}>
                  <td>{d}</td>
                  <td className="num" style={{ color: `var(--${col})` }}>{v}</td>
                  <td className="verd">{verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <span className="plabel">Defence operating point — false alarms / day</span>
          <table className="rtable">
            <thead>
              <tr><th>scenario</th><th>100%</th><th>99%</th><th>95%</th></tr>
            </thead>
            <tbody>
              {FP.map(([s, a, b, c]) => (
                <tr key={s}>
                  <td>{s}</td>
                  <td className="num">{a}</td>
                  <td className="num" style={{ color: "var(--green)" }}>{b}</td>
                  <td className="num">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="cap" style={{ marginTop: 10 }}>recall level · report at 99%: ~90–100 FP/day (fox is the hard, high-entropy case).</p>
        </div>
      </div>

      <div className="cards" style={{ marginTop: 20 }}>
        <div className="card"><h3>Both halves of DeepLog are blind</h3><p>Log-key model 0.51, parameter model 0.43 — neither sees the payload hidden in the discarded field.</p></div>
        <div className="card"><h3>Blindness is paradigm-specific</h3><p>A content-aware control reaches 0.978 on the <i>same</i> windows. The attack isn&apos;t undetectable — parse-first detectors are specifically blind to it.</p></div>
        <div className="card"><h3>The defence restores detection</h3><p>Entropy × length lifts detection to 0.98 with no retraining, at ~90–100 false alarms per day.</p></div>
      </div>

      <div style={{ marginTop: 28, textAlign: "center" }}>
        <Link className="btn" href="/demo">▶ See it live in the demo</Link>
      </div>
    </div>
  );
}
