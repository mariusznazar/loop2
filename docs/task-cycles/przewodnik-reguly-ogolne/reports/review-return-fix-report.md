PASS c3a7488a0276c28139a2a2209ac3dcb156e8a596

# Review of the fix of the return step's findings (range c3b3c23c..c3a7488a)

Range: `c3b3c23c..c3a7488a`, one commit `c3a7488a`, 15 files, 23 lines added and 23 removed. `git rev-parse HEAD` = `c3a7488a0276c28139a2a2209ac3dcb156e8a596`, the head given. `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`, the commit the gitlink records. Full diff read.

## Findings

### Critical

none

### Important

none

### Minor

**N-1 (new in the fix). `guidelines/styleguide-browser-view.md:344`** — the waiting text of the pull, „zmienia napis na „Wciąganie…” (D-401)”, now cites D-401 alone; the fix removed D-514 from it (before: „(D-514, D-401)”). D-401 (`foundations/decisions.md:4321-4325`) holds the button „Wciągnij programy z poprzedniego zapisu” and the sentence beside it, but not „Wciąganie…”; that waiting text stands in D-514 (`foundations/decisions.md:5801`: „the button „Wciągnij programy z poprzedniego zapisu” reads „Wciąganie…” while its pull waits (D-401)”). So the line attributes the sentence to a decision that does not hold it — the kind of citation the task removes. It does not block: the head of the same item, `:333`, now cites „(D-44, D-514)” and the rule's *Decision* line `:306` names D-514, so a reader of the item finds D-514. The trade to keep the length was not needed: „(D-514)” in place of „(D-401)” at `:344` costs no character and points to where the sentence stands.

**N-2 (WAY-420 sibling of M-2, outside the diff). `guidelines/styleguide-browser-view.md:427`** — „przycisk przerywany (D-44), dziś zamknięte „+ nowa postać” po kartach zakładki „Drużyna” Siedziby” cites the naming of the closed „+ nowa postać” to D-44 alone, the same citation the fix extended with D-502 at `src/browser/styles.css:922`, `src/browser/view/controls/react-button.tsx:17` and `guidelines/coding-browser-module.md:348`. D-44's body no longer names „+ nowa postać” (it stands only in its *Rationale* and *Rejected*); D-502 (`foundations/decisions.md:11869`) does. As in M-2, the citation holds for the kind, so the line is not false, only incomplete. `:1087` („(D-44; reguła The screen Siedziba)”) points to the screen's rule as well and is fine. Minor, as M-2 was.

## Findings of the findings file

