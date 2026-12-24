cd .runs/review-fix/wt || exit 9
step() { echo "== $1"; shift; "$@" > ../last.log 2>&1; echo "exit $?"; grep -aE "^(ℹ (tests|pass|fail)|Ran |OK|FAILED)|headquarters, " ../last.log | sort -u | cut -c1-330 | head -12; }
step "build head" npm run build
step "browser head" node --test tests/browser/credits-window.test.mjs
step "tokens" python -B scripts/test.py tests/invariants/test_browser_view_token_values.py
step "prettier" npx prettier --check tests/browser/credits-window.test.mjs
step "eslint" npx eslint tests/browser/credits-window.test.mjs
git checkout -q b6d9a9f5 -- src/browser/credits.css
step "build base css" npm run build
step "browser base css" node --test tests/browser/credits-window.test.mjs
echo done
