# Findings of the review of the whole change (blocking, then Minor within the task), in the reviewer's words; source: reports/review-whole-report.md, head 77afec05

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

