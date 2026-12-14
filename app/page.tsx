"use client";

import Link from "next/link";
import dynamic from "next/dynamic";

const Globe = dynamic(() => import("@/components/Globe"), { ssr: false });

function Mark() {
  return (
    <span className="mk">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3z" fill="#1a0d06" />
        <path d="M8.5 12.2l2.6 2.6 4.6-5.2" stroke="#ffd9c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <div className="nav">
        <div className="container inner">
          <span className="brand"><Mark />PARSEGUARD</span>
          <div className="links">
            <a href="#problem">The problem</a>
            <a href="#impact">Impact</a>
            <a href="#solution">Solution</a>
            <a href="#how">How it works</a>
            <Link href="/results">Results</Link>
          </div>
          <Link className="btn sm" href="/demo">▶ Try the demo</Link>
        </div>
      </div>

      <header className="hero">
        <div className="heroCanvas"><Globe /></div>
        <div className="hglow" />
        <div className="container inner">
          <div className="lbadge"><span className="d" />Final-year project · University of Westminster / IIT</div>
          <div className="eyebrow" style={{ marginTop: 14 }}>Parse-invariant log defense</div>
          <h1>Hiding in <span className="grad">Plain Text</span></h1>
          <p className="lede">
            Attackers can steal data right past the log detectors meant to catch them — by hiding
            it in the one field those detectors throw away. ParseGuard exposes the blind spot and
            closes it with a single, lightweight check.
          </p>
          <div className="cta-row">
            <Link className="btn" href="/demo">▶ See how it works</Link>
            <a className="btn ghost" href="#problem">Read the story ↓</a>
          </div>
          <div className="mstrip">
            <div><b style={{ color: "var(--red)" }}>0.51</b><span>detector score (blind = chance)</span></div>
            <div><b style={{ color: "var(--green)" }}>0.98</b><span>with our defence</span></div>
            <div><b>48.8k</b><span>real exfil queries tested</span></div>
            <div><b>0</b><span>retraining required</span></div>
          </div>
        </div>
      </header>

      <section className="block" id="problem"><div className="container">
        <div className="kicker">01 · The problem</div>
        <h2>A blind spot every template-based detector shares</h2>
        <p className="lead">
          Modern log detectors like <b>DeepLog</b> and <b>LogBERT</b> first run each line through a
          parser. The parser keeps the fixed <i>template</i> and throws away the variable field as
          &quot;noise&quot;. The detector then only watches the stream of templates. Hide an encoded
          payload in that discarded field and the template never changes — so the detector sees a
          perfectly normal stream while your data walks out.
        </p>
        <div className="illus">
          <div className="ill">
            <div className="l">Benign request</div>
            <code className="benign">GET /dns?host=<span style={{ color: "var(--fg)" }}>cat.example.com</span></code>
            <div className="l" style={{ marginTop: 12 }}>parses to</div>
            <code className="same">GET /dns?host=&lt;*&gt;</code>
          </div>
          <div className="arrow">=</div>
          <div className="ill">
            <div className="l">Attack request (payload hidden)</div>
            <code className="evil">GET /dns?host=aGVsbG8gd29ybGQ…</code>
            <div className="l" style={{ marginTop: 12 }}>parses to</div>
            <code className="same">GET /dns?host=&lt;*&gt;</code>
          </div>
        </div>
        <p className="lead" style={{ marginTop: 22 }}>
          <span className="mono" style={{ color: "var(--orange2)" }}>parse(benign) = parse(attack)</span> —
          identical template, so nothing is flagged. The attack is black-box and query-free: it never
          touches the model, it just exploits how the parser works.
        </p>
      </div></section>

      <section className="block" id="impact"><div className="container">
        <div className="kicker">02 · Real-world impact</div>
        <h2>Why this matters in the real world</h2>
        <p className="lead">
          Data exfiltration over ordinary-looking channels — DNS lookups and web requests — is a
          documented, widely-used attack technique (<b>MITRE ATT&amp;CK T1048</b>). Organisations rely
          on exactly these log detectors to catch it. A cheap trick that blinds them is a real
          exposure, not a theoretical one.
        </p>
        <div className="stats">
          <div className="stat"><b style={{ color: "var(--red)" }}>~0.51</b><span>ROC-AUC of DeepLog &amp; LogBERT under attack — pure chance. They detect nothing.</span></div>
          <div className="stat"><b style={{ color: "var(--orange2)" }}>2</b><span>of the most-cited log anomaly detectors blinded — both halves of DeepLog, plus LogBERT.</span></div>
          <div className="stat"><b style={{ color: "var(--amber)" }}>48,825</b><span>genuine exfiltration queries moved past the detectors across 3 real testbeds.</span></div>
          <div className="stat"><b style={{ color: "var(--fg)" }}>∞</b><span>dwell time — the theft runs undetected for as long as the logs keep looking normal.</span></div>
        </div>
        <p className="lead" style={{ marginTop: 22, fontSize: 14, color: "var(--faint)" }}>
          Measured on the public AIT Log Data Set v2.1 using real DNSteal exfiltration traffic, 3
          scenarios × 5 seeds.
        </p>
      </div></section>

      <section className="block" id="solution"><div className="container">
        <div className="kicker">03 · The solution</div>
        <h2>We read the one field they throw away</h2>
        <p className="lead">
          Encoded stolen data looks random — and randomness is exactly what information theory
          measures. ParseGuard scores the discarded field by its <b>information content</b>: entropy
          multiplied by length. Ordinary names score low; encoded payloads score far higher and get
          flagged. No model, no retraining, just arithmetic per line.
        </p>
        <div className="formula">
          S = L·log₂L − Σ cᵢ·log₂cᵢ  =  <b>entropy × length</b>
          <small>Monotonic in length — padding can&apos;t lower it. Runs on a CPU, beside the existing detector.</small>
        </div>
        <div className="cards">
          <div className="card">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg></div>
            <h3>Reads the discarded field</h3>
            <p>It inspects the exact content the parser drops — the channel the attack relies on being invisible.</p>
          </div>
          <div className="card">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 4-6" /></svg></div>
            <h3>Entropy × length</h3>
            <p>A single information-theoretic score separates random payloads from readable names — and padding can&apos;t dodge it.</p>
          </div>
          <div className="card">
            <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /></svg></div>
            <h3>No retraining</h3>
            <p>It bolts onto any existing parse-first detector, CPU-light, so even a small SOC team can deploy it today.</p>
          </div>
        </div>
      </div></section>

      <section className="block" id="how"><div className="container">
        <div className="kicker">04 · How it works</div>
        <h2>Attack, then defence — in three moves</h2>
        <div className="flow">
          <div className="fstep"><div className="n">STEP 1</div><h4>Hide the payload</h4><p>Encode the file into the host field of ordinary DNS queries.</p><div className="code">host=aGVsbG8gd29ybGQ…</div></div>
          <div className="arrow">→</div>
          <div className="fstep"><div className="n">STEP 2</div><h4>Slip past the detector</h4><p>Every line parses to the same template, so the detector reports NORMAL.</p><div className="code">verdict: NORMAL · 0.51</div></div>
          <div className="arrow">→</div>
          <div className="fstep"><div className="n">STEP 3 · DEFENCE</div><h4>Score &amp; block</h4><p>ParseGuard reads the field, scores entropy × length, and blocks the payload.</p><div className="code">verdict: BLOCKED · 0.98</div></div>
        </div>

        <div className="cta"><div className="inner">
          <div className="kicker">Try it yourself</div>
          <h2 style={{ marginTop: 10 }}>Steal a file, then watch it get stopped</h2>
          <p>Upload a real file and watch it leave past the detector, get rebuilt on the attacker&apos;s server — then turn the defence on and see the theft stopped cold. It all runs live in your browser.</p>
          <Link className="btn" href="/demo">▶ Launch the live demo</Link>
        </div></div>
      </div></section>

      <footer><div className="container">
        ParseGuard · &quot;Hiding in Plain Text&quot; — a parse-invariant evasion attack on template-based log anomaly detection, and the minimal defence that restores detection.<br />
        Grounded in the AIT Log Data Set v2.1 and real DNSteal exfiltration · detector scores from models trained offline · threat map rendered in WebGL.
      </div></footer>
    </>
  );
}
