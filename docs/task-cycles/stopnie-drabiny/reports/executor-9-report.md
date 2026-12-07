# Executor report — Slice 9 (the price of „Ucisk”)

**Status:** done with concerns (the concerns: one test file outside the slice's *Change* had to change with the price, and the margin of the practice stays one point; both below).

## The price before and after (own item)

| | Before | After |
|---|---|---|
| Price of the branch „Ucisk” (`BRANCHES.pressure.costs`, `src/browser/sim/data/skills.ts`) | `[3]` | `[1]` |
| Sentence of D-379 | „Ucisk”, price 3. | „Ucisk”, price 1. |
| *Verification* of D-379 | „Ucisk” costing 3 | „Ucisk” costing 1 |

p = 1, from the handoff and Slice 8's report. No threshold of D-379 changed (10, 28, 60, 110 stay). No other branch price changed.

## Commits and files

- `bcd86cd5` `feat: :sparkles: set the price of „Ucisk” to 1 in the data, in D-379 and in the tests that hold it, so that the practice of dressing that the maps before Las — matecznik pay buys the branch`
- `425c2b92` `test: :white_check_mark: say in the comment of the document of Ala that „Ucisk” costs 1 point`
- `src/browser/sim/data/skills.ts`: +1 / -1
- `foundations/decisions.md`: +3 / -3 (D-379: the binding sentence, the *Verification* clause, three places of *Rationale*)
- `tests/sim/pressure.test.mjs`: +40 / -4 (price test, its `decision:` quote, a new purchase test, a comment, an import)
- `tests/sim/tending.test.mjs`: +1 / -1 (the quote of D-379)
- `tests/sim/saved-game.test.mjs` (**outside the slice's *Change*, see Choices**): +8 / -8 in the first commit, +2 / -2 in the second
- Copy of the table of the measurement: `.runs/task-cycles/stopnie-drabiny/reports/executor-9-lair.md`

## Decision D-379, written as the project skill of decisions gives

Followed `.the-way/elements/decisions/skill/SKILL.md` (read, decide the entry, search the foundation, draft, write, foundation check). The question of D-379 already answers the price, so the entry was edited in place (template, "Changing a decision"); no new number. What changed:

1. The binding sentence of the second paragraph ends „Ucisk”, price 1. (the one sentence that names the price).
2. *Verification*, clause `tests:`: „Ucisk” costing 1 and opening its action to its buyer alone.
3. *Rationale*, three places that said „Ucisk” costs 3 as other branches do, which would have been false: the one on „Ucisk” itself (now says it costs 1, where „Obchód”, „Czysty płomień” and „Zwiad” cost 3, with the measurement it rests on stated as the product's own, its record not open to a reader of the repository); „Naprawa” (now "costs 3 as „Obchód” does"); the spell trees' branches (now "as „Obchód” does"). *Rejected* left as it stood: its ways concern the tree's shape, not this price.
4. Entry marked: row 3 of *Settlements to record* (a sentence of D-379 where the price changes). Meaning in English: the branch „Ucisk” costs 1 point. Po polsku: gałąź „Ucisk” kosztuje 1 punkt.
5. A search of the foundation for „Ucisk” with a price: no other decision states its price (D-416 and D-363 speak of its price as one piece of its target or of "price alone" with no number).

`python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (also after the second commit).

## Checks (cwd the worktree root)

Test first: after editing the two tests and before the data, `npm test -- tests/sim/pressure.test.mjs` — exit 1, 2 fail for the expected reason (`costs: [3]` against `[1]`; the purchase with 10 practice refused at price 3). After the data: exit 0.

- `npm test -- tests/sim/pressure.test.mjs` — exit 0 (17 pass)
- `npm test -- tests/sim/tending.test.mjs` — exit 0 (8 pass)
- `npm test -- tests/sim/skills.test.mjs` — exit 0 (27 pass)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (run from PowerShell)
- `npm run --silent balance -- progression --maps forestLair --out .runs/executor-9/lair.md` — exit 0; started 19:59:26, ended 20:12:57, **13 min 31 s**, 19 threads (the default), nothing else running beside it (I made only reads and edits of files meanwhile). Result below.
- Also run, each exit 0: `tests/sim/saved-game.test.mjs` (68 pass), `tests/sim/data.test.mjs`, `craft-and-tend`, `action-targets`, `gear-wear`, `spells-data`, `weapon-wear`, `acceptance`, `discovery`, `dead-zone-program` (sim); `tests/balance/agreement`, `progression-character`, `progression`, `progression-feed`, `check-map`, `cli`; `tests/view/pressure-pick`, `knowledge-lines`, `combat-line`, `gear-words`, `program-editor`, `spells-pick`; `tests/invariants/test_program_closed_lists.py`; `npx prettier --check` of the four changed code files — exit 0.
- Fails by plan: `npm test -- tests/view/character-skills.test.mjs` — exit 1 (1 fail: „Ucisk 0/1 … · cena 3” expected, „· cena 1” shown; Slice 16 makes it pass).
- Not run: the product's full gate (held back); `.the-way/instruction-files/check_instructions.py` (not in the *Checks*); the other view tests the plan lists as failing by plan (`map-lines`, `catalog-lines`, `map-catalog`, `end-window-lines`, `maps-screen`), which nothing of this slice touches.

### The row of `forestLairClub` on Las — matecznik (the measurement of the Goal)

`forestLairClub` is P40. My run (`--maps forestLair`, seeds 1-500, the data of the head with price 1):
`| Las — matecznik | P40 | 81.2 % | 600 | combat 54, hunger 40 | 0 |`
Slice 8's measurement with the overlay of price 1 (`.runs/executor-8/g1.out`): 81.2 %, deaths `combat 54, hunger 40`. **Equal**, the share and the deaths. The other five top rows of Slice 8's log also equal mine (P41 40.6 %, P34 29.6 %, P42 and P37 29.2 %, P39 25.2 %). Against Slice 8's table at price 3 (`executor-8-progression.md`) the 41 other rows of Las — matecznik are identical and only P40 differs (54.8 % → 81.2 %, combat 186 → 54), as expected. Second table: `Las — matecznik | 81.2 % | yes | Las — wataha | 46.6 % | 0 % | yes`.

The time of this run was under 15 minutes. Slice 8's note on parallelism stands (19 threads by default; I saw nothing of whether it could run faster).

## Own-work check

- Requirement most likely not met: the acceptance criterion "the program of Las — matecznik has no rule that never acts for the measured character", which rests on this slice. The check: the measurement above. At price 1 `forestLairClub` solves 81.2 % against 54.8 % at price 3, the whole difference being the purchase of „Ucisk” (Slice 8 showed the turns of „Ucisk” in a fight at price 1). The measured row equals Slice 8's row with the overlay, as the Goal asks.
- Second requirement: "the price falls only as far as needed" (row 3). Price 2 buys nothing for the character (practice 11 gives 1 point, the second threshold is 28; Slice 8's table), so 1 is the one price that works; no threshold or other price moved.
- The margin: the practice is 11 against the threshold 10, on three medians of Slice 8's programs. My run reproduces it (the row equals). A later change of a program of Slice 8 or of a rung's numbers can take it under 10 and leave price 1 with no point to buy it; the measurement of this slice would then read 54.8 %.
- Mutations in my head: price 2 or 3 in the data — caught by the price test (`costs [1]`) and by the purchase test (10 practice refused); a first threshold of 11 — caught by the purchase test (10 practice must buy); „Ucisk” opened to everyone — caught by the existing `branchActionAvailable` assertions; a rule that charges more than `costs[0]` — caught by the purchase test (one point buys it, the point spent). Not caught: the Rationale prose (prose gets no test).

## Walk of the running product (`walkthrough.md`)

What changes for a player: the price of the branch „Ucisk” of the tree „Opatrywanie małych ran”: 3 points before, 1 now; a character with 10 practice of the tree (one point) can buy it. Shared code: the lists of branches of the screen Postać and of the screen Wiedza read the price from the data (`character-skills.ts`, `knowledge-lines.ts`); no code of the view changed.

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:64711` (`npm run local`, since stopped: "Local starts stopped: 1"), a made-up account `walk9@example.test`; a state composed with a one-off script (two characters, Ala with 10 practice of the tree and Ola with 9, no branch bought, the tree known) and sent by the skill's PUT (`200 {"revision":1}`).

| Case | By what | Verdict |
|---|---|---|
| The branch „Ucisk” of Ala on the screen Postać reads „Ucisk 0/1 — Opatrzenie w trakcie starcia, za turę zamiast za dziesięć minut. · cena 1”, with „Kup: Ucisk” enabled | `#/postac/1`, tree „Opatrywanie małych ran” opened, text of the page and snapshot | passed |
| The other branches of the tree keep their prices on that screen: „Mocniejszy zwój” cena 1, „Wprawna dłoń” cena 1, „Szybkie gojenie” cena 2 (its button disabled at 1 point) | same | passed |
| Buying it: click on „Kup: Ucisk” gives „Ucisk 1/1 …” with no price, and every „Kup” of the tree turns disabled (the one point is spent) | click, text and snapshot | passed |
| Ola (9 practice, no point): „Ucisk 0/1 … · cena 1” with „Kup: Ucisk” disabled | `#/postac/2` | passed |
| The screen Wiedza lists „Ucisk · 1 stopień” with the price „1 pkt” beside it, the other branches as before (3 stopnie „1 · 1 · 2 pkt”, 3 stopnie „1 · 1 · 2 pkt”, 2 stopnie „2 · 3 pkt”) | `#/wiedza`, tree opened, text, snapshot and a screenshot looked at (none kept) | passed |
| No error in the console | `playwright-cli console error`: 0 errors | passed |
| Side observation | — | the first `h2` of the page reads „Siedziba” on both routes (the screens Postać and Wiedza stand inside the page of that heading); nothing here is this slice's |

What I did not check: the phone layout (360 px; no screen or style changed); that a bought „Ucisk” acts in a fight of the running game (the turns of „Ucisk” were shown by Slice 8's script at price 1 and the measurement above covers the effect: 81.2 %); `ui_check` states beyond the default (no component changed). Requirements left to later slices: the test `tests/view/character-skills.test.mjs` that writes „· cena 3” (Slice 16). Errors outside the task's scope: none observed. The screenshot was looked at and not shown: no push, no kept file (the slice's walk needs none).

## Choices

- **`tests/sim/saved-game.test.mjs` changed though it is not in the slice's *Change*.** A plan mismatch, small: with price 1 four of its entries that used the price 3 stopped meaning what they said, and the test, a check of the invariant `save-version`, failed on "a rank of „Ucisk” bought with two points" (a legal document now). It passes on the base (HEAD of the slice with the HEAD test, run: exit 0, 68 pass) and fails after the price, so it is a failing check of this slice (`slice.md`). Changes, each keeping what the entry refuses or accepts, moved to the new price: "bought with two points" (practice 28) → "bought with practice 9, below its one point" (practice 9, still refused); "the map run's character with ranks … beyond its points" practice 60 → 10 (1 point, ranks cost 2, still refused); the edge "„Ucisk” bought with exactly its price" practice 60 → 10 (the one point, still loaded); the title "exactly its three points" → "its one point"; two comments that said the price was 3. No assertion weakened: each crafted entry is still refused and each edge still loads; the cause is in the requirement (the price). Rejected: leaving the file failing for the orchestrator (a failing check of the slice, and a trust-boundary test); changing only the entries that fail (the title and the comment would then say 3). Cost if wrong: the crafted entries now sit at 9/10 practice instead of 28/60; the same refusals.
- **A purchase test added in `pressure.test.mjs`:** "a mage buys „Ucisk” with the first point … 10 practice give, and 9 practice give no purchase", in the game's own `buyBranch`, with the quote of the new sentence. It is the behaviour this slice exists for (the break it catches: a price of 2 or 3, or a first threshold above 10, which leaves the measured character without „Ucisk”); the price test alone would only copy the constant. Rejected: no purchase test (a deliberate decision alone would fail the price test).
- **Three places of D-379's *Rationale* rewritten**, not left saying "3 as „Ucisk” does". Rejected: leaving them (false after the change). The new phrase about the measurement stands as the template gives for a product's own measurement: no count of files or tests, its record not open to a reader.
- **Comment at the data value: none** (the reason stands in D-379).
- **`tests/sim/tending.test.mjs`:** only the quote changed; its price case holds the other three branches and no assertion on „Ucisk” (the handoff names it among the tests that hold p; it holds p by the quote).

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md`, `walkthrough.md` and `ui_check.md` (named by the method); `.the-way/elements/decisions/skill/read.md` and `decide_entry.md`, `elements/common/rules.md` (named by the handoff).
- Read `src/browser/sim/skills.ts` (lines 230-340, `buyBranch`), `tests/sim/skills.test.mjs` (lines 1-230), `tests/sim/understanding-fixture.mjs` (the fixture functions), `tests/sim/saved-game.test.mjs` (the lines around the failing entry and the edge test), `.claude/skills/loop2-play/compose-state.mjs` (to write the composed state for the walk), `.runs/task-cycles/stopnie-drabiny/reports/executor-8-report.md` and its `executor-8-progression.md` and `.runs/executor-8/g1.out` (to compare the row with the overlay). Searched `foundations/decisions.md` for every „Ucisk” with a price; read D-379's neighbours only as lines of the search.
- Ran the tests listed under Checks beyond the slice's own (the tests that read what the price touches), to see which of them break; one did (`saved-game.test.mjs`).

## Other places that state what changed

Searched for: „Ucisk” with „cena”, price, cost, 3, points, across the repository outside `.the-way`, `.runs`, `node_modules`, `dist`; "price of „Ucisk”"; "cena 3"; the practice 60 with „Ucisk”.

- Changed in the files of my *Change*: the sentence and the *Verification* and three places of the *Rationale* of D-379; the two quotes of it and the price in `pressure.test.mjs` and `tending.test.mjs`; the comment of the fixture `BOUGHT` in `pressure.test.mjs`.
- Changed outside my *Change*, as above: the four entries and two comments of `tests/sim/saved-game.test.mjs` (lines near 1180, 4739, 4748, 4764, 5510, 5513).
- Found, named, not changed:
  - `tests/view/character-skills.test.mjs:298`: „· cena 3” for „Ucisk” — Slice 16 (the test fails by plan).
  - `tests/view/pressure-pick.test.mjs:53`: the comment "the branch „Ucisk” … bought: 3 points of 60 practice" — still true (60 practice give 3 points), no change needed; it only reads as if 3 points were spent.
  - `foundations/decisions.md:7884` (D-416, *Verification*): „Obchód” at rank 0 reading „cena 3” — about another branch, still true.
  - `foundations/decisions.md:4891, 7853` (D-416 and another): „Ucisk” named among branches that show "the price alone"; no number, still true.
- The skills of the instrument (`.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`): no price of „Ucisk” stated (searched), nothing to change for this slice; their lines about the exception of Pustkowie and "40 programs" are Slice 17's (named by Slice 8).

## Unread material

- `.runs/task-cycles/stopnie-drabiny/task.md`: lines 20-138 read (the whole range of the Read rows and the Context and sections around them); lines 1-19 not read.
- `foundations/decisions.md`: D-379 read whole (7983-8045 at the start) and re-read where I edited; D-485 not read (the handoff names it only as the entry the foundation step wrote; nothing of my change needed it).
- `guidelines/testing.md`: read whole, in pieces (the trust-boundaries table by scanning; its rows hold nothing of this slice). `guidelines/coding.md`, `guidelines/coding-content-data.md`, `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/skill/foundation_step.md`, `elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `elements/common/way_of_working.md`, `rules.md`, `reaching_another_skill.md`: read whole.
- `.runs/task-cycles/stopnie-drabiny/task.md:122-131` (row 3): read.

## Searches not found or unclear

- The Goal says the tests "hold p and quote the new sentence" for `tending.test.mjs`; that file holds no assertion of the price of „Ucisk”, only a quote that includes it. I changed the quote.
- The *Change* list of the slice names four files; the price also stands in `tests/sim/saved-game.test.mjs` (crafted documents of a trust-boundary invariant), which the plan did not foresee. Not mentioned in the handoff's list of tests failing by plan.
- The handoff's "the sentences … 'Ucisk', price 3. among the binding sentences and 'Ucisk' costing 3 in its Verification": both found where named; D-379's *Rationale* also stated the price in three places, not named.
- `python` is not found from the Bash tool of this computer; the foundation check ran from PowerShell. `rg` is not installed; used the Grep tool and `git grep`.
- The harness moves a foreground command that runs over about three minutes to the background and notifies; the measurement was started in the background from the first call.

## Working copies

- `.runs/executor-9/` (compose script, logs of the checks, the table of the measurement, the base copies of `skills.ts`): removed. The table of the measurement is copied to `.runs/task-cycles/stopnie-drabiny/reports/executor-9-lair.md`.
- `.playwright-cli/` removed; the Playwright session closed and `npm run local:stop` ended the start (1 start stopped). The database directory under `.runs/local-start/` stays until the next start removes it. The temporary test file `tests/sim/zz-base-saved-game.test.mjs` made for the base run was removed before the commit; `skills.ts` was restored to the committed price 1 (`git status` clean).

## Defects left uncorrected

- none observed in the slice's scope.
