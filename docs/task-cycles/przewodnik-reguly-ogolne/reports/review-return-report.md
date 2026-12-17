FAIL c3b3c23cc2d35b2272dc3d1c872edc8cfd9c9622

# Review of the return step — przewodnik-reguly-ogolne

Range `73055b80..c3b3c23c` (one commit, 15 files in `src/browser/`, 30 lines added, 30 removed). `git rev-parse HEAD` = `c3b3c23cc2d35b2272dc3d1c872edc8cfd9c9622`, the head given; `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`, the commit the gitlink records.

## What the commit does, checked

- **Comments only.** `git diff --word-diff=porcelain 73055b80..c3b3c23c` shows no changed word but decision identifiers: every removed and added token is `D-39`, `D-40`, `D-44`, `D-133`, `D-331`, `D-447`, `D-507`, `D-509`, `D-511` or `D-513`, inside `/* */`, `/** */` or `{/* */}` blocks (each hunk read in full). No code, no stylesheet rule, no string a user sees. The build that `npm test -- tests/view/body-row-cells.test.mjs` runs first compiled every changed `.tsx` file.
- **Each changed citation, checked against `foundations/decisions.md`:**
  - dot „●” in `positive` away from the camp, frame of a character's card → D-447 (last binding paragraph): `character-screen.css:400`, `headquarters.css:252`, `:330`, `team-cards.tsx:52` (D-39 dropped, D-447 already there). Correct.
  - bar of the practice of a tree, track `text-disabled`, fill `text` → D-513: `character-screen.css:441`, `:448`, `character-trees.tsx:2`. Correct.
  - bar of a requirement in the header, track `highlight`, fill `text` while unmet, `positive` when met → D-133 (second binding paragraph and the first): `run-screen.css:318`, `:319`. Correct. `character-screen.css:449` see Minor 1.
  - bar of the solved maps of a region in `positive` → D-331 (third binding paragraph): `maps-screen.css:954`. Correct.
  - lines of a bracket in `text-label` → D-511: `program-panel.css:407`, `:753`. Correct.
  - destructive buttons → D-507: `program-panel.css:869`, `styles.css:430` (with D-44, which keeps the look), `condition-field.tsx:15`, `program-panel.tsx:596`, `rule-window.tsx:370` („Usuń z regułami”). Correct.
  - scale of temperature, frame of the temperature cell, number below its threshold in `danger`, assignment of values to fill roles → D-509: `run-screen.css:732`, `:801`, `:809`, `:824`, `:830`, `body-row-cells.tsx:2`, `:100`, `:108`, `:145`, `world-area.tsx:71`, `kitchen-sink/control-samples.tsx:280`, `kitchen-sink/kitchen-sink.css:83`. Correct; `body-row-cells.tsx:100` (`FILL_ROLES`) now cites D-509 alone, which is where D-508 puts the assignment.
- **Nothing outside the task widened:** the commit touches only citations of sentences the task moved out of D-39, D-40 and D-44.

## Findings

### Important

**I-1. The return step left citations of D-39, D-40 and D-44 for sentences that moved, the same kind it corrected in the 15 files, in `src/browser/` and in comments of `tests/`.**

The return step's method requires it to correct "every other place that states as what holds today what the change altered — a comment, the name of a test case, a guideline — in whatever file it stands" (`.the-way/task-cycle/skill/return_step.md:10-14`, WAY-420). The step corrected 30 such lines and left these (each read in context, and each checked against the decision that now holds the sentence):

