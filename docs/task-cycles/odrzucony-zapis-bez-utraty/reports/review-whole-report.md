FAIL 77afec050aeb70e213cd9bad13727aa8b688e637

# Review of the whole change — odrzucony-zapis-bez-utraty

- Range: `04a71844881938e9d3d9ec9225d0668b1b4f8c17..77afec050aeb70e213cd9bad13727aa8b688e637`
  (27 commits, 68 files); `git rev-parse HEAD` in the reviewed worktree is the head given.
- `.the-way` at the pinned commit `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f` (gitlink equal).
- Method: `.the-way/task-cycle/review/SKILL.md` and `whole_change.md`, read whole.
- Counts: blocking 3 (Important 3, Critical 0), Minor within the task 17, out of scope 1.

## Blocking findings

### I-1 (Important) — the screen Postać throws on a rank above the number of prices of its branch

- Place: `src/browser/view/character-skills.ts:124`
  (`dots: "●".repeat(rank) + "○".repeat(maxRank - rank)`), called by `branchTiers`
  (`character-skills.ts:147-160`) from `src/browser/view/character-trees.tsx:142`, which draws every
  branch of an open tree on the screen Postać.
- What is wrong: since Slice 5 the load admits a rank above the number of prices of its branch
  ("ranks the rules of buying would not give load as they stand",
  `tests/sim/saved-game-admitted.test.mjs:209`; the over-limit test loads `counter: 3` with two
  prices, `tests/sim/over-limit.test.mjs:465-470`). For such a character `maxRank - rank` is negative
  and `String.prototype.repeat` throws `RangeError`. A very large rank (any safe integer from 1 is
  admitted) throws for the first `repeat` as well (invalid string length).
- Why it matters: task *To do* 3 requires that "Miejsca symulacji i widoku, które liczą na stanie
  w limicie, przestają dawać liczbę ujemną, wartość spoza typu albo wyjątek", and D-386 as the
  foundation step wrote it says "a game state above such a limit reads as full or exhausted". The
  thrown error is an error no code handles (D-323): the game state stops changing until a reload and
  "Coś w grze się zepsuło — odśwież stronę." stands; after the reload the same save loads and the
  next visit of Postać breaks the game again. The realistic way in is the very one the task makes
  safe: a balance change that removes a price from a branch leaves every player who bought its last
  rank with a rank above the prices; before this change such a save was refused (with the new copy
  in the previous save it would now at least be kept), after it the game loads and then breaks.
  The over-limit test covers the simulation only, and `tests/view/over-limit-lines.test.mjs` covers
  the chest, the gear, the end-of-run window and the body row, not the branch tiles.
- Evidence: a probe on the head build (in `.runs/review-whole/`, removed): a document the game wrote
  for Ala in a game that knows everything, with `skills.dodging = { practice: 65, ranks: { counter: 3
  } }`, then `branchCard(loaded.state.team.characters[0], "counter")`. Output:
  `prices of counter: 2` / `load ok: true` / `branchCard threw: RangeError Invalid count value: -1`.
  Slice 11's report (`reports/executor-11-report.md:17`) searched `usesLeft` and `points` in
  `src/browser` and concluded "views (character-skills.ts, account-rules.ts etc.) only read the
  now-clamped values"; the rank itself is read unclamped here.
- Fix direction: clamp the filled dots to `maxRank` (a rank at or above the prices reads as all
  bought, `price: null` already follows) and add the case to `tests/view/over-limit-lines.test.mjs`,
  seen failing first.
- Slice: none alone — a gap of the plan, whose Slices 12 and 13 list the view places to harden and
  leave out the branch tiles, while the task's *Context* names "ceny gałęzi (`skills.ts:322`,
  `costs[rank]`)" and "punkty do wydania na rangi"; Slice 11 (5a8f68aa) searched the views and missed it.
