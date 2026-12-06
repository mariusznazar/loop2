# Report — return step of correction 1 (task cycle `sciany-drabiny`)

**Status:** done

One commit, nothing pushed, worktree clean, branch `task/sciany-drabiny`, head `7b200b14` (from `a8e0f622`).

- `7b200b14` docs: D-468 and D-477 name as candidates the maps that can be solved; D-477's clause of an item no map lays bounds the density; D-448's pair reads one way; the skill says the fed attempt of Zbocze brings the club.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 6 | 6 |
| `tests/balance/progression.test.mjs` | 4 | 3 |
| `balance/progression.mjs` (two comments) | 2 | 2 |
| `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` (byte for byte equal) | 11 each | 9 each |

Method read as files: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/skill/return_step.md`, `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/elements/decisions/skill/SKILL.md` with `read.md` and `decide_entry.md`, `.the-way/elements/decisions/template.md`. Also read: the remarks, the reports of corrections A to E, the three reviews, and WAY-95 (by search, for the glossary question).

## The foundation compared with the code

| Entry | Compared with | Result |
|---|---|---|
| D-388 | main's entry | Byte for byte equal to `4b5997b2` (script comparison of the section). |
| D-427 | `REFERENCE_PROGRAM_MAPS` (`tests/sim/reference-programs.mjs`), the test „every reference program names the map it is written for…” | Matches. The „written or needed for” reading holds for its two examples (`forestBest` → `forestEdge`, `forestSettledWrap` → `forestDeep`). No change. |
| D-438 | `countsOn`, `countingOn`, `measureFrom`, `checkCounting`, `uncountedMap` (`balance/progression.mjs`), `checkCounting` (`balance/cli.mjs`) | Matches: best program taken only from counting programs in the order of `Object.keys(MAPS)`; overlay maps stand after the game's maps; a measurement that leaves a map with no counting program is refused before any measurement, by `measureProgression` and by the command. No change. |
| D-448 | `withOpenerOf` | Matches: the opener's best share and the map's share with the opener's character both go through `measureFrom`, so both read counting programs only. The Pustkowie paragraph is a rule for reading the verdict; no code treats Pustkowie specially, which is consistent with it. **Pair reworded** (below). |
| D-468 | `comparisonOf`, `solvedOf` | Row without the thing: matches (`countingOn` on `programsWithoutThing`). **Candidates did not match:** the sentence said „the maps before the wall … that a reference program solves”. Since the correction, a map that only a program written for a later map solves cannot be solved, and the code leaves it out (`solvedOf` reads `map.solvable`, set from the counting best program). Corrected to „that can be solved (D-438)”, in the binding sentence and in the `tests:` clause. |
| D-477 | `ownItemsOf`, `lays`, `stockFor`, `fedAttempt`, `candidatesOf` | Own items and the fed attempt: match both paragraphs. **Candidates did not match**, as for D-468: the sentence „…and that a reference program solves” corrected to „…and that can be solved (D-438)”. The first paragraph's clause „that no map lays” gains „at a density above 0” (below). |

The D-477 *Verification* already said „a map that no program written for it or for a map before it solves left out of the candidates, though a program written for a later map solves it”. So before this step the binding sentence said one thing, and the `tests:` clause and the code said the narrower one. The test „a map no program written for it or before it solves is no candidate…” (`tests/balance/progression.test.mjs`) shows the narrower rule.

**Part map.** `balance-tools` and `simulation` (`foundations/part_map.md`): the parts list files by glob (`balance/**`, `tests/balance/**`, `tests/sim/**`), so `tests/sim/reference-programs.mjs` and its new export `REFERENCE_PROGRAM_MAPS` are claimed. Neither part names the instrument's files one by one. The description of `balance-tools` („with the reference programs of the tests of the simulation”) stays true. No change.

## Decisions written or changed

All marked **the cycle's**: the correction marked them so, and no row or projected entry carries these edits.

- **D-468**: the first paragraph's candidates and the `tests:` clause.
  - Meaning (English): the comparison of a wall takes its stock from the maps before the wall that can be solved, in D-438's sense.
  - Meaning (Polish): porównanie ściany bierze zapas z map przed ścianą, które da się rozwiązać w rozumieniu D-438.
- **D-477**: two edits.
  - The third paragraph's candidates.
    - Meaning (English): the candidates are the maps before the measured map that can be solved in D-438's sense, so a map that only a program written for a later map solves is none.
    - Meaning (Polish): kandydatki to mapy przed mierzoną mapą, które da się rozwiązać w rozumieniu D-438, więc mapa rozwiązywana tylko przez program napisany dla późniejszej mapy nią nie jest.
  - The first paragraph: „or its best program brings out such an item of the list that no map lays **at a density above 0**, its own item”.
    - Meaning (English): an item listed by a map only at density 0 counts as laid by no map, as in the second paragraph and the code.
    - Meaning (Polish): przedmiot, który mapa wymienia tylko z gęstością 0, liczy się jako niekładziony przez żadną mapę, jak w drugim akapicie i w kodzie.
- **D-448**: the pair of *Verification* (below). Its binding sentences are unchanged.

**Whether the missing „at a density above 0” mattered (the handoff's question):** not today. No map of the data lists the club, or any item a candidate's best program brings out, at density 0, so both readings give the same fed attempts. It matters in principle: a rung must list an opener's resource at density 0 where it lays none (D-464). Read without the bound, the clause would call an item listed so „laid by a map”, so it would not be an own item, and the code (`lays`, `density > 0`) would make a fed attempt the clause forbids. The bound costs five words, and the second paragraph and the code already state it.

**Tests that quote a changed sentence** (each line `decision:` changed with it):

- `tests/balance/progression.test.mjs`, the test „a map is measured with the practice and the stock of every map before it…”: its D-477 quotation now ends at „…in the order of the rows of the game maps' data”. That is the part this test holds; it never tested solvability.
- The same file, the test „the comparison of a wall takes the candidates of its check…”:
  - its D-468 quotation follows the new sentence;
  - its name now says „the maps that can be solved” for „the maps that a program solves”.
- The same file, the test „a map no program written for it or before it solves is no candidate…”: it gains a D-477 line quoting the new candidates sentence whole, which it holds.

## The pairs of examples

**D-448** (the handoff: one example read two ways). No test holds the Pustkowie paragraph, so the pair stays; it is reworded so that it agrees with the binding sentence („The exception ends with the change of the numbers of Pustkowie that makes it measure harder than Las”). The old „violates: … Pustkowie still let through after a change of its numbers” could forbid any change of its numbers, also one that leaves it not harder. The pair now reads, word for word:

- complies: „Las — wataha added as a row of the game maps' data, opened by Las — głębiej and differing from it by its numbers alone, measured with the character the mode `progression` builds for Las — głębiej, its best reference program solving a smaller share of its map runs than the best program of Las — głębiej does of theirs; a map whose solving condition brings in combat, with the next map after it opened by it; Pustkowie reading „not harder than the opener” with its own numbers, a program written for Las that casts „Otul” among the reference programs or not; Pustkowie let through after a change of its numbers that still measures it not harder than Las”
- violates: „a new map whose best reference program, measured with one character on both maps as the second paragraph gives, solves a share of its map runs not smaller than that of the map that opens it; a wall whose entry or whose solving is refused until the player holds the thing it asks for; a map measured for the comparison with the practice of the maps before it, which holds what the first solving of the map that opens it paid, in place of the practice that map was measured with; a second map that measures not harder than the map that opens it let into the game with no change of this decision; Pustkowie let through as not harder than Las by a later change, once a change of its numbers has made it measure harder than Las and so ended the exception; Pustkowie taken as harder than Las with no measurement that shows it”

Added by this step: the last complies example; the last two violates examples replace „Pustkowie still let through after a change of its numbers, or let through as harder than Las with no measurement that shows it”.

**D-477.** Its pair (the runs of a supplier) is older than the correction, and no test holds it. The clause „that no map lays” is held by neither a test nor a pair (the review's Minor). The test of part D holds the clause of a made item: Loom lays fibre, Forge makes and brings out the club. Dropping „no map lays” would keep that test passing. The return step adds no pair for a part no test holds (`return_step.md` only removes the part of a pair a test holds), so I wrote none. The gap stays as the review named it.

**D-427, D-438, D-468.** No pair was written or changed by the correction, and none holds a part a test now holds. D-438's violates example „a map that no reference program solves” stays true. It does not name a map that only a later program solves, which is a violation too, but an example need not be complete.

## Invariants, environment facts, glossary terms, part map, projected entries, rows

- Invariants written or changed: none.
- Environment facts: none. The correction rests on no source outside the product.
- Glossary terms: none.
  - „written for” (a map) has a product meaning, the first map in the data's order that the program was written or needed for. D-427 states it in a binding sentence, and D-438 repeats it where it uses the term. D-448, D-468 and D-477 read the term „as D-438 gives”. So no sentence of the product's English files is read wrongly with the field's meaning (WAY-95).
  - „reference program” is defined in D-427's first sentence; the first return step weighed it the same way.
- Part-map changes: none.
- Projected entries written: none.
- Rows of *Settlements to record* written: none. The correction carries no row, and the code makes no settlement true that the foundation lacks.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after all edits, before the commit; files edited, none new) | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, „0 error, 0 warn, 120 info” |
| `node scripts/test-node-file.mjs tests/balance/progression.test.mjs` (10:32:50–10:33:21; it does not build, and `dist/` was current: its `maps.js` holds the cooldown of 40) | 0, 35 pass |
| same file with `solvedOf` mutated to keep every map before (`before.filter(() => true)`), then restored | 1: 2 tests fail, „the comparison of a wall takes the candidates of its check…” and „a map no program written for it or before it solves is no candidate…” |
| `npx eslint balance/progression.mjs tests/balance/progression.test.mjs` | 0 |
| `npx prettier --check` on the two JS files and three Markdown files | 1: both JS files pass; the two skill copies and `foundations/decisions.md` are reported. Each Markdown file was already unformatted at `HEAD` before this step (its `HEAD` text sent through `prettier --stdin-filepath` comes back different: the tables and `*Rationale:*` → `_Rationale:_`), so this is not mine. |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0, 3 tests |
| `git diff --no-index --quiet` of the two skill copies | 0 |
| `npm run --silent typecheck` | 0 |

Each exit is the command's own: output went to a file, which I read afterwards.

Not run:
- The full gate: the handoff and the method forbid it.
- Any measurement: the handoff forbids it.
- The other test files that quote D-468 or D-477 (`progression-feed.test.mjs`, `progression-character.test.mjs`): no quotation there changed, and the foundation check confirms every quotation stands.

No command ran longer than 15 minutes.

## Own-work check

- **Requirement judged most likely unmet:** that the reworded candidate sentences of D-468 and D-477 say what the code does. I could have narrowed them to something no test holds.
- **Check:** mutate `solvedOf` so that every map before is a candidate, whatever it can be solved, and run `tests/balance/progression.test.mjs`.
- **Showed:** exit 1. Exactly the two tests that now carry the reworded sentences fail. Restored; `git diff` showed only my two comment lines in the file.

## Other places that state what changed

Searched the repository, without `.the-way`, `.runs`, `dist` and `node_modules`, for:
- `countsOn`, `countingOn`, `uncountedMap`, `checkCounting`, `REFERENCE_PROGRAM_MAPS`, `ownItemsOf`, „written or needed”, „written for”;
- „a reference program solves”, „no program solves”;
- „best reference program”, „its best program”;
- the old numbers: `0.35`, „4 °C”, `900`, `480` beside Pustkowie, `54.8`, `49.6`, „Piętnaście godzin”, „Osiem godzin”, `cooldownMinutes: 100|40`, „wyręb”, `forestClearcut`, „harder than”.

Changed:
- `foundations/decisions.md`: D-468, D-477, D-448's pair (above).
- `balance/progression.mjs`: the comments of `solvedOf` and `candidatesOf` said „the maps that a reference program solves”; now „that can be solved … (D-438)”.
- `tests/balance/progression.test.mjs`: the three quotations and the test name above.
- Both copies of `loop2-balance`:
  - the paragraph on fed attempts said „Zbocze's own best program needs the sticks and berries its supplier brings to live through its runs”. That is false since the correction: D-477's *Rationale* gives 60 stones out of 100 runs from an empty chest. It now says the fed attempt brings the club, made of Zbocze's stone and a rope of fibre that Zbocze does not lay and its supplier brings; a best program that cannot live from an empty chest gets its stone the same way;
  - the clause of an item no map lays gains „at a density above 0”;
  - the candidates of a wall's comparison are „the maps … that can be solved”, and „A map that no program solves is no candidate” is now „A map that no program counting on it solves is no candidate, also where a program written for a later map solves it”.

Found and still true, unchanged:
- the comments of the maps' data: Las — wyręb's calm of 40 against 100 on Las — głębiej IV; Pustkowie's streak of 196 and its exception; Martwa strefa „those of Las”;
- the comments of `forestClearcutMaker` and `forestLairClub`;
- `REFERENCE_PROGRAM_MAPS`'s comment, the command's usage of `--programs`, `guidelines/coding-balance-instrument.md` („Programy wzorcowe”);
- D-438 *Rationale* on the club;
- `tests/view/end-window-lines.test.mjs:472`, a completion minute of 480 on Pustkowie: an arbitrary minute of the fixture (Las — głębiej IV takes 600 there too), not the streak.
- Every other hit of `0.35`, `900`, „Osiem godzin”: other matters (health loss, lock waits, Las's and Zbocze's goal texts).

Named, not changed:
- `.claude/skills/loop2-balance/SKILL.md` and its copy, „Timing”: „A run of `progression` over every map, on seeds 1-500 with the 40 reference programs, took 8 min 44 s on 18 threads”. It is a record of one measurement („Each was measured once”). The correction's runs took 7 min 34 s to 9 min 18 s by the lab, not by the command. I made no measurement, so I left it.
- `tests/sim/reference-programs.mjs:1-6`, the head comment: it names only `REFERENCE_PROGRAMS`, not `REFERENCE_PROGRAM_NEEDS` or `REFERENCE_PROGRAM_MAPS`. It is incomplete, not false; part A named it already.
- `balance/progression.mjs`, the doc of `comparisonText`: „the best program other than the thing program and the ones named as holding the thing too”. It does not add „of those that count on the wall”; incomplete, not false.
- **For the orchestrator:** D-438 *Rationale* and D-448 *Rationale* say Pustkowie's exception „stands until the human answers the question the request puts on it”. That is true only while the request asks that question, and the sentence describes a pending state. When the human answers, both sentences need rewriting to the answer.

## Unread material

- `tests/sim/reference-programs.mjs`: lines 1-40, 1040-1200, 1435-1490 read; the rest not read. I did not change it.
- `balance/cli.mjs`: only the diff of the correction.
- `tests/balance/progression-feed.test.mjs`, `progression-character.test.mjs`, `cli.test.mjs`: only their `decision:` lines and the diff of the correction.
- `.the-way/elements/common/way_of_working.md`, `elements/common/rules.md`, `elements/glossary/skill/SKILL.md`: not read. I wrote no new entry and no glossary term; I edited existing entries in place by the decisions template.
- The rest of `foundations/decisions.md` beyond D-388, D-397, D-398, D-404, D-438, D-448, D-449, D-464 (head), D-427, D-428, D-429, D-468, D-477: read only by search.

## Searches not found or unclear

- `return_step.md` removes the part of a pair that a test holds, but says nothing of adding a pair for a binding part that no test and no pair holds, such as D-477's „that no map lays”. I added none, and the review's Minor stays open.

## Working copies

- `.runs/return-2/`: the outputs of the checks, the mutation's output, and the files of the Prettier comparison. Removed whole by its full path.
- One slip: the first run of the foundation check wrote its output to `.runs/return-2-fc.txt`, beside the directory rather than in it. Removed in the next command.
- No worktree, clone or screenshot was made. No file went into the session's scratch directory or the system's temporary directory. `npm test -- <file>` may have rebuilt `dist/`, as the product does; the screenshot agent had finished.
