PASS 78f2e831777b4329555a2df9b932ef5860e0d153

# Review of the whole change — program-w-przejsciu-bez-kopii

Range `f50dd9e3..78f2e831` (one commit, `78f2e831`, one author; no spec, no plan, no slice).
`git rev-parse HEAD` in the reviewed worktree is `78f2e831777b4329555a2df9b932ef5860e0d153`, the
head given; `.the-way` stands at `1c4e3df4`, the commit the gitlink records.

Counts: blocking 0 · Minor 3 (all within the task) · out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

**M1 — `src/browser/view/program-panel.tsx:1018-1023` (`showProgram`) and
`tests/view/run-screen.test.mjs:962-981`, within the task.** `showProgram` resolves the program
through `savedShown` (`program-panel.tsx:359-366`), not through `asPlayed`, so a panel of the screen
of a map run that is asked `showProgram(<the played program>)` shows the program the character plays
as a saved program — the state the change's own D-166 sentence says never stands there („the panel of
that screen shows it as the copy alone, never as the saved program”), and its doc comment
(`program-panel.tsx:184`, „as a pick on the list „Program:” does”) no longer holds for that number,
since a pick can no longer reach it. No code of the product calls `showProgram` on a panel in mode
`run` today (`src/browser/view/programs-entry.ts:111` is the only caller, on Programy), so no player
reaches the state; the author's report says the same. The one place that does reach it is a test:
the D-336 case „while the program panel shows a saved program a click on Teraz scrolls nothing”
builds its precondition with `game.panel.showProgram(1)` on a game of one program whose copy belongs
to program 1 (`underway()`/`diverged()`, `run-screen.test.mjs:750-768`), i.e. on exactly the state
D-166 now forbids. The test still protects D-336 (a `scrollToRule` that ignored `shown.kind` would
fail it), so it is not vacuous, but it rests on an unreachable state and on an interface that
contradicts the decision the change wrote. Suggested fix: let `showProgram` of a panel in mode
`run` go through `asPlayed` (or say in its comment that it serves Programy alone), and give the D-336
case a second program to pick.

**M2 — `src/browser/view/program-panel.tsx:340-351` (`canSwitchTo`), within the task.** The
condition `run.copy.programId !== shown.programId` can no longer be false through the product: the
panel of a map run never shows the copy's program as a saved one. The probe
`reports/review-whole-probe.mjs` replaced it with `true` in the built panel and ran
`program-panel`, `account-screen`, `rule-signs` and `run-screen` tests: 0 failing
(`reports/review-whole-probe-result.txt`). The author kept it on purpose as the statement of D-174's
sentence and named the cost. A line no test can fail, under the threshold of the size rule; Minor
by WAY-363. Either drop it or keep it with a comment that it guards `showProgram` (see M1).

**M3 — `src/browser/view/program-panel.tsx:213-254` (`UNSAVED_MARK`, `programListOptions`),
mandated by the task (*To do* 1), within the task.** The mark is appended to a name the player
types, and D-169 keeps names unique precisely so that „two positions of one select list” never
read the same. A player who names a program „Las — niezapisane zmiany” and plays „Las” with unsaved
changes sees two positions reading the same; the top one is always the played program, so the
player can still tell them apart by place. The author names this as a side observation. A defect
of the format the task gives, rare and of small effect on the user; Minor.

## The orchestrator's points

1. **„Zmień nazwę” and „Usuń” no longer reach the played program on the screen of a map run.**
   The change meets the task there. *To do* 1 says the first position behaves „jak dziś wybór
   „Kopia w przejściu””, and with that position chosen both buttons were hidden before the change
   and are hidden now (`program-panel.tsx:589-605`, `copyShown`); the answer of *Questions to settle*
   puts the saved version of that program on Programy („zapisaną wersję gracz ogląda i zmienia na
   ekranie Programy”), and *To do* 1 removes its second position. The consequence is recorded in
   D-166's rationale under „Accepted with it” (`foundations/decisions.md:9089`), and D-168's
   deletion of the played program stays possible from Programy, its tests moved to that path
   (`tests/view/program-panel.test.mjs`, „a program deleted during a map run stays at the top…”,
   „a copy whose program was deleted keeps its heading…”). No contradiction with any decision that
   stays in force.