- Contradiction: yes — D-386 (Foundation entries row 2, Settlements to record row 2: "a game state
  above such a limit reads as full or exhausted").

### I-2 (Important) — the check of the instruction files warns on the new rule of `guidelines/coding.md`

- Place: `guidelines/coding.md:341` ("wywołującego: `saved-game.ts` odmawia, `previous-programs.ts`
  pomija pozycję.").
- What is wrong: `python -B .the-way/instruction-files/check_instructions.py`, run from the root of the
  reviewed worktree at the head, exit 0, reports
  `WARN  dead-path guidelines/coding.md:341 \`saved-game.ts\` does not exist` and
  `WARN  dead-path guidelines/coding.md:341 \`previous-programs.ts\` does not exist`
  (`0 error, 2 warn, 136 info`). The two names stand in backticks without their directory.
- Why it matters: `whole_change.md` makes any warning of that run a finding of this review,
  Important and within the task's scope, since the product keeps the check at no warning; the one
  command does not fail on a warning, so nothing else stops it.
- Fix direction: write `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts`
  (and see M-5 for the same sentence).
- Slice: Slice 2 (776c0599, the rule written; aaa847dd kept it).
- Contradiction: no.

### I-3 (Important) — D-206's new paragraph keeps every refused saved game state as the previous save, broader than the server does

- Place: `foundations/decisions.md`, D-206, third paragraph: "The server keeps as the previous save
  (D-399) also the saved game state that the load refused, whatever the reason of the refusal, a
  saved game state loaded after a conflict (D-209) included."
- What is wrong: for a refusal as another version where the stored saved game state is of a *higher*
  version than the tab's (a tab open across a deployment that raised the version, or one that loads
  the server's newer save after a conflict), the first save of the new game is refused as outdated
  (D-210, `src/server/database.ts:807-808`), so nothing moves and the refused saved game state stays
  the current one, not the previous save. D-399 states the move with its qualification ("An accepted
  save marked as the first after a refused load moves …"); D-206 restates it without "accepted",
  more broadly than the code.
- Why it matters: WAY-263 grades a foundation entry the change writes that restates the behaviour
  more broadly or without a qualification as Important. A later author reading D-206 alone would
  expect the previous slot to hold a save refused as a newer version and could write a test or a
  feature on it. Nothing is lost in that case (the save stays current), so the fix is one clause.
- Fix direction: qualify, e.g. "… whatever the reason of the refusal, once the server accepts the
  first save after it (D-399, D-210) …", in the return step through `the-way-record-decision`.
- Slice: none — the plan's *Foundation entries* row 7, written in the foundation step (872fcaaf).
- Contradiction: yes — D-399 and D-210 (the move only at an accepted save; a save of a lower version
  than the stored one refused).

## Minor findings within the task

- **M-1** `tests/sim/over-limit.test.mjs:465-486` — the test of `over-limit-game-state` raises the
  chest, the backpacks, the team's uses, ranks, a stick's blows, nature energy of the map runs and a
  timed Otulina, but no Otulina in blows (`lasting`, "Druga skóra"), no number of a combat result
  (its nature energy and backpack, which the load also stopped bounding) and no uses in the settlement
  of a death. The invariant says "every counter and every number that the balance data bound"; the
  settlement is held on the view side by `tests/view/over-limit-lines.test.mjs`. Broader coverage,
  so Minor (handoff point (c) and Plan Slice 10's list "nature energy above its cap (map run and
  result of a fight)").
- **M-2** `tests/sim/team.test.mjs:767-800` (and `:914-935`) — the case "a count lowered from 3 to 1 …
  loads a game with two uses spent" quotes D-386 "… leave none to spend and make no refusal of the
  load …" but asserts only `ok: true`, not the zero uses left (handoff point (c)). The team's part is
  held by `tests/sim/over-limit.test.mjs:505-512`; either assert `resurrectionAt(...).usesLeft === 0`
  here or cut the quote to what the case holds.
- **M-3** `foundations/decisions.md:2750` (D-104 *Verification*) — "a save body with a field missing,
  added, naming an account or of another type … refused" now meets one admitted added field,
  `afterRefusedLoad` (D-204). "a foreign field added" would remove the doubt (Slice 15 review Minor 2;
  handoff point (g)). For the return step.
- **M-4** `foundations/decisions.md`, D-376 third paragraph and D-459's added sentence, with
  `src/browser/sim/program-check.ts:166-200` (`heldConditions`, `editorReading`) — the human's
  decision "1a" reads "warunek, którego edycja nie ruszyła"; the code and the entries the orchestrator
  wrote (3c1e57ef) take a number or a place as "left as it was" wherever the program before the edit
  holds the same kind and value, in any rule. The entries say what the code does, so no WAY-263
  finding; the wording is broader than the human's, reachable only by a direct call (the number field
  of the rule panel takes the range), and admits no value the state does not already hold (review of
  Slice 5 fix3, M-1; handoff points (f) and (h)). A match by rule and path would close it; otherwise
  name the breadth to the human at the request.
- **M-5** `guidelines/coding.md:335-344` — the rule written for Settlements row 6 lists the callers'
  answers as "`saved-game.ts` odmawia, `previous-programs.ts` pomija pozycję" and leaves out
  `account-api.ts`, which Choice 4 names ("`account-api.ts` answers `null`") and which uses the shared
  functions since Slice 16; "dokument spoza programu" with its list between dashes reads as examples
  or as the whole list (Slice 2 review M2), and "ma tylko w części" is unexplained (Slice 2 fix
  review M1). Fix with I-2.
- **M-6** `guidelines/coding-simulation-module.md:15-50` — the file table of the kind lists
  `src/browser/sim/program-check.ts` (Slice 5a) but not `src/browser/sim/document-checks.ts`, a module
  of `src/browser/sim/` that is neither content data nor the saved-game file. Missing metadata of the
  kind (`product-guidelines/reading.md`). (`knowledge-seen.ts` was already missing at the base.)
- **M-7** `foundations/part_map.md:65-67` — `src/browser/sim/program-check.ts` holds
  `checkStoredProgram`, which only the load of the saved game calls, and the check the reader of a
  previous save uses, yet is not named a trust boundary of the part `simulation`, while
  `document-checks.ts` is for the same reason (review of Slice 5 fix3, M-2). No regression
  (`programs.ts` was not named either); naming it through `the-way-update-part-map` would put its
  next change under a boundary's review.
- **M-8** `tests/account-storage.test.mjs:1537-1549`, `:1568`, `:1590`, `:1683` — Slice 14 review
  Minors 1-3 stand: no case sends `afterRefusedLoad: false` over a stored save of the same version at
  the database (the route now always passes a boolean, so the mutation `!== undefined` is caught only
  by the HTTP case); no row for a non-boolean mark in the table of unusable fields; the titles
  "… a first or same-version save moves nothing" / "a save of the same version moves nothing" should
  say "unmarked", and `:1683`'s title names a step that is a first save after a reset.
- **M-9** `src/server/account-routes.ts:187-189` — "The body holds exactly `version`, `basedOn` and
  `game` … and may hold `afterRefusedLoad`" reads as a contradiction (Slice 15 review Minor 1).
- **M-10** `tests/account-api.test.mjs:1053-1058` — the half of the case name about an own `__proto__`
  names a property the client already had; `src/browser/account-api.ts:234-242` (`refusal`) has no
  case of an inherited `code` (Slice 16 review Minors 1-2). Polish and coverage.
- **M-11** `tests/view/game-saver.test.mjs:706, 732, 757, 773, 794` — the D-206 `decision:` lines quote
  the whole sentence through "the server knows that save by its mark …", which the saver cannot break
  (Slice 17 fix review n-1); cut after "… of a shape the game does not admit".
- **M-12** `tests/view/refused-load-mark.test.mjs:151` — the comment "The submission of a save, with
  the mark only where the case expects it." describes another thing than `marked`, which returns a
  boolean (Slice 19 review M-1).
- **M-13** `src/browser/view/app.ts:206` — "The first save after a refused load is marked (D-206), also
  one a kept state (D-211) carries." says what the line does, not why, against `### Comments` of
  `guidelines/coding.md` (Slice 19 review M-2).
- **M-14** `src/browser/sim/saved-game.ts:795-799` (`wrap`), `:995-999`
  (`combatResult`), `:918-924` (`characterAction`) — comments end in "is not compared (D-213)" with no
  reason beside the number, against "Numer decyzji stoi obok wyjaśnienia, nigdy zamiast niego" (Slice
  5 review M-1).
- **M-15** `tests/sim/saved-game-admitted.test.mjs:7-11` — the header copies values of the balance
  data ("the chest takes 60 pieces, … nature energy tops at 100, an Otulina lasts at most 130 minutes,
  … 3 uses"), which go stale at the first data change the task makes safe, and breaks its line
  mid-sentence ("The numbers" / "above the limits") (Slice 5 review M-2).
- **M-16** `guidelines/coding-saved-game.md:82-99` and `:151-170` — the rule restates D-213 nearly word
  for word and lists, check by check, what the load does not compare with the data, against
  `.the-way/product-guidelines/template.md` ("A rule lists no state and repeats no decision or value");
  a second copy drifts (Slice 5 review M-3). The task's *To do* 2 ("przestają wymieniać sprawdzenia
  stanu wobec danych") is met as to refusals; the list of what is not compared is the copy.
- **M-17** `tests/sim/saved-game.test.mjs:3136-3146`, `:3586-3596` and `:40-47` — *To do* 8: the 47
  pairs of a field and a kind of bad number in `CRAFTED` come from `BAD_NUMBER_FIELDS` ×
  `BAD_NUMBER_KINDS` (`:4474-4578`), but the pairs whose holder differs by kind (a trip count on a
  program and on the copy, a content revision on programs 0 and 1) stay written field by field, though
  `holderOf` per kind would take them (executor 4's report names them). And the comment over
  `withCatalogItems` speaks of "the counts of a backpack written out with the items of its version",
  a remnant of the chain of versions that *To do* 7 removed from the header.

## Out of scope

- **O-1** `src/browser/view/judging-cache.ts:136-141` (`hasOnlyFields`) and `balance/overlay.mjs:33`
  (`isPlainObject`) keep their own copies of a check of a document; whether the rule of M-5 reaches
  them depends on its wording. Moving them is beyond the task (Slice 2 review M2).

## Points the orchestrator carried, judged

- (a) Refill mark on a kick, a dodge and „Załóż” dropped (Slice 6): whether an action uses an item
  reads the data (`combatItem`), so it is no agreement of fields that reads no game data; dropping it
  follows D-213. The load still refuses a refill mark on an exchange with no action of the character
  and the broken mark on anything but a strike. Accepted.
- (b) Three chest cases removed (Slice 6): the kept check (counts against pieces) keeps its coverage —
  `tests/sim/saved-game-pieces.test.mjs:214` (`chestPieces.pop()`), the tables at `:150` and `:502`,
  and `tests/sim/saved-game.test.mjs:5514-5520`. Accepted.
- (c) „Zawierucha” lost-turn cases dropped (Slice 7): the lost turn reads the actions' data
  (`takesTurns`), so dropping follows D-213. The lowered-count test: M-2.
- (d) The broken weapon only on a strike kept (Slice 8): an agreement of two fields of one record that
  reads no game data (`saved-game.ts:918-940`); kept rightly.
- (e) Blows and nature energy already borne, and the headquarters showing an over-limit chest as it
  stands ("1065 / 60", `src/browser/view/headquarters.tsx:331`): a true count, no negative number or
  value out of type; `chestShare` stops at 1. Accepted. The branch tiles were missed: I-1.
- (f) `nature-energy-range` amended, D-369, D-376, D-459 changed beyond the plan's rows: the invariant
  had to follow D-386 (a loaded energy above the cap), and its new test
  `tests/sim/body.test.mjs:455-470` (its line `invariant:` at `:459`) ("nature energy above its cap of 100 is raised by no game minute",
  seen with `invariant: nature-energy-range`) holds the new half; the old case stays for the start
  within the cap. D-369's dropped clause (items out of order and above the backpack's height) is row 9
  of the plan by the search of row 1. D-376/D-459: M-4.
- (g) D-104 *Verification*: M-3.
- (h) The match by kind and value: M-4.
- Human decision (1), the row of `document-checks.ts` as boundary → invariant with no test name
  (`guidelines/testing.md:194`): as given; it fits *To do* 9.
- Human decision (2) "1a" and its record by the orchestrator in D-376 (third paragraph) and D-459
  (3c1e57ef, no review of its own): the entries agree with the code (`program-check.ts`,
  `game.ts:465-480` `setProgram` passing the program before the edit), keep "a number the player
  writes or changes meets the range and the step", add a test sentence to D-376's *Verification* that
  `tests/sim/saved-game-admitted.test.mjs:370-456` holds, and give D-459 a pair of examples for the
  stored place today's data cannot make. Only the breadth of "left as it was" remains: M-4.

## The task, item by item

- *To do* 1 — the mark and the move: met. Client sends `afterRefusedLoad: true` only when true
  (`account-api.ts:526-532`); the saver marks every request until `saved`, `marked()` survives a halt
  (`game-saver.ts:124-125, 175-179, 237`); the store's `keep()` carries it (`state-store.ts:234-238`);
  the page marks after any refusal, after a conflict and for a kept state (`app.ts:206-207, 290-306`);
  the route accepts three fields or four with a boolean (`account-routes.ts:188-218`); the database
  moves in the same transaction after the block, version and revision checks
  (`database.ts:794-818`). No new table. Covered by `tests/view/refused-load-mark.test.mjs`,
  `tests/view/game-saver.test.mjs`, `tests/http.test.mjs`, `tests/account-storage.test.mjs`.
- *To do* 2 — the load checks the build: met in the code (`saved-game.ts` diff; D-403 kept at
  `game()`); the saved-game guidelines say the same (M-16 on form).
- *To do* 3 — the simulation and the view bear an over-limit state: met in the simulation
  (`chestRoom`, `backpackRoom`, `resurrectionAt`, `skillProgress`; `wear.ts` and `body.ts` already
  bore it); not met in the view for the branch tiles (I-1).
- *To do* 4 — the test: `tests/sim/over-limit.test.mjs` (`invariant: over-limit-game-state`), passes;
  gaps M-1.
- *To do* 5 — one set of checking functions: met (`document-checks.ts`; `saved-game.ts`,
  `previous-programs.ts`, `account-api.ts` read through it; `action` via `checkAction` + `matches`;
  the reader stays apart and skips; the file in the part map's trust boundary).
- *To do* 6 — comments: met ("checked in this order" at `loadSavedGame`, "goes on" with D-241 at
  `earningLoop`).
- *To do* 7 — tests of the save: met (`DOCUMENT` written out, `DOCUMENT_OF_VERSION` with one named
  refusal per version at `saved-game.test.mjs:2631-2650`; refusals that went removed in the five
  files), remnant M-17.
- *To do* 8 — matrix from a table: met for the 47 multi-kind pairs; remnant M-17.
- *To do* 9 and 10 — the rule "Trust boundaries": met (`guidelines/testing.md:171-194`, pairs; the
  rule of one refusal per version moved into the text; D-206, D-399, D-213, D-386 named; the kept
  state settled; the table of authorization unchanged).
- Settlements rows 1, 7, 9 → D-213 paragraph 2: met in the code. Row 2 → D-386: written; the view
  breaks it (I-1). Row 3 → `over-limit-game-state`: written, its test exists. Row 4 → D-399 with the
  accepted risk, `previous-save-slot`, the glossary term: met. Row 5 → D-206: written, broader than
  the code (I-3). Row 6 → `guidelines/coding.md`: written (I-2, M-5). Row 8 → D-425: `saved-game.ts`
  holds 1 434 lines of code by my count (comments and blank lines left out), so the exception stays,
  as Slice 9's measurement found.
- *Questions carried to cycle* — the form of the mark: Choice 1, D-204, server and client agree.
- Fidelity to the task's sources: the entries carry the human's answers (questions 1-6) and the
  rejected ways under them; no invented value found beyond I-3 and M-4.

## Slices without a review of their own

- Foundation step (872fcaaf): faithful but for I-3; its searches (rows 9, 10) repeated by me over the
  whole decision log with lines joined (patterns of "load … refus", "saved game … refus/admit") found
  no remaining entry stating a dropped refusal or only two moves. D-404/D-402 need no change.
- Slice 1 (9428641d): meets *To do* 9 and 10; own-work check sound; no walk due (guideline only).
- Slice 3 (695f0bda) and Slice 4 (fc048385): tests rewritten with 77 of 77 cases kept; M-17.
- Slices 6, 7, 8 (6abb6523, dc209dc6, b76dcd0b): each removal has its cause in Foundation entries
  row 1; the restored eight refusals stay guarded; points (a)-(d) above.
- Slice 10 (34090e7c), Slice 11 (5a8f68aa): the simulation clamps; the own-work search of Slice 11
  missed the view (I-1).
- Slices 12, 13 (5629b0d9, ece89648): the four view files clamp, seen failing first; the plan's list
  left out the branch tiles (I-1).
- Slice 5a (757aaa0f): a move for the threshold, compared with WAY-365: one direction of import
  (`programs.ts` imports `checkProgram` from `program-check.ts`, never the reverse), no re-export,
  imports pointed at the new file in the same commit, the estimate (796 + about 32) written in the
  amended plan before the addition (26da8612). Complies.
- No slice takes a walk over from an earlier one; Slice 19 states no walk is due (the player sees
  nothing new), which agrees with the change.

## Structure the change leaves

- `python -B .the-way/task-cycle/change_file_sizes.py 04a71844… 77afec05…` (reviewed worktree):
  exit 0; 68 files, +1 478 lines; `saved-game.ts` 2 055 → 1 825, `programs.ts` 1 016 → 613,
  `program-check.ts` new 510, `saved-game.test.mjs` 7 400 → 6 589.
- The size rule's script `node tests/quality/eslint-size-rules.mjs` on a worktree of the base and on
  the head: "0 functions and files over a threshold in 610 files" (base) and "… in 617 files"
  (head), both exit 0; the invariant is not marked violated, so no expected failure to unmark. My
  counts of lines of code: `src/server/database.ts` 799 of 800, `src/browser/sim/game.ts` 794,
  `src/server/account-routes.ts` 784, `programs.ts` 454, `program-check.ts` 398 — all under the
  threshold; `database.ts` has room for one line, which the next change to it meets (no finding).
- No code left without a user found (`hasExactKeys`, `isGameObject` of `account-api.ts` and the
  reader's copies removed; `upTo`, `neverPicked`, `characterFirst`, `combatOutcome`, `agreeFiresWithMap`
  removed with their checks). Comments: M-13, M-14.

## Declined to judge

- `regainedNatureEnergy` (`src/browser/sim/body.ts`) lowers an energy above the cap to the cap at the
  first well-fed minute: allowed by the amended `nature-energy-range` and by "reads as full"; not a
  question of this task's requirements.
- The appearance of the views on over-limit numbers ("1065 / 60", "Plecak 1000/15"): a true count,
  no styleguide state is added; the styleguide was not read whole (below).

## Checks run

All focused runs in a detached worktree of the head under `.runs/review-whole/head` (node_modules by a
junction to the reviewed worktree's), one file each, `npm test -- <file>`; every one exit 0:

| File | Result |
|---|---|
| tests/sim/document-checks.test.mjs | 15 pass |
| tests/sim/saved-game-admitted.test.mjs | 13 pass |
| tests/sim/over-limit.test.mjs | 8 pass |
| tests/sim/saved-game.test.mjs | 77 pass |
| tests/sim/previous-programs.test.mjs | 39 pass |
| tests/sim/team.test.mjs | 27 pass |
| tests/sim/saved-game-tiers.test.mjs | 7 pass |
| tests/sim/saved-game-suppression.test.mjs | 5 pass |
| tests/sim/saved-game-spells.test.mjs | 16 pass |
| tests/sim/saved-game-spells-cast.test.mjs | 3 pass |
| tests/sim/saved-game-pieces.test.mjs | 25 pass |
| tests/sim/weapon-wear.test.mjs | 12 pass |
| tests/sim/pressure.test.mjs | 17 pass |
| tests/sim/body.test.mjs | 40 pass |
| tests/sim/trip.test.mjs, condition-tree, joined-program, gear-condition | exit 0 |
| tests/view/over-limit-lines.test.mjs | 6 pass |
| tests/view/game-saver.test.mjs | 31 pass |
| tests/view/state-store.test.mjs | 13 pass |
| tests/view/refused-load-mark.test.mjs | 7 pass |
| tests/view/account-screen.test.mjs | exit 0 |
| tests/account-api.test.mjs | 41 pass |
| tests/account-storage.test.mjs | 98 pass |
| tests/http.test.mjs | 97 pass |
| tests/transport.test.mjs | 13 pass |
| tests/balance/agreement.test.mjs | exit 0 |
| tests/invariants/test_cross_part_imports.py, test_simulation_inputs.py, test_simulation_isolation.py, test_saved_program_edit.py (4 tests) | exit 0 |
| tests/quality/test_mutation_test_selection.py | exit 0 |

- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree): exit 0,
  `0 error, 2 warn, 136 info` — the two warnings are I-2.
- Probe of I-1 (`node probe-branch.mjs` on the head build): shown under I-1.
- Not run: the full gate (`npm test` without a file), as the handoff says, the cycle's own run; the
  mutation tool (StrykerJS) on the changed simulation files — not run for time; the guideline's
  mutation review of `saved-game.ts`, `character.ts`, `trip.ts`, `skills.ts`, `game.ts` stays
  unverified. No command ran longer than 15 minutes (the longest, `tests/http.test.mjs`, under one
  minute).

## Reaches beyond the dispatch and my selection

- `.the-way/foundations/decisions.md` WAY-365, whole — `whole_change.md` asks it where code moves for
  a threshold (Slice 5a).
- `foundations/decisions.md` D-323, its first four paragraphs — to judge what the thrown error of I-1
  does to the player.
- `foundations/decisions.md:2750` (D-104 *Verification*) — the passage of M-3.
- `.the-way/product-guidelines/testing/template.md:193-206` — the template's sentences that *To do* 10
  cites.
- `src/browser/view/character-skills.ts`, `character-trees.tsx`, `body-row.ts:205-215`,
  `src/browser/sim/spells.ts:100-135`, `program.ts:78-108`, `skills.ts:48-100` — to follow over-limit
  numbers into the simulation and the view.

## Working copies

- `.runs/review-whole/` held the
  decision index, the worktrees `base` and `head` (detached, with a node_modules junction in `head`),
  the test logs, the probe and extracts. Removed before returning: the junction first, then
  `git worktree remove --force` for both, then the directory.

## Unread material

- Decisions of the index of my selection read whole: 5 (D-204, D-206, D-213, D-386, D-399) of the 61
  listed in full (457 more by heading alone, run through). The other 56 listed in full were read as the
  index gives them (binding sentences); the changed passages of D-58, D-64, D-120, D-140, D-50, D-189,
  D-210, D-369, D-376, D-401, D-435, D-459 were read in the diff, not whole. Decisions that bear on the
  change and stayed unread whole: D-145, D-184, D-379, D-457, D-494, D-104 (besides its *Verification*
  line), D-323 (beyond its first four paragraphs).
- Guidelines read whole: `guidelines/coding.md`, `guidelines/testing.md`,
  `guidelines/coding-saved-game.md`, `guidelines/coding-browser-api-client.md`,
  `guidelines/coding-database-access.md`, `guidelines/coding-http-application.md`;
  `guidelines/coding-simulation-module.md` read but for its file table, which I searched by path.
  Not read: `guidelines/styleguide-browser-view.md` (174 KB; the change adds no screen state, only
  clamps of numbers), `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`
  (the two balance files change one import each), `src/browser/AGENTS.md`.
- Invariants read: `over-limit-game-state`, `nature-energy-range`, `previous-save-slot` (in the
  diff); not opened whole: `save-version`, `previous-save-programs-reader`,
  `account-mutation-request-guards`, `saved-state-http-exchange`, `account-client-outcomes`. Glossary:
  "previous save" (in the diff); the-way's glossary not read.
- Reports: the foundation report and executor reports 1, 4, 6 (in part), and the own-work sections of
  3, 7, 8, 10, 11, 12, 13; the Minor sections of every slice review. Not read whole: the other executor
  reports, the plan's planner report.
- `tests/sim/saved-game.test.mjs` read in parts (header, the documents of each version, the matrix
  tables); `tests/sim/over-limit.test.mjs` whole; the other test files by their diffs and case names.

## Searches not found or unclear

- `python -B .the-way/elements/common/decision_index.py --sections` gave 34 sections; I chose "Saving
  the game state and the previous save" and "Testing discipline" with `--part` for simulation,
  browser-view, account-server, build-tools, balance-tools, product-foundation and agent-workflow.
- A first junction for `node_modules` in the base worktree failed (`mklink` through Git Bash, "Invalid
  switch"); the base run of the size script still ran, resolving `node_modules` from the reviewed
  worktree above it. The first batch of focused runs failed for the missing junction in `head` and was
  run again after `New-Item -ItemType Junction`; the results above are of the second batch.
- Unclear: whether the record of D-204's *Rejected* ("for the form of the mark … what was weighed is
  unknown") should carry the planner's weighed ways of Choice 1; the foundation report takes the
  template's `unknown` for ways the human did not weigh. Left as it is.
