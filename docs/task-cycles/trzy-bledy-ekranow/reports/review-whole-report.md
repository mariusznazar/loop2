FAIL 93310ec241a7e67643f827c64819254fa07fedf7

# Review of the whole change — task trzy-bledy-ekranow

Range `37f98ad44768d506e23858f84045321c228575a8..93310ec241a7e67643f827c64819254fa07fedf7`, five commits
(`a6f3e2d3`, `307966d2`, `a6b8776a`, `c9753915`, `93310ec2`); `git rev-parse HEAD` is the head given.
No spec and no plan: the change has no slices, so no blocking finding names a slice.

Counts: blocking 1, Minor 7 (all within the task), out of scope 0.

This report was completed after the coordinator's request to finish the reading the first version left
unread: the rest of `guidelines/styleguide-browser-view.md` and D-327, D-169, D-442, D-363, D-311, D-368,
D-369 and D-325 whole, at the same head. That reading added Important finding 1 and Minor findings 6
and 7. It overturned none of Minor findings 1–5, and the first line changed from `PASS` to `FAIL`.

## Findings

### Critical

none

### Important

1. **D-416 still gives the old-game-minimum principle as a reason** — `foundations/decisions.md:4931`, D-416
   (*What does the screen Wiedza show?*), *Rejected*: „one list of names with no groups, counters and icons — less
   than loop, whose screens are the minimum this game takes, and a list with no groups reads worse at a dozen
   things”. Within the task. Slice: none (no plan); it comes from a gap in the search for the principle — the
   task's own search (*Context*, „w git grep … cztery decyzje”) and the author's patterns (author's report,
   „Other places that state what changed”) both missed this wording.
   What is wrong: row 4 of *Settlements to record* reads „Zasada „ekrany i rozwiązania starej gry są minimum, od
   którego odchodzi się tylko na lepsze” nie obowiązuje; żadna decyzja nie podaje jej jako powodu”, and the
   human's words in the first question's *Source* asked for every place of the foundation where it stands as
   binding. „whose screens are the minimum this game takes” is that principle, stated as a rule and used as a
   reason; the sentence was at the base too (`git show 37f98ad4:foundations/decisions.md` holds it once), and the
   change leaves it. The author already widened the change to D-325 on the same row; D-416 is the one decision the
   row still reaches.
   Why it matters: after the merge, the foundation holds the principle in D-416 while D-327, D-363, D-311, D-368,
   D-369 and D-325 no longer do, and the next agent that designs a screen and reads D-416 learns a rule the human
   withdrew — the harm row 4 exists to stop, and no review would show it, since nothing says the rule is gone.
   Evidence: `git grep -n -i -E "the minimum this game takes" -- foundations guidelines AGENTS.md .claude` finds
   only `foundations/decisions.md:4931`. Fix: drop „, whose screens are the minimum this game takes”, keeping
   „less than loop” and the reason that follows, which compare and do not rule.
   Contradiction: no

### Minor

1. **„Kopiuj” is missing from the table of D-207's acts** — `tests/view/account-screen.test.mjs:2431` (`ACTS`),
   used by the test at `tests/view/account-screen.test.mjs:2721` („each act of the player that changes the game
   state is saved at once…”). Within the task.
   What is wrong: the table names „Nowy program”, „Zmień nazwę” and „Usuń” among the acts of the list of programs
   and proves each is saved at once; the change adds a fourth act of that list and gives it no row. D-207's
   *Verification* promises „the game state saved at once after each act of the player that changes it — … the acts
   of the list of programs”.
   Why it matters: today „Kopiuj” goes through `addAndOpen` (`src/browser/view/programs-entry.ts:96`), the same
   `store.act` path as „Nowy program”, so it is saved; but a later change of `onCopy` that leaves that path would not
   be caught, while every other act of the list would. Evidence: the twenty names of the table read by
   `grep -n "name:"` over lines 2500–2720 hold no „Kopiuj”. Fix: one row, `start: twoPrograms`, `hash: "#/programy/2"`,
   `act` pressing „Kopiuj”, `expected: (start) => copyProgram(start, 2).state`.