`src/browser/`:
- `src/browser/view/controls/react-button.tsx:66-67` — "The role of the colour of a fill of a bar …: health in `positive`, satiety in its own role and nature energy in `text-strong` (D-39, D-40)." Which value fills in which role now stands in D-509 alone ("The fill of the bar of health stands in `positive`, that of satiety in `satiety-fill` and that of nature energy in `text-strong`…"); D-39 and D-40 keep only the roles. The return step's report says it left `controls/react-button.tsx` "because the sentence they cite stayed"; that holds for the roles and not for the assignment. This comment, in the file of the shared control, states the assignment as part of the shared control and attributes it to the decisions for the whole view, which is the reading D-508 names as a violation ("a decision for the whole browser view saying which value of the body row fills its bar in which role"). `body-row-cells.tsx:100`, the place that makes the assignment, was moved to D-509 in this very commit.
- `src/browser/view/send-lines.ts:64` — "The line has no dot before it, since it is no line of what the character does (D-39)." The dot now stands in D-447; D-329, which this comment restates, itself now reads "(D-447)".
- `src/browser/view/character-screen.tsx:100-101` — "The dot stands in `positive` while the character is away from the camp (D-39)" — D-447. And `:6` "(D-447, D-39)" for the dot, where D-39 no longer says it. The commit corrected the same dot in `character-screen.css:400`.
- `src/browser/view/status-row.ts:52` — the length of the fill of a requirement's bar "(D-40)"; D-40 no longer speaks of that bar, D-133 does.
- `src/browser/run-screen.css:1297-1298` — the icon flying to the mage in `text-strong` "though no text stands beside it (D-40, D-43)"; the sentence moved from D-40 to D-365 ("The icon on its plaque stands in `text-strong` … though it is no text and no text stands beside it"). D-43 still holds it; D-40 does not.
- `src/browser/styles.css:1631-1632` — "An icon of the drawing is a mask in `text-strong` … no text stands beside it (D-40, D-43)"; the sentence moved from D-40 to D-512. D-43 still holds it; D-40 does not.
- `src/browser/view/account-card.tsx:254` — "The text of the submit button while the form waits for the server (D-44)." The return step named it and left it as "true in part". The comment documents the waiting text alone (the field `waitingText`), which D-514 holds; what D-44 keeps — that the control is disabled and the form's fields with it — is not what this comment says. The handoff asked whether this blocks: as one of the places of this finding, yes; on its own it would be small, but it is the same defect the step was dispatched to remove.
- Not a defect: `src/browser/kitchen-sink/account-samples.tsx:25` ("The sentences of the server … as a form shows them (D-44)") cites the sentence of a refusal under the form, which stays in D-44; the return step's report lists it as a waiting text, which it is not.

