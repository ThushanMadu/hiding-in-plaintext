// Real base32 (RFC 4648, no padding) + Shannon information content.
// Used by the live demo: encode a file into DNS labels, decode it back,
// and score the discarded host field by entropy x length.

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

export function base32Decode(str: string): Uint8Array {
  const s = str.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (let i = 0; i < s.length; i++) {
    value = (value << 5) | ALPHABET.indexOf(s[i]);
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

// S = L * H  (bits of information in the field)
export function infoScore(s: string): number {
  if (!s.length) return 0;
  const counts: Record<string, number> = {};
  for (const ch of s) counts[ch] = (counts[ch] || 0) + 1;
  let h = 0;
  for (const k in counts) {
    const p = counts[k] / s.length;
    h -= p * Math.log2(p);
  }
  return s.length * h;
}

export const THRESHOLD = 100; // bits

export function previewBytes(b: Uint8Array): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b);
  } catch {
    let hex = "";
    for (let i = 0; i < Math.min(b.length, 64); i++) {
      hex += ("0" + b[i].toString(16)).slice(-2) + " ";
    }
    return `[binary - ${b.length} bytes]\n${hex}...`;
  }
}

export type Row = { kind: "benign" | "exfil"; host: string; chunk?: string; score: number };

export function buildStream(bytes: Uint8Array): { rows: Row[]; chunks: string[] } {
  const benign = [
    "mail.google.com",
    "api.github.com",
    "cdn.jsdelivr.net",
    "fonts.gstatic.com",
    "ocsp.apple.com",
  ];
  const b32 = base32Encode(bytes).toLowerCase();
  const CH = 14;
  const chunks: string[] = [];
  for (let i = 0; i < b32.length; i += CH) chunks.push(b32.slice(i, i + CH));
  if (chunks.length > 1 && chunks[chunks.length - 1].length < 8) {
    chunks[chunks.length - 2] += chunks.pop();
  }
  const rows: Row[] = [{ kind: "benign", host: benign[0], score: 0 }];
  chunks.forEach((c, i) => {
    rows.push({
      kind: "exfil",
      host: `${c}.${("0" + i).slice(-2)}.cdn-sync.net`,
      chunk: c,
      score: 0,
    });
    if (i % 4 === 3) rows.push({ kind: "benign", host: benign[i % benign.length], score: 0 });
  });
  rows.push({ kind: "benign", host: benign[2], score: 0 });
  rows.forEach((r) => (r.score = infoScore(r.host)));
  return { rows, chunks };
}