2. **The test of the two programs apart cannot see a shared record** — `tests/sim/program-list.test.mjs:618`
   („a copy and the program copied are apart…”). Within the task (acceptance criterion „Program powstały przez
   „Kopiuj” jest od oryginału niezależny”).
   What is wrong: the test compares the program found after an act with `original` and `copy`, which are the very
   objects of the state before the act. If an act changed a shared content object in place, `original` would change
   with it and `assert.deepEqual` would still pass, so the comment's claim „Catches a copy that shares its record with
   the program copied” does not hold for this test alone. The copy does share `program` with the original
   (`src/browser/sim/programs.ts:588`, author's choice 9), which is safe only because no operation mutates its input.
   Why it matters little: that guard exists elsewhere — „the operations change nothing passed to them”
   (`tests/sim/program-list.test.mjs:359`, frozen inputs for `editProgram`, `renameProgram`, `deleteProgram`) and the
   invariant `simulation-inputs` (run below, OK) — so the criterion is protected, by those and not by this test.
   Fix: compare with values written out (`{ id: 3, name: "Las", program: WANDERING, contentRevision: … }`) or with a
   `structuredClone` taken before the act, or correct the comment.

3. **„copy” used for the program „Kopiuj” makes, where the glossary gives the word another meaning** —
   `foundations/decisions.md:9136` (D-169 *Verification*: „a copy made by „Kopiuj” taking the name it copies …, so a
   copy of „Las (2)” reads „Las (2) (2)””), `foundations/decisions.md:9141` (D-169 *Rationale*: „Accepted with it: …
   a copy of a copy reads „Las (2) (2)””), and the docstring at `src/browser/sim/programs.ts:568-570` („so a copy of
   „Las” is „Las (2)”…”, „the copy's number”). Within the task.
   What is wrong: `foundations/glossary.md:180` defines *copy* as the program a map run carries out. D-169 is the
   decision on names, where „Zapisz jako nowy program” (the map run's copy) also names programs, so „a copy of a copy
   reads „Las (2) (2)”” can be read as a copy of a map run saved twice, which takes the first free „Program n” and
   never „(2) (2)”. The binding sentences avoid the word (they say „a program „Kopiuj” appends”); these three places
   do not, and the task asks that „kopia” not enter the game as a concept beside the button. Graded Minor by the rule
   on glossary words (the sentence quoted is one a reader may misread, but it stands in a *Verification* and a
   *Rationale*, not a binding sentence). Fix: „a program „Kopiuj” makes from „Las (2)” reads „Las (2) (2)””.

4. **The bar can take the keyboard focus away with it** — `src/browser/view/maps-choose-bar.tsx:67-77`. Within the
   task.
   What is wrong: the bar is unmounted the moment the window's watch reports a part of „Kto idzie” in sight. If the
   focus stands on the bar's button (the player tabbed to it) and the player then scrolls the section into sight by
   the wheel or a touch instead of pressing the button, the focused button is removed and the focus falls to the page,
   which the styleguide rule „Focus does not fall to the page” (`guidelines/styleguide-browser-view.md:894`) forbids:
   „ekran oddaje fokus elementowi, który stoi w jego miejscu albo najbliżej niego, nigdy stronie”.
   Why Minor: the path needs keyboard focus on the button and a scroll by another device; the button's own click
   moves the focus to the heading first (`takeTo`), and a keyboard user who tabs forward reaches the section's
   controls, which bring it into sight, before the dock. Evidence: code reading; no probe run. Fix: when the bar
   leaves while its button holds the focus, give the focus to the heading of „Kto idzie” (`preventScroll`).

5. **A layout rule left for a button that is gone** — `src/browser/maps-screen.css:234-240`, `.maps-card-top`
   (`justify-content: space-between` and the column gap `var(--space-l)`). Within the task; structure, below every
   threshold of D-425, so Minor by WAY-363.
   What is wrong: the rule spread the heading and „Wejdź — wybierz postać” to the two ends of one row; the row now
   holds the heading alone (`src/browser/view/map-card.tsx:130-158`), so both values serve nothing and the comment
   above the rule no longer explains them. No user-visible effect. Fix: drop the two values, or the wrapper.

6. **D-327's *Rejected* still counts „no button at the top” against a rejected card** —
   `foundations/decisions.md:11185`: „a card of one column, the name with „rozwiązana” alone, „Żąda” as the
   sentence of the condition …, and „Teren” as lines of a label and a value run together, with no button at the
   top — on the side-by-side of the two screens the predecessor's card read clearer”. Within the task.
   What is wrong: the change removed from the *Rationale* the sentence that gave the button at the top its value
   („its button at the top says at once where the way into the map is”), and the new binding sentence says „The
   heading holds no button.” The rejected variant still lists „with no button at the top” among its features, so
   the entry now reads as if a card without a button at its top had been weighed and refused, while the card it
   binds has none there. Why Minor: the rejection is of a bundle and its stated reason is the layout's
   legibility, not the button, so the binding sentence stands unambiguous; but the clause is stale and a reader
   comparing the two may take the rejection for a reason against the change. Fix: drop „, with no button at the
   top”.

7. **Rejections that give a departure from loop as their only reason** — `foundations/decisions.md:11681`
   (D-311 *Rejected*: „only the header's buttons, and the end offering only the way to the opened map — „Otwarte:
   …” stands apart from „Restart” and „Zakończ”, a departure from loop”) and `foundations/decisions.md:12159`
   (D-368 *Rejected*, the same option: „… a departure from the old Loop”). Within the task (row 4 of
   *Settlements to record*).
   What is wrong: both entries are among those row 4 sends the change to, and in both this option is rejected by
   its departure from the old game alone, with no consequence for the player named. That is the withdrawn
   principle in a weaker form — a departure counted as a cost in itself — and it is the one reason left once the
   floor is gone. The same words stand beside other reasons in D-416 („the heading „Poznane” in place of
   „Zrozumienie” — a departure from loop, which writes „Zrozumienie”, and if the tutorial names the record
   „Zrozumienie”, the player learns one thing under two names”, `foundations/decisions.md:4931`) and D-337
   (`foundations/decisions.md:12002`), where the second reason carries the rejection.
   Why Minor: the words state no rule of a minimum, the task's list of sentences to remove did not name them, and
   „worse than loop” comparisons were judged acceptable (judgments below); whether „a departure from loop” may
   still count as a reason is a reading of row 4 the human may want to make. Fix, if taken: name what the
   departure costs the player (for D-311 and D-368: „Otwarte: …” stands apart from the other two ways on, so the
   player looks for it in a second place), or drop the clause.

## Judgments the handoff asked for, with no finding

- **When the bar stands (item 1 of *To do*, row 1 of *Settlements to record*, the answer of the first question, and
  the author's choice 1).** The author watches the whole section „Kto idzie”, not its heading. Item 1 and the answer
  both give only-if conditions („tylko wtedy, gdy nagłówek … jest w całości poza…”, „Gdy nagłówek widać, choćby
  częściowo, przycisku nie ma”), and the answer adds „gdy listę widać, przycisku nie ma”. A section wholly out of the
  window implies its heading out, so the bar never stands where item 1 forbids it; a heading below the window implies
  the whole section below it, so the two readings differ only with the heading above the window and characters in
  sight, where the answer — the source item 1 was written from — says no button. D-327's new binding sentence
  („only while no part of the section „Kto idzie” lies in the window”) states that reading and its *Rationale* gives
  the reason. I judge it a faithful reading of the settlement, not a departure; no finding, contradiction none.
- **The 401 at the opening (item 5).** D-109 (`foundations/decisions.md:2814`) requires `GET /api/account` without a
  valid session to answer JSON 401, and the testing guidelines' boundary table (`guidelines/testing.md:209`) holds
  it; Chromium writes every 4xx of a fetch into the console, which no code of the page can suppress. Removing that
  line means changing D-109 on a trust boundary, which the task does not authorize. The author's route — describe it
  in the request — is the right one, and it should stand there as a question for the human under „For you to decide”
  (keep the line, or a task that changes D-109's answer), not as a note.
- **The principle in D-334 and D-344.** Their *Rationale* compares with loop („worse than loop gave”, „worse than
  loop's, which had one”) but states no rule that the old game is a floor; the task's own search (Context, line 71)
  did not count them. Left as they are, as the author did; D-327's *Rejected* still says twice „the card would come
  out worse than the card of the predecessor game”, a comparison, not the principle, and the task's list of sentences
  to remove does not hold it. D-325, which the author changed beyond the task's list, did give the principle
  („at least as legible”) and falls under row 4 („żadna decyzja nie podaje jej jako powodu”): within the task.
  The same row reaches D-416, which states the principle outright and which the change left (Important
  finding 1); the rejections by „a departure from loop” are Minor finding 7.
- **The eight decisions read whole in the second reading.** D-169, D-442, D-363, D-369 and D-325 say what the
  code does and what the task settles, with nothing stale left; D-311's and D-368's only remainder is finding 7;
  D-327's binding paragraphs, *Verification* with its pair of examples, *Rationale* and *Rejected* agree with the
  code and the tests, except the clause of finding 6. The departures sentence of D-327 („five things only in both
  layouts”) still counts five in both layouts and one in the phone layout after the change, the bar among the five.
- **The styleguide read whole.** The new point on the bar (`guidelines/styleguide-browser-view.md:1136-1152`) and
  the card's point agree with the code; the bar meets „Every background with its text” (`panel` with `text`) and
  „No value in place of a design token” (`z-index: 1` and `max-width: 1344px` are no value D-43 counts); the rule
  „Focus does not fall to the page” is the ground of Minor finding 4; no rule of the styleguide states the
  old-game-minimum principle (its *Mockups* example calls loop's screenshot a pattern to compare with, „wzorcem …
  nie jego specyfikacją”). No other rule the change reaches is broken.
- **Item 2, the drop line.** The cause the author confirmed (the line with `pointer-events: none` handing the still
  pointer's next event to the group) and the fix (the line takes `dragover` and `drop` and keeps its landing,
  `src/browser/view/rule-drag.ts:228-241`) agree with my reading: a line inserted before row k at a pointer in the
  upper half of row k leaves the pointer either over the line (landing kept) or in the upper half of the shifted
  row k (same landing), and symmetrically for the lower half, so no landing alternates with the pointer still; the
  landing moves only at another half or row, and D-295's landings at a header, an empty rest of a group and a folded
  group go through the unchanged `landingAt`. No line ever shows over the dragged item's own place, since a landing is
  set only where `droppedProgram` changes the program.
- **Trust boundary.** No file of a boundary in `foundations/part_map.md` changed (none under `src/server/**`, nor
  `screen-address.ts`, `email-confirmation.ts`, `password-reset.ts`, `judging-cache.ts`, `saved-game.ts`,
  `previous-programs.ts`), from `git diff --stat` of the range. The one new input that reaches a boundary is the game
  state „Kopiuj” makes, which the save's load (`saved-game.ts`) reads back: the test „the game state after „Kopiuj” is
  saved and loaded again whole” (`tests/sim/program-list.test.mjs`, D-386) covers a copy and a copy of a copy; the
  name rule has no length limit (D-169), so „(n)” appended cannot make a name the load refuses. `index.html` gains
  `<link rel="icon" href="data:," />`; no header of the server or of `deploy/` sets a Content-Security-Policy that
  would refuse a `data:` icon (searched, none found).
- **Reserved choices.** None taken: `IntersectionObserver` is a browser API, no library or store is added.
- **Screenshots.** No image file among the commits of the range; the author's two screenshots stand in the
  screenshots repository, outside the product.

## Declined to judge

- The saved game growing faster with „Kopiuj” toward the 64 KiB limit of D-207/D-208 — the limit and its refusal are
  unchanged and reached the same way by „Nowy program”; outside the task.
- Words „kopia” on the screen of a map run („Kopia w przejściu”, „Niezapisane zmiany w kopii.”, the chronicle's
  „Zapisano kopię…”) — the task's *Out of scope* gives them to the task „program w przejściu bez słowa „kopia””.

## Checks run

| Command or method | Exit / result |
|---|---|
| `git rev-parse HEAD` | `93310ec2…`, the head given |
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `1c4e3df4…` |
| `python -B .the-way/task-cycle/change_file_sizes.py 37f98ad4… 93310ec2…` | 0; 23 files, +612 lines; largest growth `tests/view/maps-screen.test.mjs` +106, `tests/sim/program-list.test.mjs` +104, new `src/browser/view/maps-choose-bar.tsx` 79 |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | 0; 0 error, 0 warn, 120 info |
| `python -B .the-way/elements/common/foundation_check.py` (head) | 0; 0 errors |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` in a worktree of the base | 0; 2 tests OK |
| the same in a worktree of the head | 0; 2 tests OK — nothing over a threshold of D-425 before or after (the invariant is not marked violated, so no mark to take off) |
| `npm run build`, then `node --test` on `tests/view/rule-editor`, `maps-screen`, `hints-maps-screen`, `program-list` (view), `tests/sim/program-list`, `tests/view/account-screen`, `previous-save`, `tests/sim/content-revision`, `judging-record`, `tests/view/program-panel`, `hints-program-panel`, `map-catalog` (`.test.mjs`) | build 0; tests 0, 556 pass, 0 fail |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0; OK 4 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0; OK 3 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0; OK 5 |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0; OK 2 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0; OK 5 |
| `npx eslint` on the 18 changed `.ts`/`.tsx`/`.mjs` files | 0 |
| `npx prettier --check` on the changed `.ts`/`.tsx`/`.mjs`/`.css`/`.html` files | 0 |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/programs.ts:572-596"` (`copyProgram`, as `guidelines/testing.md` "Mutation testing" asks of a changed simulation file) | 0; 9 killed, 1 survived: the place name `"copyProgram"` passed to `requireProgram` replaced by `""` — behaviour not worth pinning (the text of an internal error's place) |
| Manual: reading of the diff, its callers (`programs-entry.ts`, `program-list.tsx`, `rule-list.tsx`, `maps-screen.tsx`), the stacking of the bar (`.screen` has `isolation: isolate`, `src/browser/styles.css:245`, so the menu „Konto” at `z-index: 1` in the root context stays over the bar, and the bar lies over the hint frames inside the screen, as the styleguide says) and the hiding of a screen (`screen-registry.ts:262` sets `hidden` on the screen element, so a bar of a hidden Mapy is never drawn) | as the findings and judgments above |
| Manual: the author's probes `reports/author-probe-drop-line.js`, `author-probe-drop-line-sweep.js`, `author-probe-bar.js` read | they dispatch the browser's `DragEvent` at `document.elementFromPoint` with the real layout; sound for the claim they support |
| `git grep -n -i -o -E ".{60}(the minimum\|is the minimum\|are the minimum\|the floor\|never worse\|at least as (legible\|good\|clear)\|no worse than\|not worse than\|less than loop\|worse than loop\|poorer than\|better, never).{60}" -- foundations guidelines AGENTS.md .claude src/browser/AGENTS.md`, and the Polish `minimum(,\| od\| gry\| ekran)\|nie gorz\|tylko na lepsze\|punkt wyj` (second reading) | the principle stated as a rule only at `foundations/decisions.md:4931` (D-416); the other hits are floors of numbers (D-42's 2:1, the minute of D-374) or the touch-target minimum |
| `git show 37f98ad4:foundations/decisions.md \| grep -c "whose screens are the minimum this game takes"` | 1 — the D-416 sentence was at the base and the change left it |
| `git grep -n "a departure from loop\|a departure from the old Loop" -- foundations` | D-416 (4931), D-311 (11681), D-337 (12002), D-368 (12159) — Minor finding 7 |

Not run:

- The full gate `npm test` with no argument — the handoff forbids a full run on this computer; CI on the request is
  the final gate.
- A walk in a real browser of my own (the bar in the five windows, the drop line under a still pointer, „Kopiuj” on a
  phone): not repeated, for its cost; the author's walk and probes stand for it, and the jsdom tests prove only the
  logic (D-88). Firefox, Edge and a real phone stay unchecked, as the author says.

No check ran longer than 15 minutes (the longest, StrykerJS, 1 min 39 s).

## Reaches beyond the dispatch

- `foundations/glossary.md`, entries *copy* and *program* — to judge the word „copy” in D-169 (finding 3).
- `foundations/decisions.md` D-109 binding and *Verification* (lines 2812–2836) — for item 5's 401.
- `tests/view/account-screen.test.mjs:2425-2720` — the table of D-207's acts (finding 1).
- `src/browser/styles.css` lines 60–253 and 1055–1085 — stacking of the menu „Konto”, `.screen`, `.app-main` and the
  hint frame, for the bar's `z-index: 1` and `max-width: 1344px`.
- `src/browser/view/screen-registry.ts:262`, `src/browser/view/page-places.ts:263` — how a screen is hidden.
- `deploy/`, `compose.yaml`, `Dockerfile`, `src/server/` searched for a Content-Security-Policy — for the `data:` icon.
- `.runs/task-cycles/trzy-bledy-ekranow/reports/author-probe-drop-line.js` — named by the author's report.
- `foundations/decisions.md` D-416 whole (lines 4887–4931) and the *Rejected* of D-337 at line 12002 — found by
  the search for the principle (Important finding 1, Minor finding 7).

## Working copies

- `.runs/worktrees/trzy-bledy-ekranow\.runs\review-whole\base` (worktree of the base) and
  `…\.runs\review-whole\head` (worktree of the head), for the size test: removed with `git worktree remove --force`,
  then `git worktree prune`.
- `.runs/worktrees/trzy-bledy-ekranow\.runs\review-whole\` (the decision index, a helper
  script that printed decision entries, the outputs of the checks): removed whole. Nothing of it is needed as
  evidence: every finding rests on lines of the reviewed files named above.
- Second reading: `.runs/worktrees/trzy-bledy-ekranow\.runs\review-whole\` made again,
  empty (the decisions were located with `grep` and `awk` and read in place), and removed. No worktree made.
- Left as the product's own tools made them: `dist/` (the build), `.runs/stryker/` (StrykerJS's report). The
  reviewed worktree's `git status` is clean.

## Unread material

Decisions read whole of the index of my selection (58 listed in full, 337 by heading): 17 — D-84, D-88, D-207,
D-334, D-344, D-42, D-47, D-482, D-167, and in the second reading D-327, D-169, D-442, D-363, D-311, D-368, D-369
and D-325. Beyond the index, D-416 read whole (a reach, above).

Decisions that bear on the change and were not read whole:

- D-109 — binding and *Verification* read, *Rationale* and *Rejected* not; it bears only on the 401, judged above.
- D-288, D-295, D-165, D-401, D-386, D-280, D-281 — binding sentences from the index alone; the change leaves them
  unchanged and the review judged it against those sentences.

Guideline files not read whole: none. `guidelines/styleguide-browser-view.md` (2447 lines) was read whole across
the two readings. Also read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`,
`guidelines/coding-simulation-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`; part-map entries
`browser-view` and `simulation`; invariants `simulation-isolation`, `simulation-inputs`, `saved-program-edit`,
`copy-save`.

## Searches not found or unclear

- A Content-Security-Policy anywhere in the repository (`src/server/`, `deploy/`, `compose.yaml`, `Dockerfile`):
  not found, positive control `Cache-Control` found in `src/server/app.ts:57`; so the `data:` icon meets no policy in
  the repository — whether the tunnel in front of the server adds one is outside the repository and unchecked.
- `copyProgram` in `tests/invariants/test_simulation_inputs.py`: not named there; unclear whether that invariant test
  reaches every exported function by itself or a list — the explicit frozen-input case in
  `tests/sim/program-list.test.mjs` („„Kopiuj” of a program not on the list throws, and the act changes nothing
  passed to it”) covers `copyProgram` either way.
- Item 1 and the answer of the first question: whether „the bar stands whenever the heading is out of the window”
  was meant (it is not written; both texts give only-if conditions) — judged above as not meant.
- The search for the old-game-minimum principle: the task's grep (*Context*: four decisions besides D-327) and the
  author's patterns did not find D-416's „whose screens are the minimum this game takes”; my first reading relied
  on the author's search and missed it too. A search by the words „minimum” and „floor” in their English forms finds
  it.
- Whether „a departure from loop” given as the only reason of a rejection falls under row 4's withdrawn principle:
  unclear from the task, which names neither the phrase nor D-311's and D-368's clauses (Minor finding 7).
