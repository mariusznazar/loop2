# Report — slice 4 (executor, `make-change`, „a slice”), task `mapy`

**Status:** done

**Commit:** `ed199dfd` on `task/mapy`, after base `0e055f30`. Commit made by path (`git add` of the four files).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/trip.test.mjs` | 1 | 1 |
| `tests/view/character-screen.test.mjs` | 4 | 4 |
| `tests/view/end-window-lines.test.mjs` | 1 | 1 |
| `tests/view/trip.test.mjs` | 3 | 3 |

Files with no report from the foundation check stay unchanged: `tests/view/trip-plan.test.mjs`, `tests/view/status-row.test.mjs`.

Only `decision:` comment lines changed. No assertion, case, name or expected value changed.

## Quotations replaced

- `tests/sim/trip.test.mjs:288` (D-188): the whole current D-188 paragraph, as the cut-warning requirement the case checks.
- `tests/view/trip.test.mjs:160` (D-188): sentence 1 re-quoted from the new wording; sentence 2 was not reported and is unchanged.
- `tests/view/trip.test.mjs:176` (D-329): the name-as-link sentence no longer exists in D-329. The case checks the enter line („Wejdzie: …”), so the quote is the card sentence of D-329 that holds „Wejdzie: …” and „Wejdzie: nic”, through „(D-188)”. The sentence begins with „The card …” and carries the words „held in the window”, which the orchestrator noted live in D-504. Re-point this quote if the orchestrator prefers D-504 for those words.
- `tests/view/trip.test.mjs:177` (D-180): „The page of a map shows what of the plan enters” (replaces „The card of a map shows …”).
- `tests/view/character-screen.test.mjs:511` (D-244): „… as one line in the role `text`, … with the button „Zatrzymaj”” (the „Kto idzie” clause dropped).
- `tests/view/character-screen.test.mjs:720` (D-287): the whole sentence beginning „Under the inactive „Wejdź jako {imię} →” of that card …”, which carries the rank sentence in the tab „Umiejętności”. A quote of only the rank clause cannot start a sentence, so the whole sentence is quoted.
- `tests/view/character-screen.test.mjs:924` (D-274): „… of the card „Wyślij na wyprawę”.” (was „of the card of a map”).
- `tests/view/character-screen.test.mjs:1112` (D-272): the first sentence of D-272, with „on its tile in the card „Wyślij na wyprawę”” in place of „and on its card on Siedziba (D-446), and text stands on a solid background, never on a picture”. The case checks the figure among the gear tiles, which that sentence still states.
- `tests/view/end-window-lines.test.mjs:415` (D-53): „… leads to the page of the map it opened on the screen Mapy”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, run before and after my change. It is not a pass: the report on the base has 225 errors and after my change 216. The nine reports for my six files are gone; none remains in `tests/view/character-screen.test.mjs`, `tests/view/trip-plan.test.mjs`, `tests/view/trip.test.mjs`, `tests/sim/trip.test.mjs`, `tests/view/status-row.test.mjs` or `tests/view/end-window-lines.test.mjs`. The other 216 errors stand in other files and were not mine; the check does not finish green from this slice alone.
- `node node_modules/prettier/bin/prettier.cjs --check` on the six files — exit 0.
- `npm test -- tests/view/character-screen.test.mjs` — exit 0, 47 of 47 pass.
- `npm test -- tests/view/trip-plan.test.mjs` — exit 0, 14 of 14 pass.
- `npm test -- tests/view/trip.test.mjs` — exit 0, 8 of 8 pass (rerun alone to record its own count).
- `npm test -- tests/sim/trip.test.mjs` — exit 0, 27 of 27 pass.
- `npm test -- tests/view/status-row.test.mjs` — exit 0, 20 of 20 pass.
- `npm test -- tests/view/end-window-lines.test.mjs` — exit 0, 12 of 12 pass.
- No test failed, so no base measurement was needed and no red run is kept.
- Own-work check: requirement — each reported quote states the requirement its case checks, and nothing else changes. Check — the foundation check lines for the six files (gone, see above), `git diff` restricted to the four files (9 lines changed, all `decision:` comments), and the six test runs above. Mutation testing was not run: the change alters comments only.
- Full gate (`npm test` without file argument, CI, `gate_times.py`) — not run, held back by the cycle as the handoff states.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` and `guidelines/coding.md` whole (required before tests).
- Read the decision entries D-188, D-244, D-180, D-53, D-329, D-287, D-272 and D-274 in the bodies the checker reads (binding paragraphs), and the foundation checker's quotation rule (`.the-way/elements/common/foundation_check.py`, around line 940–995), to see that a quote must begin a sentence of the binding paragraphs.
- Read the Read-range of `tests/view/character-screen.test.mjs` in part only: the decision lines of the ranges (369–385, 429–445, 496–523, 716–781, 1176–1192, 1752–1768, 2010–2026) and the reported cases. Cases in those ranges that quote unchanged text were left as they are.

## Working copies

- `.runs/executor-4/` held the foundation-check outputs and the test outputs of this slice. Removed before return (see the final step below for the exact command and result).

## Other places that state what changed

None. The slice changes quotations of decisions only; it alters no count, name, list or path that another file states.

## Searches not found or unclear

None.

## Unread material

- `foundations/decisions.md` D-504 and D-505: not read (not quoted by my slice).
- `tests/view/character-screen.test.mjs` ranges listed in the Read section: read in part (see Reaches beyond the dispatch).

## Defects left uncorrected

None were met beside the slice's reports.

## Choices

- The D-287 quote at `tests/view/character-screen.test.mjs:720` quotes the whole sentence rather than the rank clause, since only a sentence start passes the check.
- The D-329 quote at `tests/view/trip.test.mjs:176` is a long card sentence (see Quotations replaced). Its alternative is the D-180 sentence alone, which was kept as the quote at line 177.
- The name-as-link requirement of the old quote at `tests/view/trip.test.mjs:176` is not in the written D-329 and no test of the case checks it, so the quote was replaced by the enter-line sentence, not dropped.