- **I-1 — fixed.** Each place now cites the decision that holds the sentence, checked in `foundations/decisions.md`:
  - `src/browser/view/controls/react-button.tsx:67` — fill roles → D-509; D-509 at `:12923` holds „The fill of the bar of health stands in `positive`, that of satiety in `satiety-fill` and that of nature energy in `text-strong`”.
  - `src/browser/view/send-lines.ts:64`, `src/browser/view/character-screen.tsx:6` and `:101` — the dot → D-447; D-447 at `:5027` holds the dot „●” before the line of what the character does, in `positive` away from the camp and `text-secondary` at it. D-39 no longer names the dot (grep of D-39's entry for „dot|●|Odbierz”: no hit).
  - `src/browser/view/status-row.ts:52` and the comments of `tests/view/run-header.test.mjs:598, :621`, `tests/view/held-items-bar.test.mjs:228, :248`, `tests/view/status-row.test.mjs:355` → D-133; D-133 at `:6166-6168` holds the bar of a requirement, its track in `highlight`, a met fill, name and numbers in `positive`, an unmet fill in `text`.
  - `src/browser/run-screen.css:1298` → D-365 (`:13917`, the flying icon in `text-strong` though no text stands beside it), D-43 kept.
  - `src/browser/styles.css:1632` → D-512 (`:12938`, the icons of the drawing in `text-strong`), D-43 kept.
  - `src/browser/view/account-card.tsx:254` → D-514 (`:5801`).
  - `tests/view/end-question.test.mjs:256` → D-507 (`:5771`, „Odrzuć” of the question is destructive).
  - `src/browser/kitchen-sink/account-samples.tsx:25` left as the finding allowed.
- **M-1 — fixed.** `src/browser/character-screen.css:449` „(D-133, D-513)”; the relation „twice as thick as the bar of the header” stands in D-513's *Rationale* (read).
- **M-2 — fixed** at the five places named: `src/browser/styles.css:443` „(D-44, D-246)” (D-246 holds „Odbierz” in the report, `:10294`), `src/browser/styles.css:922` and `src/browser/view/controls/react-button.tsx:17` „(D-44, D-502)”, `guidelines/coding-browser-module.md:346` and `:348`. In the guideline the fix paid for the citations by dropping „Siedziby” and „na Siedzibie”; the place is now named by D-246 and D-502, there is one report with „Odbierz” and one „+ nowa postać”, so the sentence keeps its meaning. A sibling place remains (N-2).
- **M-3 — fixed.** `guidelines/styleguide-browser-view.md:333` „(D-44, D-514)” for the waiting texts; `tests/view/body-row.test.mjs:111` „(D-337)” (D-337 holds the thresholds, below 35 °C and below 30, `:12511`). The trade at `:344` brought N-1.

## Judgment of the commit

- Comments and references only: every changed line of a `.ts`, `.tsx`, `.css` and `.mjs` file is a comment line (`git diff -U0 c3b3c23c..c3a7488a -- '*.ts' '*.tsx' '*.css' '*.mjs'`, the changed lines not starting with `*`, `//` or `/**`: none). The two Markdown files change only citations, plus the two place words of M-2.
- No code that passes a test without meeting its requirement: the fix touches no code.
- Stale citations remaining: `git grep -nE 'D-(39|40|44)\b' -- src/browser tests guidelines` (420 lines), filtered to non-`decision:` lines near the words of the moved sentences (dot, fill, bar, icon, mask, flight, waiting texts, „Odbierz”, „+ nowa postać”, header, satiety, health, nature energy, „Odrzuć”, threshold, and Polish equivalents), each hit read in context. None is new in the fix or in a finding's own place. Read and judged true: `src/browser/styles.css:695` (D-40 still holds the body-row cell's name in `text-strong` under the pointer, read in D-40), `src/browser/character-screen.css:362` (the dot cited to D-447), `src/browser/run-screen.css:237` (names in `text-strong`), `guidelines/styleguide-browser-view.md:1084` („Odbierz” cited D-44, D-39, D-246 — D-246 present). The one sibling left is N-2.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors”.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, „0 error, 0 warn, 136 info”.
- `node --check tests/view/{body-row,end-question,held-items-bar,run-header,status-row}.test.mjs` — exit 0 each.
- `npm test -- tests/view/<file>.test.mjs`, one file per run — exit 0 each: body-row 28/28, end-question 17/17, held-items-bar 8/8, run-header 25/25, status-row 20/20.
- Count of the five guideline files, characters ÷ 2.5 (`CHARACTERS_PER_TOKEN = 2.5` and `len(read_text)` in `.the-way/task-cycle/slice_size.py`), from `git show <rev>:guidelines/<file>`: `coding.md` 17 370, `testing.md` 104 257, `coding-browser-module.md` 29 147 → 29 139, `styleguide-browser-view.md` 145 313 → 145 313, `coding-browser-api-client.md` 3 720; total 119 922.8 at `c3b3c23c` and **119 919.6** at `c3a7488a`, under 120 000. The set of five was inferred: it is the one set that reproduces both figures the handoff and the findings file give (with `coding-simulation-module.md` in place of the API client the total is 120 274.8).
- Manual: each changed citation compared with the decision text, as listed under the findings of the findings file.
- Not run: the full gate (`npm test` without a file), held back by the human's launch message; the cycle runs it.

## Reaches beyond the dispatch

- `foundations/decisions.md`: the bodies of D-133, D-246 (lines with „Odbierz”), D-337 (lines with the thresholds), D-365 (the icon sentence), D-401, D-447 (the dot paragraph), D-502 (first paragraph), D-507, D-509, D-512, D-513 (with its *Rationale*), D-514, and greps of D-39, D-40 and D-44 for the moved sentences — to check each changed citation. D-39 and D-40 also read at the merge base for the sentences they held before the task.
- `.the-way/task-cycle/slice_size.py` (the measure only) — for the count.
- `guidelines/styleguide-browser-view.md:300-346, 424-428, 1080-1090`, `src/browser/styles.css:690-700`, `src/browser/character-screen.css:358-366`, `src/browser/view/controls/react-button.tsx:8-21`, `tests/view/end-question.test.mjs:253-262` — context of the hits.

## Working copies

- `.runs/review-return-fix/` in the worktree: created empty and removed; nothing remains.
- Outside the worktree, in the session scratchpad: `a scratch file outside the repository` and the logs `t-<file>.log` of the five test runs; not part of the repository.

## Unread material

- `reports/review-return-report.md`: not read; the findings file carries its findings word for word, with its evidence.
- `task-frozen.md`: not read; the handoff names no passage of it to judge against, and the fix is bounded by the findings file.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`: not read whole; the fix changes comments and citations only, and each changed passage was read in context.
- `foundations/decisions.md`: entries read in part, as listed under the reaches.

## Searches not found or unclear

- The sentence „the fill is as long as the share of the count in the number required, never more than whole”, which the comments at `src/browser/view/status-row.ts:52`, `tests/view/run-header.test.mjs:598`, `tests/view/held-items-bar.test.mjs:228` and `tests/view/status-row.test.mjs:355` cite to D-133: not found in D-133, nor in D-40 at the merge base. D-133 is the decision of that bar, so the citation is the right one; the length itself stands in no decision. Pre-existing, outside the fix.
- Which five guideline files the budget counts: not named in the handoff or the findings file; inferred from the figures, as under Checks.
