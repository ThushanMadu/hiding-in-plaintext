import Link from "next/link";

const TOKENS: [string, string][] = [
  ["bg", "#120d0b"], ["panel", "#1e1714"], ["inset", "#140d0a"], ["border", "#2a211c"],
  ["fg", "#f4efe9"], ["muted", "#a89c93"], ["orange", "#f2531b"], ["orange-2", "#ff7a3c"],
  ["amber", "#f0a23c"], ["green", "#49c27e"], ["red", "#ff5a4d"], ["blue", "#5b8cff"],
];

function Mark({ size = 30 }: { size?: number }) {
  return (
    <span className="mk" style={{ width: size, height: size, borderRadius: 9, display: "grid", placeItems: "center", background: "linear-gradient(145deg,#ff8a4c,#e8440f)" }}>
      <svg viewBox="0 0 24 24" width={size * 0.55} fill="none">
        <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3z" fill="#1a0d06" />
        <path d="M8.5 12.2l2.6 2.6 4.6-5.2" stroke="#ffd9c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function DesignSystem() {
  return (
    <div className="wrap" style={{ maxWidth: 1180 }}>
      <div className="dhead">
        <Mark size={34} />
        <b>ParseGuard Design System</b>
        <Link className="btn ghost sm" href="/" style={{ marginLeft: "auto" }}>← Back to site</Link>
      </div>
      <p className="dlede">The component library behind ParseGuard — dark cyber-ops UI, charcoal with burnt-orange accent, Inter + mono.</p>

      <div className="dsgrid">
        <div className="sec">01 · FOUNDATIONS</div>

        <div className="panel">
          <span className="plabel">Color tokens</span>
          <div className="swatches">
            {TOKENS.map(([name, hex]) => (
              <div className="sw" key={name}>
                <div className="chip" style={{ background: hex }} />
                <b>{name}</b><span>{hex}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel specimen">
          <span className="plabel">Typography</span>
          <div className="t-d">Hiding in Plain Text</div><small>INTER BOLD · 30 / DISPLAY</small>
          <div className="t-h">Security overview</div><small>INTER SEMIBOLD · 21 / H2</small>
          <div className="t-b">Template-based detectors read only the log template.</div><small>INTER REGULAR · 15 / BODY</small>
          <div className="t-c">measured on AIT-LDS v2.1, 3 scenarios × 5 seeds</div><small>INTER · 12 / CAPTION</small>
          <div className="t-m">GET /dns?host=&lt;*&gt;  ·  0.510  ·  0.980</div><small>JETBRAINS MONO · 13 / DATA</small>
        </div>

        <div className="sec">02 · ACTIONS &amp; STATUS</div>

        <div className="panel">
          <span className="plabel">Buttons</span>
          <div className="col">
            <div className="row"><button className="btn pri">Continue →</button><button className="btn pri">New scan +</button></div>
            <div className="row"><button className="btn ghost">Read the paper</button><button className="btn sub">Cancel</button></div>
          </div>
          <div className="cap">primary · ghost · subtle</div>
        </div>

        <div className="panel">
          <span className="plabel">Status pills &amp; badges</span>
          <div className="row"><span className="pill g">NORMAL</span><span className="pill r">ALERT</span><span className="pill o">SIGHTED · 0.978</span></div>
          <div className="row" style={{ marginTop: 12 }}><span className="pill r">Severity · High</span><span className="pill g">Defence · Active</span><span className="pill o">Blind spot</span></div>
        </div>

        <div className="panel">
          <span className="plabel">Controls</span>
          <div className="col">
            <div className="row">
              <span className="tg"><span className="tgtrack on"><i /></span>Defence ON</span>
              <span className="tg"><span className="tgtrack off"><i /></span>Defence OFF</span>
            </div>
            <div className="row"><span className="seg"><span>24h</span><span className="on">7d</span><span>30d</span></span></div>
            <div className="row"><span className="crumb">Home <span className="s">›</span> Incidents <span className="s">›</span> <span className="cur">INC-2042</span></span></div>
          </div>
        </div>

        <div className="panel">
          <span className="plabel">Inputs</span>
          <div className="col">
            <div className="inp"><div className="l">SECRET TO EXFILTRATE</div>AWS_ACCESS_KEY=AKIA7Y2PQV3NEXAMPLE<br />db_password=Sup3rS3cr3t!2026</div>
            <div className="search">⌕ &nbsp;Search findings…</div>
          </div>
        </div>

        <div className="sec">03 · DATA &amp; CARDS</div>

        <div className="panel">
          <span className="plabel">KPI card</span>
          <div style={{ background: "var(--inset)", border: "1px solid var(--brd)", borderRadius: 12, padding: 15, position: "relative" }}>
            <div style={{ fontSize: 11.5, color: "var(--muted)" }}>Defence ROC-AUC</div>
            <div className="t-d" style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: 28 }}>0.98</div>
            <div style={{ fontSize: 11, color: "var(--green)", fontWeight: 600 }}>▲ from 0.51 blind</div>
            <svg viewBox="0 0 90 44" width="90" height="44" style={{ position: "absolute", right: 14, bottom: 14 }}>
              <polyline points="4,40 18,34 32,30 46,12 60,8 74,5 86,3" fill="none" stroke="#49c27e" strokeWidth="2" />
              <polygon points="4,40 18,34 32,30 46,12 60,8 74,5 86,3 86,44 4,44" fill="#49c27e22" />
            </svg>
          </div>
        </div>

        <div className="panel">
          <span className="plabel">Stat tiles</span>
          <div className="row">
            <div className="tile" style={{ flex: 1 }}><div className="v" style={{ color: "var(--amber)" }}>18</div><div className="n">queries sent</div></div>
            <div className="tile" style={{ flex: 1 }}><div className="v" style={{ color: "var(--red)" }}>0</div><div className="n">caught by detector</div></div>
            <div className="tile" style={{ flex: 1 }}><div className="v" style={{ color: "var(--green)" }}>6/6</div><div className="n">caught by defence</div></div>
          </div>
        </div>

        <div className="panel">
          <span className="plabel">Log / query rows</span>
          <div className="stream">
            <div className="qrow"><span className="q">GET /dns?host=mail.google.com</span><span className="tp">T12</span><span className="pill g">NORMAL</span></div>
            <div className="qrow ex"><span className="q">GET /dns?host=mfzg63lboqqa.00.cdn-sync.net</span><span className="tp">T12</span><span className="pill r">ALERT</span></div>
            <div className="qrow ex"><span className="q">GET /dns?host=orxxg5dfeb2g.01.cdn-sync.net</span><span className="tp">T12</span><span className="pill r">ALERT</span></div>
          </div>
        </div>

        <div className="panel">
          <span className="plabel">Activity feed item</span>
          <div className="act"><span className="ic" style={{ background: "rgba(255,90,77,.16)", color: "var(--red)" }}>!</span><div><div className="tx"><b>Parse-invariant payload</b> detected on query A</div><div className="tm">2 min ago · DNS channel</div></div></div>
          <div className="act"><span className="ic" style={{ background: "rgba(73,194,126,.16)", color: "var(--green)" }}>✓</span><div><div className="tx"><b>Defence flagged 6 / 6</b> exfil queries</div><div className="tm">1 min ago · entropy × length</div></div></div>
        </div>

        <div className="panel">
          <span className="plabel">Detector status rows</span>
          <div className="drow"><span className="k">DeepLog · log-key</span><span className="val" style={{ color: "var(--green)" }}>NORMAL · 0.51</span></div>
          <div className="drow"><span className="k">LogBERT · MLKP</span><span className="val" style={{ color: "var(--green)" }}>NORMAL · 0.57</span></div>
          <div className="drow"><span className="k">Content-aware control</span><span className="val" style={{ color: "var(--orange2)" }}>SIGHTED · 0.978</span></div>
        </div>

        <div className="panel">
          <span className="plabel">Bar rows</span>
          <div className="barrow"><span className="bt">russellmitchell</span><span className="bk"><span className="bf" style={{ width: "100%" }} /></span><span className="bv">19,434</span></div>
          <div className="barrow"><span className="bt">santos</span><span className="bk"><span className="bf" style={{ width: "76%" }} /></span><span className="bv">14,695</span></div>
          <div className="barrow"><span className="bt">fox</span><span className="bk"><span className="bf" style={{ width: "76%", background: "linear-gradient(90deg,#f0a23c,#e2851f)" }} /></span><span className="bv">14,696</span></div>
        </div>

        <div className="panel">
          <span className="plabel">Verdict banner</span>
          <div className="verdict">Defence flagged 6 / 6 exfil queries. The traffic the detector called normal is now caught.</div>
        </div>

        <div className="sec">04 · NAVIGATION</div>

        <div className="panel">
          <span className="plabel">Sidebar nav items</span>
          <div className="col" style={{ gap: 4 }}>
            <div className="navitem on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>Dashboard</div>
            <div className="navitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>Findings</div>
            <div className="navitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3z" /></svg>Incidents</div>
          </div>
          <div className="cap">active · default</div>
        </div>

        <div className="panel">
          <span className="plabel">Brand &amp; user</span>
          <div className="col">
            <div className="userchip"><Mark size={30} /><div><b style={{ letterSpacing: ".14em" }}>PARSEGUARD</b><span>log exfiltration defense</span></div></div>
            <div className="userchip"><span className="av">TM</span><div><b>T. Madarasinghe</b><span>@parseguard</span></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