2. **D-384's new sentence** (`foundations/decisions.md:9275`). It carries meaning the task gives,
   not a new choice: without it D-384's own sentence („after „Usuń” of the program shown … the
   panel shows the first program of the list”) would, where that first program is the played one,
   require the state that *Settlements to record* row 1 („jego zapisanej wersji na tej liście nie
   ma”) and the new D-166 forbid. It is the minimal reconciliation, it names D-166 as its source,
   and its *Verification* and test („„Usuń” of the program shown, where the first of the list is the
   one the character plays…”) follow it; the probe shows that test is the one that fails when
   `asPlayed` is removed.
3. **The `pick` helper** (`tests/view/program-panel.test.mjs:181-188`). It now asserts that the list
   offers the value before it dispatches the change, so a pick of a position the list lacks fails
   loudly instead of passing vacuously. I read every changed case: each pick of „another” program
   now picks one the list offers, and the requirement each case cites keeps an assertion that fails
   when it breaks. The assertion removed at the old `pick(game.root, "1")` „own program” in the
   switch case (D-174 „Beside the program the copy belongs to, the button is gone”) holds a state
   the change makes unreachable; the sentence keeps its check in the same case („copy shown”, before
   any pick) and in „the panel of a map run's screen holds the sentence of Programy nowhere”. The
   probe confirms the list's filter, the mark and `asPlayed` each fail at least one test when
   broken. The one requirement that lost its test is the condition of M2, which the product can no
   longer reach. No changed case carries a line `invariant:`.
4. **Every way the panel of a map run can show the played program as a saved one.** I traced each
   writer of `shown` in `createProgramPanel` (`program-panel.tsx:913-1057`): the list's `onChange`
   (only values the list offers, the played program never among them); `update` → `nextShown`
   (a run started or a first state with a run gives the copy; otherwise the last branch goes
   through `asPlayed`, which covers a deletion that falls back to the first program, the moment
   inside a switch, and a state with a run arriving after one without, as after a sign-in with the
   panel kept); `createProgram` (a new number, which no copy belongs to); `switchProgram` (the copy);
   `addDiscoveredRule` (the copy); `showProgram` (savedShown, not asPlayed — see M1; called on
   Programy alone). No way through the product; the one way through the panel's interface is M1.
5. **No word of the game calls the played program „kopia”.** `src/` holds no „kopi” in any form but
   „Kopie” of „Kopnij” (`src/browser/sim/data/actions.ts:261`) and „Kopiuj” on Programy
   (`program-list.tsx`, `programs-entry.ts`, `sim/programs.ts`), which the acceptance criterion
   excepts. The panel (new test reading the whole text of the panel in five states), the question
   (`end-question.test.mjs`), the chronicle (`chronicle.test.mjs`) and the hint (`hints.test.mjs`)
   each hold the new wording by an exact text. Every wording matches *To do* 2–6 word for word, and
   the styleguide's quote matches *To do* 7.

## Against the task

Every item of *To do* is met by the commit: 1 (`programListOptions`, `asPlayed`, `switchProgram`
→ copy), 2 (heading `copyProgramName`), 3 (line), 4 (`copyLacksSentence`), 5 (`actEntries`), 6
(`copyChange`), 7 (styleguide line 1636). *Settlements to record* row 1 → D-166 (sentence,
*Verification*, rationale, *Rejected* with both ways not chosen) and D-174 (its sentence carries
the top position after a switch); row 2 → D-171 (new paragraph, *Verification*, a pair of examples
for the text no test reaches, rationale). Every decision of *Decisions in play* changes as it says:
D-166, D-174, D-171, D-168, D-172, D-342, and D-173, D-212, D-96 in their quotes alone; D-482 and
D-164 untouched. The code does what each changed entry says (WAY-263): checked sentence by sentence
against `program-panel.tsx`, `chronicle-entries.ts`, `end-question.tsx` and `hints.ts`. *Out of
scope* is respected: „przejście” stays; „Kopiuj” and D-167, D-169, D-442 untouched. Nothing is
added that the task did not ask, except D-384's sentence, judged in point 2.

## Against the guidelines

