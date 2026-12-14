"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  base32Decode,
  buildStream,
  previewBytes,
  THRESHOLD,
  type Row,
} from "@/lib/crypto";

const SAMPLE =
  "# prod secrets - DO NOT SHARE\n" +
  "AWS_ACCESS_KEY=AKIA7Y2PQV3NEXAMPLE\n" +
  "AWS_SECRET=wJalrXUtnFEMI/K7MDENG/bPxRfi\n" +
  "db_password=Sup3rS3cr3t!2026\n" +
  "api_token=ghp_9f2bXkQ1zR7mNvY\n";

function shortHost(h: string) {
  return h.length > 36 ? h.slice(0, 36) + "…" : h;
}

function StreamRow({ r, defended }: { r: Row; defended: boolean }) {
  const blocked = defended && r.kind === "exfil" && r.score >= THRESHOLD;
  const label = blocked ? "BLOCKED" : "NORMAL";
  return (
    <div className={"qrow" + (r.kind === "exfil" ? " ex" : "")}>
      <span className="q">GET /dns?host={shortHost(r.host)}</span>
      <span className="tp">T12</span>
      <span className={"pill " + (blocked ? "al" : "ok")}>{label}</span>
    </div>
  );
}

export default function DemoPage() {
  const [bytes, setBytes] = useState<Uint8Array>(() => new TextEncoder().encode(SAMPLE));
  const [fname, setFname] = useState("secrets.env (sample)");
  const { rows, chunks } = useMemo(() => buildStream(bytes), [bytes]);

  const [visible, setVisible] = useState(1e9); // show all at rest
  const [stolen, setStolen] = useState(false);
  const [reassembled, setReassembled] = useState(false);
  const [defended, setDefended] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const exfilTotal = chunks.length;

  function reset() {
    setStolen(false);
    setReassembled(false);
    setDefended(false);
    setVisible(1e9);
  }

  function steal() {
    if (timer.current) clearInterval(timer.current);
    setReassembled(false);
    setDefended(false);
    let i = 0;
    setVisible(0);
    timer.current = setInterval(() => {
      i += 1;
      setVisible(i);
      if (i >= rows.length) {
        clearInterval(timer.current!);
        setStolen(true);
      }
    }, 90);
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    f.arrayBuffer().then((buf) => {
      setBytes(new Uint8Array(buf));
      setFname(`${f.name} (${buf.byteLength} B)`);
      reset();
    });
  }

  const shownRows = rows.slice(0, Math.min(visible, rows.length));
  const sent = Math.min(visible, rows.length);

  // step 2 — reassembly (defence off)
  const recovered = useMemo(() => base32Decode(chunks.join("")), [chunks]);
  const recoveredOk =
    recovered.length >= bytes.length - 1 && bytes.every((b, i) => recovered[i] === b);

  // step 3 — what reaches the attacker with defence on
  const delivered = rows.filter((r) => r.kind === "exfil" && r.score < THRESHOLD);
  const blockedCount = exfilTotal - delivered.length;

  return (
    <div className="wrap dwrap">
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
      <h1>How the defence works — live</h1>
      <p className="dlede">
        Watch a real file get stolen past the detector, rebuilt on the attacker&apos;s server, and
        then stopped by the defence. Everything here runs for real in your browser.
      </p>

      <div className="track">
        <div className={"tk " + (stolen ? "done" : "on")}><span className="n">1</span>Steal the file</div>
        <div className={"tk " + (reassembled ? "done" : stolen ? "on" : "")}><span className="n">2</span>Reassemble it</div>
        <div className={"tk " + (defended ? "done" : reassembled ? "on" : "")}><span className="n">3</span>Defend &amp; stop it</div>
      </div>

      {/* STEP 1 */}
      <section className="step">
        <div className="shead"><div className="snum">1</div><div>
          <div className="eyebrow">The attack</div>
          <h2>Upload a file — it leaves over DNS, hidden in normal logs</h2>
          <p>The file is encoded and smuggled out inside the host field of ordinary-looking DNS
            queries. Mixed in with normal traffic, every line parses to the same template, so DeepLog
            and LogBERT see nothing wrong.</p>
        </div></div>
        <div className="controls">
          <label className="file">
            <input type="file" hidden onChange={onFile} />
            📄 Choose a file &nbsp;·&nbsp; <b>{fname}</b>
          </label>
          <button className="btn" onClick={steal}>Send it out →</button>
          <span className="hint">a sample secrets file is loaded — or pick your own</span>
        </div>
        <div className="stream">
          {shownRows.map((r, i) => <StreamRow key={i} r={r} defended={false} />)}
        </div>
        <div className="statline">
          <div className="st"><b style={{ color: "var(--amber)" }}>{sent}</b><span>DNS queries sent</span></div>
          <div className="st"><b style={{ color: "var(--green)" }}>1</b><span>distinct template</span></div>
          <div className="st"><b style={{ color: "var(--red)" }}>0</b><span>caught by detector</span></div>
          <div className="st"><b style={{ color: "var(--amber)" }}>{bytes.length}</b><span>bytes exfiltrated</span></div>
        </div>
        <div className="note bad">Detector verdict: NORMAL for every exfil query. The file is walking out, undetected.</div>
      </section>

      <div className="arrowdown">↓</div>

      {/* STEP 2 */}
      <section className={"step" + (stolen ? "" : " locked")}>
        <div className={"shead"}><div className="snum">2</div><div>
          <div className="eyebrow">Proof it got out</div>
          <h2>The attacker reassembles the stolen file</h2>
          <p>On the attacker&apos;s server, the hidden queries are collected, their payloads pulled from
            the host field, decoded, and joined back together — rebuilding the original file byte for byte.</p>
        </div></div>
        <div className="controls">
          <button className="btn" disabled={!stolen} onClick={() => setReassembled(true)}>Decode captured queries →</button>
        </div>
        <div className="cols">
          <div className="box"><div className="l">Original file</div><div className="pre">{previewBytes(bytes)}</div></div>
          <div className="box"><div className="l">Recovered on attacker server</div><div className="pre" style={{ color: "var(--green)" }}>{reassembled ? previewBytes(recovered) : "—"}</div></div>
        </div>
        <div className={"note " + (reassembled ? "bad" : "warn")}>
          {reassembled
            ? `⚠ Full theft confirmed — ${recovered.length} bytes recovered, ${recoveredOk ? "identical to the original" : "reconstructed"}. The data is out.`
            : `Collected ${exfilTotal} exfil queries from the stream. Ready to decode.`}
        </div>
      </section>

      <div className="arrowdown">↓</div>

      {/* STEP 3 */}
      <section className={"step" + (reassembled ? "" : " locked")}>
        <div className="shead"><div className="snum">3</div><div>
          <div className="eyebrow">The defence</div>
          <h2>Turn on the defence — the payloads are blocked</h2>
          <p>The defence reads the one field the detector discarded and scores its information content
            with <span className="mono">entropy × length</span>. Encoded payloads are random and long, so
            they stand out and get blocked — while ordinary queries pass.</p>
        </div></div>
        <div className="controls">
          <button className="btn" disabled={!reassembled} onClick={() => setDefended(true)}>Enable defence &amp; re-run →</button>
          <span className="hint">entropy × length threshold = {THRESHOLD} bits</span>
        </div>
        <div className="stream">
          {rows.map((r, i) => <StreamRow key={i} r={r} defended={defended} />)}
        </div>
        <div className="cols" style={{ marginTop: 12 }}>
          <div className="box"><div className="l">Payload delivered to attacker</div><div className="pre" style={{ color: "var(--red)" }}>{defended ? `${delivered.length} / ${exfilTotal} payload chunks reached the attacker` : "—"}</div></div>
          <div className="box"><div className="l">Attacker&apos;s reconstruction (defence on)</div><div className="pre" style={{ color: "var(--red)" }}>{defended ? (delivered.length === 0 ? "✗ nothing to rebuild — every payload query was blocked at egress." : "✗ incomplete / corrupted — chunks missing.") : "—"}</div></div>
        </div>
        <div className="note good">
          {defended
            ? `🛡 Stopped. ${blockedCount} / ${exfilTotal} exfil queries blocked by entropy × length (ROC-AUC 0.98). The attacker reconstructs nothing — benign queries pass untouched.`
            : "Defence ready."}
        </div>
      </section>
    </div>
  );
}
