# Executor report — slice 20: „Zdrowie” comes with the first moss or the first attack

**Status:** done with concerns (tests fail that the Goal does not name; they fail the same way on the base).

## Commits and files

- `902caedc` feat: :sparkles: reveal „Zdrowie” by the first gathered moss or the first attack
- `a5a60fb6` test: :white_check_mark: quote a binding sentence for the attack that brings „Zdrowie” (one comment line; not pushed, worktree clean)

| File | + / - (git: 220 / 28 in total) |
|---|---|
| `src/browser/sim/data/conditions.ts` | type `RevealedBy`, `revelationsOf`, the list for `healthBelow` (20 lines touched) |
| `src/browser/sim/understanding.ts` | what a minute reveals and the note of the first chill read both forms (19) |
| `src/browser/sim/completed-understanding.ts` | any event of the list that a held thing proves (38) |
| `tests/sim/condition-discovery.test.mjs` | new, 134 |
| `tests/sim/completed-understanding.test.mjs` | +27 |
| `tests/sim/rule-pick-data.test.mjs` | names, groups and targets of today; `decision:` quotes D-290 (10) |

## Checks (on the content committed)

- Failing run first: `heavy.py -- npm test -- tests/sim/condition-discovery.test.mjs` before the code, exit 1: 2 of 4 failed by assertion (moss first; older save at the next moss). The other 2 pass before the change by design (the attack already revealed it). The new case of `completed-understanding.test.mjs` was not run before the code.
- `heavy.py -- npm run typecheck`, exit 0.
- `npm test -- <file>` through the queue, each exit 0: condition-discovery 4/4, completed-understanding 22/22, rule-pick-data 4/4, combat-discovery 6/6, carried-save 51/51.
- `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` (background), exit 0, 2 tests OK.
- ESLint on the six files, exit 0; Prettier applied.
- `heavy.py -- node --test --test-concurrency=2` over encounters, fox, branch-condition: exit 0, 43/43.
- The same command over discovery, data, craft-and-tend, spells-discovery, extraction-discovery, carried-combat-set, carried-versions, carried-fields, saved-game: 353 tests, 24 fail.
  - Base measure (`c9bf98bb`, worktree built with `tsc -p tsconfig.browser.json` of this worktree's `node_modules`): 353 tests, 24 fail, the same test names. So none is a failing check of this slice.
- Foundation check (`python -B .the-way/elements/common/foundation_check.py`): first run exit 1, 50 errors, one of them in my file (`condition-discovery.test.mjs:110`, a quotation from the Rationale of D-121). Fixed in `a5a60fb6`; second run: 49 errors, none in a file of this slice (they are quotations in test files left from the renaming, such as `discovery`, `extraction-discovery`, `item-at-least`, `summon`; not measured on the base). `condition-discovery` 4/4 again after the fix.
- Not run: the full suite.

## Concerns

- The Goal leaves `discovery`, `craft-and-tend` and `data` to Slice 21. `carried-versions.test.mjs` (9 failures, „a game of version 24…31 …new branches…” and the version 24 identifiers) and `extraction-discovery.test.mjs` (2, „Mam co najmniej”) also fail, on the base too, and are not named by my section. Whoever owns Slice 21 should confirm they are covered.
- Tests of the left files that must also follow this slice, beyond the old names: `discovery.test.mjs` „the first gathered moss reveals the bandage and „Wytwórz”, and „Opatrz” and the condition „Zdrowie poniżej” stay hidden” (now contradicts the task for „Zdrowie”); `data.test.mjs` „health conditions use the approved thresholds and are revealed by an attack”, „each revealing event reveals exactly … of its row” and „every action and condition stands in exactly one row” (they compare `revealedBy` as one event; „Zdrowie” now has a list and stands in two rows).
- `heavy.py --free 10` was not used; the concurrency was 2.
- One `git add -A tests src` was used once to stage; it staged only the six files of this slice (seen in `git status`).

## Own-work check

Requirement most likely missed: „an older save whose player did not know the condition gets it at the next such event”, including a carried game where no held thing proves the moss. Checks: two cases of `condition-discovery.test.mjs` (moss item, bandage and wolf known, condition not: next moss and next attack bring it) and the list case of `completed-understanding.test.mjs` (a held item proves no gathering, a held creature does). All pass.

## Walk

System Windows 11, Playwright CLI (headless), `npm run local` at `https://127.0.0.1:54315`, states composed with the simulation and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| First moss brings „Zdrowie” in the band and the chronicle (document without the condition, as an older save) | 1280 × 720 | pass: „…W regułach można teraz sprawdzić: Zdrowie.” in the band and in „Kronika”; health bar stands |
| The same | phone 360 × 740, touch | pass; `phone-measure.js` after closing the hint window: no side scroll, no text over a frame, no small touch area |
| First attack with no moss brings „Zdrowie” | 1280 × 720 | pass: named with „Zdrowie przeciwnika” |
| Attack after the moss does not bring it again (condition held) | 1280 × 720 | pass: names „Zdrowie przeciwnika”, not „Zdrowie” |
| Side observation | console | 0 errors, 0 warnings |

Not checked: the attack cases on the phone layout (same text, covered by the moss case for the layout); the carried-save route in the browser (covered by tests); the pick of a condition after the discovery (unchanged by this slice). The attack states were played with the body kept fresh so that cold did not kill before the wolf. No screenshot is kept or shown: the look does not change, only which discovery names the condition. Console note: `.runs/checks/slice-20-walk.txt`. No errors outside the task's scope seen.

## Choices

- `revelationsOf` and `RevealedBy` stand in `data/conditions.ts`, beside the type and inside my *Change*; rejected: `revealing-events.ts` or `data/revelations.ts` (outside *Change*). Cost if wrong: a move of one function.
- A held action proves a crafting only where the crafting is its one event (D-548 rests on proof); no action has a list today. Rejected: any crafting in the list proves it, which would suppose play.
- The data list is `[gathered moss, attackedByAny]`.

## Other places that state what changed

Searched `attackedByAny`, `revealedBy`, „first attack”, „pierwsz… napa/atak”, „Zdrowie” over tracked files outside `.the-way` (and foundations/tests separately). The foundation already states the new rule (D-121, D-128, D-143). Changed: the doc comments in `conditions.ts` and `completed-understanding.ts`. Named only, outside my *Change*: the tests of Slice 21 above. No product code, skill or guideline states that „Zdrowie” comes by the attack alone.

## Reaches beyond the dispatch

`tests/sim/understanding-fixture.mjs`, `combat-discovery.test.mjs`, parts of `discovery.test.mjs` (to reuse the way of a test), `src/browser/sim/understanding.ts` readers; `.claude/skills/loop2-play/compose-state.mjs` and the section on saving the console (for the walk); `scripts/build.mjs` (for the base build); `walkthrough.md`, `ui_check.md`, `slice.md` of the method.

## Working copies

All under `.runs/executor-20/` of the worktree: the base worktree `.runs/executor-20/base` (removed with `git worktree remove --force`, pruned), logs, edit scripts, composed states, screenshots; the directory is removed. `.playwright-cli/` removed. The local start was stopped.

## Unread material

The skill `loop2-play` lines 116-256 and 391-465, 756-782 were read; of `foundations/invariants.md` only the four named entries. Nothing named was left unread.

## Searches not found or unclear

none
