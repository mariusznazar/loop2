# Executor report, slice 6: the paragraph of an encounter shows the damage of „Kontra”

**Status:** `done with concerns`. The code and the tests of the slice are done and committed. The walk in the running game in the browser (both layouts) is **not performed**; the walk section below gives the evidence I did get and what stays open.

**Commit:** `7bdad273` feat: :sparkles: show the creature's health after a dodge that Kontra damages (on `task/specjalizacja-w-drzewach`, on top of `aafe7184`). The worktree is clean.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/combat-line.ts` | 3 | 1 |
| `src/browser/sim/types.ts` | 4 | 1 |
| `tests/view/combat-line.test.mjs` | 43 | 0 |
| `tests/sim/spells-data.test.mjs` | 1 | 1 |

Total: 51 added, 3 removed. No file of the foundation changed in this slice (D-144 was settled by the foundation step before me).

## What changed

- `characterTurnWords` in `src/browser/view/combat-line.ts`: a dodge reads `Mag odskakuje` only where its recorded damage is 0. A dodge with damage goes through the general branch, which gives `Mag odskakuje: wilk X/Y` (the action status of „Odskocz” is „Odskakuje”). The result words that follow a fight-ending blow come from the existing `outcomeWords`, so „Wilk pokonany.” follows as it does after a strike.
- The comment of the field `damage` in `src/browser/sim/types.ts` now says that „Odskocz” deals damage when „Kontra” is bought and the character holds no shield in the second hand (D-144). The old comment listed „Odskocz” among the actions that deal none.
- `tests/sim/spells-data.test.mjs`: the expected count of inflecting units is 10 (was 7), as the slice's section says.
- `tests/view/combat-line.test.mjs`: one new test, „a dodge that dealt damage with „Kontra” reads „Mag odskakuje” with the creature's health after it, as a strike does”, with three cases: damage 4 gives `Mag odskakuje: wilk 20/24`; damage 0 gives `Mag odskakuje`; damage 24 that ends the fight gives `Mag odskakuje: wilk 0/24 · Wilk pokonany.`. Its `decision:` lines quote D-144 and D-147.

## Checks

Each with its command and exit code. The base is `aafe7184`.