- `guidelines/coding.md`: ESLint and Prettier pass on the changed code files; the size rule reports
  nothing over a threshold on base and head (`program-panel.tsx` 1042 → 1057 lines, under the
  800-lines-of-code threshold by the author's count of 783).
- `guidelines/coding-browser-module.md`: no hook or effect changed; the shared select list and
  buttons stay the controls; `copyProgramName` imported from `chronicle-entries.ts`, a pure function,
  as the rule on pure functions allows.
- `guidelines/coding-content-data.md`: `hints.ts` stays a constant.
- `guidelines/testing.md`: each changed expectation names its cause in the requirement (the changed
  decisions, cited by the case's `decision:` lines); no equality weakened to containment; new cases
  have one behaviour each with their data in the case.
- `guidelines/styleguide-browser-view.md`: the line keeps `warning` (`copy-line`); the long name with
  the mark is cut with an ellipsis in the closed list, as „A name typed by the player breaks in its
  row” allows for a select list, the author measuring it at 360 px; focus goes to the list when
  „Usuń” goes with the panel's change to the top position („Focus does not fall to the page”). The
  change of the styleguide is one quoted line; its form against
  `.the-way/product-guidelines/template.md` and the styleguide template is unchanged.
- `src/browser/AGENTS.md`: no colour, length or font value written.

No reserved choice is taken. No trust boundary of the part map is touched; no operation that
cannot be undone. No screenshot file is among the commits. No code was found that passes a test
without meeting its requirement.

## The author's own-work check and walk

The requirement the author named — no text calls the played program „kopia” — is a fair weak point,
and its checks (search of `src`, the five-state panel case, the page text in the walk) would catch
it unmet. The weaker point is point 4 above (the panel reaching the played program as saved), which
the author also traced and covered; M1 is what the trace left. The walk's cases follow from *To do*
1–6 and D-168, D-174, D-384; each unchecked case gives a reason; its judgment that the change alters
what the player sees agrees with the change.

## Structure of the code

`python -B .the-way/task-cycle/change_file_sizes.py f50dd9e3 78f2e831`: 16 files, +147 lines;
code files `program-panel.tsx` 1042 → 1057, `chronicle-entries.ts` 523 → 527, the others unchanged
in length. The size run (`node tests/quality/eslint-size-rules.mjs`) names nothing over a threshold
in the base worktree nor in the head worktree, so the change pushed nothing over one. No function
grew past what it was beyond a few lines (`programListOptions`, `nextShown` with the new
`asPlayed`, `remove`). Code with no user after the change: the condition of M2. No name became
untrue: `copyProgramName`'s comment was widened to the panel; `COPY_VALUE`, `copyLacksSentence`
and the `copy-*` classes name the mechanism, which the task keeps.

## Declined to judge

- The hint of the first change standing over the name field opened by the first „Zapisz jako nowy
  program” (author's side observation): outside the task — the stack and the field's order are not
  changed here, and D-482 lets a frame cover what lies under it.
- The quoted ways never taken in *Rejected* of D-342 („Zmieniono kopię programu”) and D-172
  („Program {nazwa} zmienił się od startu przejścia…”): outside the task — they record alternatives
  weighed, not texts of the game.

## Checks run

| Check | Where | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | exit 0 — 0 error, 0 warn, 122 info |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | exit 0 — 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py f50dd9e3 78f2e831` | reviewed worktree | exit 0 |
| `npx eslint` on the 14 changed code and test files | reviewed worktree | exit 0 |
| `npx prettier --check` on the same files | reviewed worktree | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | base worktree | exit 0 — 0 over a threshold in 475 files |
| `node tests/quality/eslint-size-rules.mjs` | head worktree | exit 0 — 0 over a threshold in 475 files |
| `npm run build` | head worktree | exit 0 |
| `node --test` on `tests/sim/copy-actions`, `hints`, `trip`, `tests/view/account-screen`, `chronicle`, `end-question`, `hints-program-panel`, `program-panel`, `rule-signs`, `run-screen`, `program-list` (`.test.mjs`) | head worktree | exit 0 — 405 of 405 |
| Probe `reports/review-whole-probe.mjs`: four mutations of the built panel, each run against `program-panel`, `account-screen`, `rule-signs`, `run-screen` tests | head worktree | `asPlayed` removed: 1 failing; list filter removed: 7; mark removed: 4; `canSwitchTo` copy test removed: 0 (M2) — `reports/review-whole-probe-result.txt` |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/data/hints.ts:86"`, then the same with `:85-87` (09:08–09:11 and 09:11–09:14) | head worktree | exit 0 both, but 0 mutants made („All files n/a”): the mutation check of the one changed simulation file stays unverified. The changed sentence is held instead by the exact text of `copyChange` in `tests/sim/hints.test.mjs:25-26`, which a mutated string would fail |
| Manual: tracing every writer of `shown` in `createProgramPanel` and every caller of `showProgram` | — | point 4; M1 |
| Manual: search of tracked files for the old wordings and for „kopi” in `src` | — | only the excepted „Kopie” and „Kopiuj”, and the agent-facing styleguide words the task keeps |

Not run: the full `npm test` (the handoff forbids it on this computer; the cycle's gate is CI on the
request), and so the Python invariant tests the author listed, which I did not repeat. No command
ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/run-screen.tsx:382-390` and `tests/view/run-screen.test.mjs:325-366, 750-781,
  960-981` — to see what state the panel of the screen receives and how the D-336 case sets up its
  saved program (M1).
- `src/browser/view/programs-entry.ts:108-111`, `run-entry.ts:230` — the callers of
  `showProgram` and `createProgramPanel`.
- `foundations/invariants.md` entries `copy-save`, `saved-program-edit` and the glossary entry
  `copy` — the invariant and the term the changed decisions name.
- `the author's global rules for writing scripts, outside the repository` — before writing the probe.

## Working copies

- `.runs/review-whole/head` (worktree of `78f2e831`, `node_modules` and `.the-way` as junctions to
  the reviewed worktree's) and `.runs/review-whole/base` (worktree of `f50dd9e3`, the same
  junctions): the junctions removed first with `rmdir` (the reviewed worktree's `node_modules` and
  `.the-way` checked intact after), then both worktrees removed with `git worktree remove --force`
  and `git worktree prune`; `git worktree list` no longer shows them.
- `.runs/review-whole/pp.diff`, `other-tests.diff`, `sections.md`, `index.md`, `probe.mjs`,
  `probe-result.txt`: removed with the directory `.runs/review-whole`, which no longer exists. The
  reviewed worktree's `git status --short` is empty.
- Kept in `reports/`: `review-whole-probe.mjs` (the probe; run from the head worktree as
  `node ../probe.mjs`, it writes `../probe-result.txt`) and `review-whole-probe-result.txt`.

## Unread material

Decisions of the index read whole: 12 of 57 listed in full — D-164, D-165, D-166, D-167, D-168,
D-169, D-170, D-171, D-172, D-173, D-174 and D-384, each from its heading to the next heading.
Decisions the change touches and that stayed read in part: D-342 (sentence and the start of its
*Verification*; the rest of the entry unread), D-212 (sentence and the start of its
*Verification*), D-96 (the lines of the diff alone; the change only replaces a quote in its
*Rejected*), D-482 (its four binding paragraphs; *Verification* and rationale unread); D-440 in its
binding sentences after the run through headings. The
other decisions of the index were read in their binding sentences in the index; none of them bears
on the change beyond what is said above.

Guideline files not read whole: `guidelines/styleguide-browser-view.md` (2447 lines). Read of it:
the header, *Roles*, „Each role in its meaning”, „Every background with its text”, lines 850–997
(„A line at a text takes the colour of that text” to the list of programs, including „A name typed
by the player breaks in its row” and „Focus does not fall to the page”), „Hints of the tutorial”
whole, and a search for „select”, „lista wyboru” and „kopi” across the file. Read whole:
`guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`,
`guidelines/testing.md`, `src/browser/AGENTS.md`.

## Searches not found or unclear

- Stryker made no mutant of `src/browser/sim/data/hints.ts` lines 85–87, with a single line or a
  range after the colon („All files n/a”). Unclear whether the configuration leaves data files or
  string literals out; not pursued, since an exact-text test holds the sentence.
