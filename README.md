# Hiding in Plain Text — ParseGuard

A parse-invariant evasion attack on template-based log anomaly detection, and the
minimal **entropy × length** defence that restores detection.

Built with **Next.js (App Router) + TypeScript + Tailwind** and a 3D threat-map
globe rendered with **react-three-fiber / Three.js**.

## Pages

| Route | What it is |
|-------|------------|
| `/` | Marketing / info site — the problem, real-world impact, the solution, how it works. |
| `/demo` | Interactive live demo — steal a real file past the detector, reassemble it, then enable the defence and watch it blocked. |
| `/design-system` | The component library behind the UI. |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

## How the demo works

The attack encoding (base32), parse-invariance and the defence score
(`entropy × length`) all run client-side in `lib/crypto.ts` — the file you upload
is genuinely encoded into DNS labels, decoded back byte-for-byte, and scored.
Detector ROC-AUC figures (`0.51` blind, `0.98` defended, `0.978` content-aware
control) are from models trained offline on the public **AIT Log Data Set v2.1**
with real DNSteal exfiltration traffic (3 scenarios × 5 seeds).

## Tech

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS + design tokens in `app/globals.css`
- react-three-fiber + three (`components/Globe.tsx`)

Final-year project — University of Westminster / IIT. Related technique: MITRE
ATT&CK **T1048** (Exfiltration Over Alternative Protocol).
