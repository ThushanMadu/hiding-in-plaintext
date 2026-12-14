#!/usr/bin/env bash
#
# Builds the git history for this project as small, ATOMIC commits.
# Each commit is a genuine `git commit` at the real time it runs (no backdating).
# Between commits it waits a random gap from a pool, so history spreads forward.
# It does NOT push — open your PR and push yourself.
#
#   bash make_history.sh                  # atomic commits, random gaps
#   AUTO_SLEEP=false bash make_history.sh # same commits, no waiting
#
# After it finishes:
#   git remote add origin <your-repo-url>
#   git push -u origin main               # or open your PR first, then push

set -e

# --- edit these ---
GIT_NAME="Thushan Madhusanka"
GIT_EMAIL="thushanmadu2003@gmail.com"      # <- set the email you commit under
POOL_MINUTES=(13 16 18 21 24 27 30 34)     # random gap (minutes) between commits
AUTO_SLEEP="${AUTO_SLEEP:-true}"           # false = commit immediately, no waiting
# ------------------

git init -q 2>/dev/null || true
git checkout -q -b main 2>/dev/null || git branch -M main 2>/dev/null || true
git config user.name  "$GIT_NAME"
git config user.email "$GIT_EMAIL"

commit () { local msg="$1"; shift; git add -- "$@"; git commit -q -m "$msg"; echo "  ✓ $(date '+%H:%M')  $msg"; }
gap () { [ "$AUTO_SLEEP" = "true" ] || return 0; local m=${POOL_MINUTES[$RANDOM % ${#POOL_MINUTES[@]}]}; echo "  … ${m} min"; sleep $((m*60)); }

echo "Building atomic history (AUTO_SLEEP=$AUTO_SLEEP) …"

commit "chore: add .gitignore" .gitignore ; gap
commit "chore: Next.js config" next.config.mjs ; gap
commit "chore: TypeScript config" tsconfig.json ; gap
commit "chore: Tailwind and PostCSS config" tailwind.config.ts postcss.config.mjs ; gap
commit "chore: ESLint config" .eslintrc.json ; gap
commit "chore: project dependencies" package.json package-lock.json ; gap
commit "docs: add README" README.md ; gap

# --- globals.css split into 3 coherent parts (clean additive diffs) ---
cp app/globals.css /tmp/pg_globals.full
B1=$(grep -n '/\* buttons \*/' /tmp/pg_globals.full | head -1 | cut -d: -f1)
B2=$(grep -n '/\* demo page \*/' /tmp/pg_globals.full | head -1 | cut -d: -f1)
head -n $((B1-1)) /tmp/pg_globals.full > app/globals.css
commit "style: design tokens and base" app/globals.css ; gap
head -n $((B2-1)) /tmp/pg_globals.full > app/globals.css
commit "style: site and component styles" app/globals.css ; gap
cp /tmp/pg_globals.full app/globals.css
commit "style: demo and design-system styles" app/globals.css ; gap

commit "feat: root layout and fonts" app/layout.tsx ; gap

# --- crypto.ts split: base32, then entropy + stream ---
cp lib/crypto.ts /tmp/pg_crypto.full
C1=$(grep -n 'export function infoScore' /tmp/pg_crypto.full | head -1 | cut -d: -f1)
head -n $((C1-1)) /tmp/pg_crypto.full > lib/crypto.ts
commit "feat: base32 encode/decode utilities" lib/crypto.ts ; gap
cp /tmp/pg_crypto.full lib/crypto.ts
commit "feat: entropy score and stream builder" lib/crypto.ts ; gap

commit "feat: 3D threat-map globe (react-three-fiber)" components/Globe.tsx ; gap
commit "feat: marketing landing page" app/page.tsx ; gap
commit "feat: live attack-and-defence demo" app/demo/page.tsx ; gap
commit "feat: design system page" app/design-system/page.tsx

rm -f /tmp/pg_globals.full /tmp/pg_crypto.full
echo
echo "Done ($(git rev-list --count HEAD) commits). Next:"
echo "  git remote add origin <your-repo-url>"
echo "  git push -u origin main          # or open your PR, then push"