- Written first, failing on the base: `npm test -- tests/view/combat-line.test.mjs`. The new test failed with `AssertionError`: actual `…Wilk gryzie: −7 · Mag odskakuje · Wilk odszedł.`, expected `…Mag odskakuje: wilk 20/24 · Wilk odszedł.`. This is the expected reason (the dodge's damage was not read). The other 8 cases passed.
- Written first, failing on the base: `npm test -- tests/sim/spells-data.test.mjs`. It failed on `the inflecting units of the data`, actual 10, expected 7 (the base's expected number). Set to 10 by the slice's section.
- After the change:
  - `npm test -- tests/view/combat-line.test.mjs`: exit 0, 9 pass, 0 fail.
  - `npm test -- tests/view/combat-line-spells.test.mjs`: exit 0, 8 pass.
  - `npm test -- tests/sim/spells-data.test.mjs`: exit 0, 15 pass.
  - `npm test -- tests/invariants/test_content_identifiers.py`: exit 0, `OK`, 5 tests.
  - `python -B .the-way/elements/common/foundation_check.py`: exit 1, 13 errors. None is in a file of this slice. All are in other tests, of the form `the quotation stands in no binding sentence of D-463 / D-287 / D-416` (`tests/sim/gear-acts.test.mjs`, `tests/sim/gear-pieces.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/view/character-screen.test.mjs`, `tests/view/judging-cache-gear.test.mjs`, `tests/view/knowledge-screen.test.mjs`, `tests/view/maps-screen.test.mjs`). I did not run this check on the base: the files are unchanged by this slice and the foundation is unchanged too, so I attribute them to the base, but the base run is not done.
  - `npx prettier --check` on the four files: exit 0.
  - `npx eslint` on the four files: exit 0.
  - `npx tsc --noEmit -p tsconfig.browser.json`: exit 0. `npx tsc --noEmit -p tsconfig.sim.json`: exit 0. `npm run build`: exit 0.
- Not run: the full gate `npm test` with no file (held back by the orchestrator).

## Own-work check

- Requirement I judged most likely unmet: the dodge with damage must read the creature's health, and a dodge with none must stay as it was. Check: the three cases of the new test, plus the damage-0 case that reads the old text. Result: all pass after the change.
- Mutation thought: a branch that drops the `damage === 0` condition would make every dodge read the health, which the damage-0 case catches. A branch that reads the health from the wrong field would fail the 20/24 and the 0/24 cases.

## Walk (`task-cycle/change/walkthrough.md`)

- Judgment: the change alters what the paragraph of an encounter shows, so a walk applies.
- **In the browser: not performed.** I did not start the game, did not compose a state with a warm character on „Las — głębiej”, and did not check either layout (desktop or phone 360 px) in Playwright. The handoff asks for this walk, so it stays open. I did not do it in this session. The orchestrator decides whether to run it or send it to a later stage.
- **Evidence I got, at the level below the browser:** I ran the built simulation (`dist/browser/sim/combat.js`, `resolveCombat`, the same function the game uses) on composed runs modelled on `tests/sim/counter.test.mjs`, and fed each recorded result to the built `combatText` (`dist/browser/view/combat-line.js`, the module the page uses). The probe and its output are kept beside this report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-6-walk-probe.mjs` and `.../executor-6-walk-output.txt`. Results:
  - A: counter of 1 rank, no shield. Each dodge deals 2; the paragraph reads `Mag odskakuje: wilk 22/24`, … `Mag odskakuje: wilk 0/24 · Wilk pokonany.` The wolf's bites after that read `Wilk gryzie: −2`. Right.
  - B: counter of 2 ranks, no shield. Each dodge deals 4; ends `Mag odskakuje: wilk 0/24 · Wilk pokonany.` Right.
  - C: counter of 2 ranks, shield in the second hand. The dodges deal 0 and read `Mag odskakuje` with no health; the counter after the shield is gone reads the health. Right.
  - D: no counter, no shield. Every dodge reads `Mag odskakuje`; the wolf leaves. Right.
  - E: strike with the stick and one rank of „Parowanie”. The wolf's blows read `Wilk gryzie: −7`, then `−5`, `−5`. Right; this is the case the handoff asked for (a weaker bite after „Uderz” with „Parowanie”).
- Layer where this decides: the simulation and the text module. The page layout, the scene and the chronicle in the browser are not checked.
- **Side observation, not corrected (outside this slice):** a bite that the shield reduces to 0 reads `Wilk gryzie: −0` (case C above). The text of a creature's strike does not handle a zero blow. It lives in `creatureTurnWords` in `src/browser/view/combat-line.ts`, not changed here. It is an error outside the slice's scope; the orchestrator should place it with the request's findings.
- Requirements left to a later slice: none that I know of.

## Working copies

- The `.runs/executor-6/` directory (the walk probe and its output) stood in the worktree's ignored `.runs/`. I copied the probe and its output into `reports/` beside this report, then removed `.runs/executor-6/` with `rm -rf` by its full path. It is gone.
- `npm run build` wrote `dist/`, which the tests use. It is not a working copy of mine; it is the product's own build output and git ignores it.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg` for `odskakuje`, `deals none`, `0 for one that deals none`, and the dodge's status text.

- Changed: the comment of `damage` in `src/browser/sim/types.ts` (in my Change).
- Found, no change needed: `src/browser/sim/saved-game.ts` around line 1041 lists the actions that deal none (`„Załóż”, „Ucisk” and the spells …`) and does not list „Odskocz”, so it is already right. `src/browser/sim/data/actions.ts:305` describes the dodge without damage; the description is about its reduction, which is still true, so I left it.
- Found, no change needed: `tests/view/combat-line-spells.test.mjs:136` mentions the dodge of a creature („Wilk odskakuje”), which is the creature's text, not the character's.

## Unread material

- `guidelines/coding.md`: I read lines 1–150 of 416. The browser-module and testing rules that bear on this change were read; the rest was not.
- `guidelines/coding-browser-module.md`: read lines 1–200 of 435 (the file list, the TypeScript/DOM and content-identifier rules, the hook and effect rules). Lines 200–435 not read.
- `guidelines/testing.md`: read lines 1–150 of 510 (levels, expected values, behaviour not implementation, changing a test). Lines 150–510 not read.
- `guidelines/styleguide-browser-view.md` ranges 12–67, 689–711, 766–793: not read. The change adds no screen element; the walk for layouts was not performed (see above), so these ranges matter for the open browser walk.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–274, 395–466 and 590–616. Lines 274–395 (console and chronicle), 466–590 (frames, screenshot, Playwright MCP) were not read, because I did not run the browser.
- `src/browser/AGENTS.md`: read whole.
- Foundation entries: D-144 (`foundations/decisions.md:7272-7331`) and D-147 (`foundations/decisions.md:7426-7459`) read whole; `foundations/invariants.md:236-246` read; `foundations/part_map.md:3-33` read.
- `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93`: passage given in the handoff; not opened separately.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` (read whole; the method names them for a change of user-visible behaviour).
- `.the-way/task-cycle/change/slice.md` (read whole) to decide the failing-test measure.
- `tests/sim/counter.test.mjs` and `tests/sim/weakening.test.mjs` (read the set-up parts only) to compose the probe's fights and the „Parowanie” case.
- The probe's input comes from the built simulation's own functions, not from a saved state of another session. I did not read `executor-5-report.md` or any other report of the cycle.

## Searches not found or unclear

- The walk's composed state: the handoff mentions a state saved in minute 220 that reached a wolf fight. I did not look for it, since I did not run the browser; I used `resolveCombat` directly, as the reach above says.
- `foundation_check.py` errors (13) in other test files: not checked against the base (see Checks).
- `.the-way/task-cycle/change/SKILL.md` names no skill for the walk's browser setup beyond the play skill; I did not find a settled place for screenshots in this slice's read set (`ui_check.md` says the foundation settles it; I did not check where).

## Choices made

- The dodge's condition is `damage === 0`, not a check of „Kontra” or the shield. The sim already records the damage, so the view reads the record and does not recompute the shield rule (`D-144`, `D-498`). Cost if wrong: a dodge that deals damage for another reason would read the health, which is what the paragraph should say anyway.
- The types comment now names the condition (no shield in the second hand, „Kontra” bought) rather than only the branch, since a reader of the field needs it.
