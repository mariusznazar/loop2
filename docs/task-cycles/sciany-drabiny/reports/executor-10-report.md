# Report — executor of Slice 10 (task cycle `sciany-drabiny`)

**Status:** done

**Note:** The hand-built gears of the balance and simulation tests now hold the ninth slot `back` (D-456), the comments that count the slots say nine, and the three made-up map runs (`tests/sim/actions.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/tree-entry.test.mjs`) gain an empty gear from `newGear()`. No expectation, case name or `decision:` line changed, and no case failed for another reason.

**Commits (on branch `task/sciany-drabiny`, not pushed):**
- `03b971fc` — test: the hand-built gears hold the ninth slot back, the made-up map runs hold an empty gear, and the comments count nine slots (D-456)

**Base:** `4c099b1a4da6565229d208e52ffab8330e0fb0b7`. The worktree is clean after the commit. `.the-way` is pinned at `0e88493bb5d2ccc316b49d25033cb8b2d460988d`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/balance/gear.test.mjs` | 1 | 0 |
| `tests/balance/loop.test.mjs` | 1 | 0 |
| `tests/sim/actions.test.mjs` | 7 | 2 |
| `tests/sim/fox.test.mjs` | 6 | 1 |
| `tests/sim/sense-renew.test.mjs` | 1 | 0 |
| `tests/sim/skills.test.mjs` | 1 | 0 |
| `tests/sim/team.test.mjs` | 1 | 0 |
| `tests/sim/tree-entry.test.mjs` | 6 | 1 |
| `tests/sim/weapon-wear-runs.test.mjs` | 4 | 2 |
| `tests/sim/weapon-wear.test.mjs` | 2 | 1 |
| **Total** | **30** | **7** |

What changed, by kind:
- Full gear literals and gear slot lists gained `back` (`back: null`, or `"back"` in the list of empty slots): `balance/gear.test.mjs` (`EMPTY_SLOTS`), `balance/loop.test.mjs` (the full-gear expectation at about line 226), `sim/sense-renew.test.mjs` (`EMPTY_GEAR`), `sim/skills.test.mjs` (the hand-built gear of the shortening case), `sim/team.test.mjs` (`EMPTY_GEAR`), `sim/weapon-wear.test.mjs` (`EMPTY_GEAR`), `sim/weapon-wear-runs.test.mjs` (`NO_GEAR_PIECES` and `EMPTY_GEAR`).
- Comments that counted the slots: `sim/weapon-wear.test.mjs` and `sim/weapon-wear-runs.test.mjs` said "the eight slots of the data" and now say "the nine slots of the data". No other comment in the ten files counted slots.
- Made-up map runs: `sim/actions.test.mjs` (`minuteRun` in the case "„Napraw” enters the Understanding…"), `sim/fox.test.mjs` (`minuteRun`), `sim/tree-entry.test.mjs` (`run`). Each gained `gear: newGear()`, imported from `../../dist/browser/sim/character.js`. Each literal was reformatted to several lines because the one-line form passed the print width.
- `actions.test.mjs` already had `back` in its `EMPTY_GEAR` from the previous slice, and the case at about line 930 uses the same `minuteRun`, so only the made-up run needed the gear.

Partial gear objects (`{ mainHand: "stick", pocket1: "bandage" }` and similar) were left alone, as the previous slice left them. They are not full gears.

## Own-work check (section 3 of `change/SKILL.md`)

- **Requirement most likely not met:** every full gear a test writes by hand holds `back`, and each made-up map run that reads a full backpack gains an empty gear, with nothing else changed. The risk was a missed literal, or a fixture that the engine now reads through `character.gear.back` (`backpackCap` in `src/browser/sim/character.ts`) and that still lacks the gear.
- **Check 1:** `rg -U "eight\s+slots"` over the seven files of the plan's rg check. It found nothing (exit 1, the expected result). The rg check was run on the seven files named in *Checks*; the three made-up-run files have no such phrase.
- **Check 2:** a search of the ten changed files for `pocket3` lines without a `back` on the same or the next line, which left only partial literals and the files' own lists of other slots. Every full gear literal in the ten files now holds `back`.
- **Check 3:** the focused runs of all ten files, each with exit 0 and zero failing cases (see the checks below). The engine's own output is what the `deepEqual` assertions in `balance/gear.test.mjs` and `balance/loop.test.mjs` compare against, so a missing `back` on the engine side would have failed them. No break was introduced on purpose to confirm this, so that part is not verified by mutation.
- **Diff review:** every hunk is an added `back` line, an added `gear: newGear()` line, an added import line, a reformatted one-line object, or a comment's word, `eight` to `nine`. No expectation, `assert` argument, case name or `decision:` line changed.

## Checks

Each check was run in the worktree `the task's worktree` with `npm test -- <file>`. Logs are in `.runs\executor-10\` (git-ignored).

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/sense-renew.test.mjs` | 0 | 13 tests, 13 pass, 0 fail |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 27 tests, 27 pass, 0 fail |
| `npm test -- tests/sim/team.test.mjs` | 0 | 27 tests, 27 pass, 0 fail |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 | 9 tests, 9 pass, 0 fail |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 tests, 12 pass, 0 fail |
| `npm test -- tests/balance/gear.test.mjs` | 0 | 8 tests, 8 pass, 0 fail |
| `npm test -- tests/balance/loop.test.mjs` | 0 | 9 tests, 9 pass, 0 fail |
| `rg -U "eight\s+slots" tests/sim/sense-renew.test.mjs tests/sim/skills.test.mjs tests/sim/team.test.mjs tests/sim/weapon-wear-runs.test.mjs tests/sim/weapon-wear.test.mjs tests/balance/gear.test.mjs tests/balance/loop.test.mjs` | 1 | no match, which is the expected "finding nothing" |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35 tests, 35 pass, 0 fail |
| `npm test -- tests/sim/fox.test.mjs` | 0 | 4 tests, 4 pass, 0 fail |
| `npm test -- tests/sim/tree-entry.test.mjs` | 0 | 5 tests, 5 pass, 0 fail |

The runs were sequential, in one background batch. I did not time each run, but none ran unfinished, and none approached the 15-minute line for a long check.

Not run: the full gate (`npm test` with no file), as the handoff forbids. `foundation_check.py` was not run, because none of the slice's *Checks* names it and the slice writes no foundation entry or decision line.

## Working copies

None made. The only directory used is `.runs/executor-10/`, which holds the logs of the checks above and is git-ignored. No worktree or clone was created, so nothing needed removal.

## Other places that state what changed

Searched for `eight slots`, `the eight`, `eight of the data`, `osiem`, `8 slots` across the repository, excluding `.the-way`, `.runs`, `node_modules` and `dist`. My change alters what these places say only in the test files of my *Change*, where the count is now nine. The following places outside my *Change* still state an eight-slot count or an eight-tile layout. I did not change them, because the slice does not name them and the orchestrator has not sent me back to them. They are for the orchestrator to route.

- `src/browser/view/character-gear.tsx:4` — doc comment: "with the tiles of the eight slots of its gear around it". This is product source, and it looks stale against D-456.
- `tests/view/character-gear.test.mjs:1` — header comment: "The tiles of the eight slots of the gear in the section „Wyposażenie” of the screen Postać (D-454, …)". This is a test file outside my *Change*.
- `guidelines/styleguide-browser-view.md:1279` — "Kafelki miejsc (D-461, D-454): osiem, każdy kwadratem" and line 1299 ("najwyżej jeden z ośmiu"). The styleguide is a guideline file, not part of my *Change*.
- `guidelines/styleguide-browser-view.md:1232` — "pośrodku ośmiu kwadratowych kafelków". The same guideline, another line.

Places that state eight for a historical version are correct and stay as they are: `tests/sim/saved-game.test.mjs:1049` (versions 11 to 18), `:1523` (pieces of versions 14 to 18) and `:2690` (version 18 document). `tests/sim/saved-game.test.mjs:2066` already says "the eight slots of `EMPTY_GEAR` and „Plecy”, the ninth", which is consistent.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — not read. The change alters tests only and no screen or behaviour a user sees, so section 3 does not call for them.
- Full `guidelines/coding.md` and `guidelines/testing.md` — both read whole (testing.md in three parts, because of the read cap).
- The base commit `4c099b1a` and `9875ab65` — read as diffs (the previous slice's pattern), not as whole files.
- `src/browser/sim/data/gear.ts` — read whole.
- `foundations/decisions.md:13677-13697` (D-456) — read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` — read whole.

**Reaches beyond the dispatch (section 1):**
- `src/browser/sim/character.ts` lines 30–50 — to confirm that `newGear()` is exported and that `backpackCap` reads `character.gear.back`. Reason: the made-up runs needed a gear and the fixture's shape had to match the engine's.
- `git show 4c099b1a` — to take the pattern of the previous slice. Reason: the handoff says the slot is added in the same form.
- A search for `newGear` and `character.gear` in `src/browser/sim` — to find the constructor and the reads. Reason: as above.

## Searches not found or unclear

- None that failed. The search for other statements of the eight-slot count found places outside my *Change*, which are listed above under "Other places that state what changed".

## Defects

None observed in the code I touched. The stale comments and the eight-tile statements listed above are not defects I corrected, and the orchestrator decides whether they go to a later slice.
