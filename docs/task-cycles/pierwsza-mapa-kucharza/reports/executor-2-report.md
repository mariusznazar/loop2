# Executor report — slice 2 (run-screen reason at the running rule; fractions of temperature)

**Status:** done with concerns. The code and the focused tests are done; the walk in the running product is only partly done (see "Walk").

## Commits (branch task/pierwsza-mapa-kucharza, base 13b882ead)

- b3463d148 fix: :bug: show no reason at the rule that is running
  - `src/browser/view/rule-row.tsx` (+6 −1): the reason is not drawn for the rule `signs.running`; the judging is untouched.
  - `tests/view/rule-running-reason.test.mjs` (new, +165).
- 1502895cb fix: :bug: write the fractions of degrees a minute with two significant digits
  - `src/browser/view/body-row.ts` (+14 −3): new function `perMinute` (own function, `plain` unchanged); used for the fall, the campfire, the furnace and the warm clothing in the explanation of temperature only.
  - `src/browser/sim/data/balance.ts` (comment above `insulationCap` now names the warm meal and the working brew).
  - `tests/view/body-row-clothing.test.mjs`: 0,02184 → 0,022 (two places), 0,01992 → 0,02; prettier re-wrapped one array row (the edit made it fit a line).
  - `tests/view/body-row-dish.test.mjs`: 0,0132 → 0,013.
  - `tests/view/body-row-explanation.test.mjs`: new case, Las at −1 °C gives 0,02604 → "0,026"; campfire "0,5" unchanged.

## Test first (red) and after (green)

- Red, rule-running-reason: `node --test --test-concurrency=2 tests/view/rule-running-reason.test.mjs` exit 1 — "the running row names no reason beside the plaque „teraz”: expected null, got "tu nie płonie ognisko"" (the cook character, campfire not burning). Preconditions passed first.
- Red, fraction tests (run against the build made before the change): the same four-file command, exit 1, 6 failing tests (clothing ×3 expectations, dish 0,013, explanation 0,026 and the clothing precondition).
- Green after the change: `node --test --test-concurrency=2 tests/view/rule-running-reason.test.mjs tests/view/body-row-clothing.test.mjs tests/view/body-row-dish.test.mjs tests/view/body-row-explanation.test.mjs` exit 0, 28 tests pass.
- Regression set: `node --test --test-concurrency=2 tests/view/rule-signs.test.mjs tests/view/rule-fault.test.mjs tests/view/rule-plaques.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-warm-clothing.test.mjs tests/view/body-row.test.mjs` exit 0, 66 pass, 0 fail.
- `npm run build` exit 0 (before and after the change, through `heavy.py`).
- Prettier `--check` on all changed files: pass (after the one re-wrap above). ESLint on the changed source and test files: exit 0.
- Foundation check `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, both `the quotation stands in no binding sentence of D-466` at `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`. Neither file is in my diff and D-466 is untouched, so these are not from this slice; not verified on the base by a separate run.
- Not run: `npm test` (forbidden on this computer), `tests/quality`, the rest of tests/view. Not checked by me: the full gate.

## Walk of the running product (partial)

- Started `npm run local` (https://127.0.0.1:58253); stopped again with `npm run local:stop`.
- Account made by `POST /api/accounts` from the page (201), not through the login card; the card was not walked.
- Composed state: cook "Ala" in the forest with program rules "Eksploruj" and "Ugotuj · zupa jagodowa", the cooking under way (the composition of the test). Document sent by `PUT /api/saved-game` (200, revision 1).
- Computer layout 1280 × 720 (in a second browser context, because the MCP browser refuses the self-signed certificate): the game showed „Minuta 0 (pauza)”, the row "Ugotuj" stood as `running bar-blocked` with no `.rule-reason`, the row "Eksploruj" stood as `winning`. The plaque "teraz" was not on the cooking row there: the screen read "TERAZ — Czeka — pauza" (paused at minute 0, D-334), so the walk did not reach the state of a cooking that runs.
- A click on "▶︎ Wznów" to move on timed out (the button was not found after the reload), so the state after the cooking ended was not read.
- Phone layout 360 px: not walked.
- Screenshots: none.
- Not walked: the case "the reason stands again once the action ends" in the product; the fraction text in the running product (the explanation of temperature was not opened in the product; covered by jsdom tests only).

## Reaches beyond the dispatch

- Read `guidelines/styleguide-browser-view.md` whole (it needed two reads), `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `foundations/part_map.md` lines 1–40, `src/browser/view/rule-row.tsx`, `src/browser/view/body-row.ts` whole, `src/browser/sim/run-readouts.ts` lines 1–60, `.claude/skills/loop2-play/SKILL.md` lines 33–50 and 391–465, `.the-way/task-cycle/change/{SKILL,slice,walkthrough}.md`.
- Foundation entries read by search: `foundations/decisions.md` D-308 (the sentence "names no reason ... names its reason again" is already there), D-527, D-1096; `foundations/invariants.md` rule-state-from-pick. I did not change any foundation file (not in my *Change*).

## Other places that state what changed

- Search for "0,02184", "0,01992", "0,0132" in `tests/` and `src/browser/`: only the three test files above, all changed. `0,024`, `0,012`, `0,0072` in the explanation tests are two-digit and unchanged.
- The explanation of satiety, health and nature energy are not per-minute temperature numbers and are unchanged.
- The "teraz" reason rule is stated by D-308 and the invariant; both already say what the code now does, no edit needed.

## Choices and their cost

- `perMinute` cuts only the fraction part to two significant digits and keeps the whole part. For a value of one or more with a fraction, the fraction is cut, not the whole number. No number in the explanation reaches 1 except the health loss 0,35 and the start temperature 37 (whole), so the case did not come up. Cost if wrong: a future larger rate would show its whole part as written.
- The new test copies the helpers `wired`, `sentWith`, `program`, `rule` from `tests/view/rule-signs.test.mjs` (repetition named here, as the test-file convention in the file header allows). Cost: a fix to one copy must be made in both.
- The composed test character is of archetype "cook" (`createCharacter(..., "cook")`); with the default character the reason was "robi to kucharz" and not the campfire refusal the slice names.

## Working copies

- `.runs/executor-2/` in the worktree: build and test logs kept; the composition script, the state document and the generated Playwright file were removed. No worktree copies were made. No separate worktree to remove.
- Local game process stopped.

## Unread material

- `tests/view/body-row.test.mjs` read only by grep lines; `tests/view/rule-plaques.test.mjs` and `rule-fault.test.mjs` read by running them only.
- `guidelines/styleguide-browser-view.md` read whole. `.claude/skills/loop2-play/SKILL.md` read only in the named sections.

## Searches not found or unclear

- The explanation sentence "tu nie pali się ognisko" in the handoff: the running reason on this composed state is "tu nie płonie ognisko" (the words the game uses); the handoff's "nie pali się tu ognisko" was not found as a string in the code.
- The plaque "teraz" on a running cooking in the product: not found on the cooking row after the composed state reached the screen (screen was paused, see walk).
- `.claude/skills/loop2-play/SKILL.md` names no Playwright MCP with self-signed certificate; the MCP browser refused it (ERR_CERT_AUTHORITY_INVALID).