`tests/` (the return step's report: "Not searched: comments in `tests/` beyond the `decision:` lines"):
- `tests/view/run-header.test.mjs:598` "D-40, D-133" and `:621` "D-40, D-39, D-133" — the header bar's roles; the `decision:` lines under `:621` already cite D-133 alone.
- `tests/view/held-items-bar.test.mjs:228` "D-40, D-133" and `:248` "D-40, D-39, D-133" — the same bar; the `decision:` line under `:248` cites D-133 alone.
- `tests/view/status-row.test.mjs:355` "D-39, D-40: the fill is as long as the share…" — D-133.
- `tests/view/end-question.test.mjs:256` "„Odrzuć” drawn as a plain button (D-44: it loses the copy's changes)" — that „Odrzuć” is destructive now stands in D-507; the `decision:` line under it already cites D-507.

Why it matters: these comments say that D-39, D-40 and D-44 hold sentences the task removed from them. An agent that later reads them — the cycles of tasks 4–7 rebuild exactly the body row, the header and the program editor — looks in the general decisions for the header bar, the dot, the flying icon or the assignment of fill roles and either finds nothing or, following `react-button.tsx:67`, writes the assignment back where D-508 forbids it. The return step is the step that exists to remove this drift, and it removed only part of it.

Evidence: `git grep -nE 'D-(39|40|44)\b' -- src/browser tests` at `c3b3c23c`, each hit above read with its context; the decisions D-509, D-447, D-133, D-365, D-512, D-514, D-507 and D-329 read at the sentences quoted.

Contradiction: no

### Minor

**M-1. `src/browser/character-screen.css:449`** — "twice the bar of the header of a map run (D-133)". D-133 names the header bar but says nothing of its thickness; the relation "twice as thick as the bar of the header" stands in D-513's *Rationale*. Citing D-133 as the decision of that bar is not wrong; D-513 (or both) would let the reader find the cited relation.

**M-2. Namings of places that moved to the decisions of those places, cited only to D-44** — `src/browser/styles.css:442-443` („Odbierz” in the report, "(D-44, D-39)"; the naming now stands in D-246, and D-39 no longer names „Odbierz”), `src/browser/styles.css:922` and `src/browser/view/controls/react-button.tsx:17` (the closed „+ nowa postać”, "(D-44)"; now D-502), `guidelines/coding-browser-module.md:346` and `:348` (the same two, "D-44"). The kind and look these lines describe stay in D-44, so the citation holds for the kind; adding D-246 / D-502 would point to where the naming now stands. The guideline file is within the 120 000-token budget only by about 77 tokens, so an edit there must not lengthen it.

**M-3. `guidelines/styleguide-browser-view.md:333-342`** — the waiting texts of the forms and of „Wyślij ponownie” are cited only by "(D-44)" at the head of the item "loading", while D-514 now holds them (the line cites D-514 only for the pull, at `:344`). The rule's *Decision* (`:306`) names D-514. And `tests/view/body-row.test.mjs:111` cites "(D-337, D-39)" for the thresholds of the body; the thresholds are D-337's, and D-39 no longer speaks of the body row.

## Declined to judge

- The comments and citations the whole change wrote in `27e72a9e..73055b80` beyond what the return step should have corrected — reviewed by the review of the whole change and of its fix (PASS); this review judges only the return step's commit and what it left.
- Citations of D-39 and D-40 for a role's meaning, not for a moved sentence (for example `headquarters.css:152`, `run-screen.css:372`, `run-screen.css:1717`, `maps-screen.css:185`, `team-cards.tsx:2`) — the meaning stays in those decisions, so they are no defect.
- Sentences about single places in D-42, D-43, D-46, D-274, D-499 and D-500 — outside the task (*Out of scope*).

## Checks

- `git diff --word-diff=porcelain 73055b80..c3b3c23c` filtered to changed words — only decision identifiers changed (manual check, read in full).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 136 info".
- `npm test -- tests/view/body-row-cells.test.mjs` (builds the application first, then runs the file) — exit 0, 9 pass, 0 fail; started 15:12:55, ended 15:13:07.
- `git grep -nE 'D-(39|40|44)\b' -- src/browser tests guidelines .claude/skills .agents/skills src/browser/AGENTS.md AGENTS.md` — the source of I-1, M-2 and M-3 (manual reading of each hit's context).
- Not run: the full gate (`npm test` with no file), held back by the human's launch message. Unchecked.
- No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, read whole: D-39, D-40, D-44, D-447, D-507, D-508, D-509, D-511, D-512, D-513, D-514, D-331; D-133 its binding sentences, *Relations*, *Verification* and the start of its *Rationale* — to check each changed citation and each place left.
- `foundations/decisions.md`, searched: D-320, D-322, D-365, D-329 at their sentences on the badge, the plaque of a discovery, the flying icon and the dot — to find where the moved sentences landed.
- `guidelines/styleguide-browser-view.md:330-353` and `guidelines/coding-browser-module.md:346-352` — reached by the search for D-39, D-40 and D-44 in the guidelines, which the return step reports as having no hit.
- `scripts/test.py:53-91` and `package.json` — to make sure `npm test -- <file>` runs one file and not the full gate.
- Context lines of the `src/browser/` and `tests/` hits named in I-1, M-2, M-3.

## Working copies

- None under `.runs/review-return/`; the directory was not created.
- One log file of the focused test stood at `a scratch file outside the repository`, outside the directory the handoff names; removed. No remainder. The reviewed worktree stays clean (`git status --short` empty).

## Unread material

- `reports/review-whole-report.md` and `reports/review-fix-report.md`: not read (named for orientation; the return step's commit is judged on its own).
- D-133: the tail of its *Rationale* and its *Rejected* not read.
- D-246, D-502, D-503, D-217, D-222, D-510: not read; checked only through the comments that cite them.

## Searches not found or unclear

- No decision states the thickness of the bar of the header of a map run or that the bar of a tree is twice as thick as it, outside D-513's *Rationale*; so which decision `character-screen.css:449` should cite is a judgment (M-1).
- No binding sentence states that the length of a requirement's fill is the share of its count; `status-row.ts:52` and the test comments that say it are taken to cite the decision of that bar, D-133.
