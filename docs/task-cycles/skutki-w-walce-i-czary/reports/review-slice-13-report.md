PASS 6971acd7ae37aed02ec1cb6d5d0b311fef396b4c

Review of slice 13, range `8d514017..6971acd7` (one commit).

## Findings

Critical: none. Important: none.

### Minor

1. `foundations/decisions.md:11484` (D-290, *Verification*) — the entry says „For the columns of the cells of a pick and the places of „Żar” and „Szron”, which no test holds yet”, with a `complies` and a `violates` example for those places. After this slice `tests/view/spells-pick.test.mjs` holds them (order in „Żywność i walka”, between `gale` and `pressure`), so the clause is out of date for the places; it stays true for the columns. Why it matters: a later reviewer would compare by hand what a test already holds. It is Minor because the binding sentence of D-290 agrees with the code and only the note about verification is stale. The file is outside the slice's *Change*; it fits the foundation stage. Evidence: with the entries `ember` and `frost` swapped in `actions.ts`, `spells-pick` exits 1.
2. Executor's report, *Screenshots* — the three pushed screenshots show the pick (both layouts) and Wiedza (computer). The window of credits, and Wiedza on the phone, are reported as passed in words only, with no picture for the human. No defect of the code: the markup of the credits is held by `icon-credits`, and the layout is unchanged.

### Out of scope

None.

## Trust boundary `assets/icons/**`

- Source: both files, and `whirlwind.svg` as a control, were fetched by me from `github.com/game-icons/icons` at `ICON_SOURCE_COMMIT` (`82d948812bfe3f269ef8f731dcdb07b08160edc4`), folder `lorc/`. Removing the background path `M0 0h512v512H0z` and turning `#fff` into `#f4f4f5` gives all three committed files byte for byte. The statement of `credits.ts` on the source commit and the change „zmienione (bez tła, jasny kolor)” are therefore true.
- Content: one `svg` element with one `path`, the attributes `xmlns`, `viewBox`, `fill`, `d`. No script, handler, reference, declaration or processing instruction.
- Licence, author, title: the pages on game-icons.net give "Burning embers icon" and "Frozen orb icon", by Lorc, CC BY 3.0. The credits agree.
- The plan says "fetched from its page", the executor took the source repository. This is the way of the game's other icons of this kind, `whirlwind.svg` included, and the way the comment of `credits.ts` describes. No finding.

## Against the task, foundation and guidelines

- Point 2 of *To do*, icons and pick: icon names, titles, credits, the lists in the four tests, the places after „Zawierucha”, prices 15 and 25 — met.
- D-27, D-290 (binding sentence), D-291, D-363, D-486, `icon-file-content`, `icon-credits`: the code agrees.
- The changed expectations of tests have their source in D-290 and the task. No weakened check, no product code made for a test, no reserved choice, no screenshot in the range.
- No invariant test's logic changed; `tests/view/icon-credits.test.mjs`, which holds `icon-credits`, gained two rows in each of its hand-written tables.
- Own-work check of the executor (preparation compared with `whirlwind.svg`, page headings read) fits the weakest place and would catch it. The walk's cases follow the slice's goal, and the unchecked ones carry reasons.
- The three screenshots were opened: each icon is distinct and legible, the cells stand in the order given with price and description, in one column on the phone. „Ucisk” is absent from the computer screenshot and present, greyed, on the phone one.

## Declined to judge

- Missing facts `game-icons-burning-embers-title`, `game-icons-frozen-orb-title` and their place in *Rests on* of `icon-credits` — assigned by the plan to the foundation stage (rows 22, 23). They must be in the branch before the whole-change review: the header of `icon-credits.test.mjs` says its titles are those the facts quote.
- Red tests with stale pick lists — `pressure-pick` (1), `rule-pick-view` (1), `rule-picks` (1), `program-editor` (2) — and the old quotation of D-290 in `pressure-pick.test.mjs:74`, `repair-pick.test.mjs:75` and `:139` — assigned to slice 12. I ran them; the failure lines I read, in `program-editor`, are only the added `ember`/`frost` and their labels, and „every program the editor builds passes setProgram” stops at its hand-written list of action kinds, not at a refused program.
- `craftsman-first-maps` with no citing test (`foundations/invariants.md:1551`) — another task's entry, no file of this slice.

## Checks

In the reviewed worktree:

| Command | Result |
|---|---|
| `npm test -- tests/view/icon-credits.test.mjs` | exit 0, 3/3 |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 51/51 |
| `npm test -- tests/sim/spells-data.test.mjs` | exit 0, 15/15 |
| `npm test -- tests/view/spells-pick.test.mjs` | exit 0, 10/10 |
| `npm test -- tests/invariants/test_icon_file_content.py` | exit 0, 2 tests |
| `npm test -- tests/view/repair-pick.test.mjs` | exit 0, 5/5 |
| `npm test -- tests/view/{pressure-pick,rule-pick-view,rule-picks,program-editor}.test.mjs`, one by one | exit 1 each, 1/1/1/2 failures, see *Declined to judge* |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the 4 errors the executor named, none in a file of the slice |

Probes in a working copy, each change reverted after its run; all red as they should be:

| Change | Test | Result |
|---|---|---|
| credit of `burning-embers` removed (`credits.ts:267-271`) | `icon-credits` | exit 1 |
| page of `frozen-orb` under `delapouite/` | `icon-credits` | exit 1 |
| `frost` back to `icon: "whirlwind"` | `icons`, `spells-pick`, `spells-data` | exit 1 each |
| `#f4f4f5` → `#ffffff` in `frozen-orb.svg` | `icons` | exit 1 |
| `onload="x()"` on the path of `burning-embers.svg` | `test_icon_file_content.py` | exit 1 |
| `ember` and `frost` swapped in `actions.ts` | `spells-pick` | exit 1 |

The first two probes close a gap of the executor's report, whose `icon-credits` run was never red.

Not run: my own walk in a browser (the executor's screenshots and the tests were enough for a change of data); the full suite and `progression` (the cycle's own). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-290, D-363 and D-486 whole — the order, price and descriptions of the pick; the start of D-291 — the icon of an action.
- `src/browser/view/credits.ts:1-45` — what the constants and the source commit claim.
- `tests/view/program-editor.test.mjs:840-868` — why its second test is red.
- The pages and source files of the three icons on game-icons.net and GitHub; the three screenshots.
- Search repeated: `whirlwind`, `burning-embers`, `frozen-orb`, „Zawierucha”, „Ucisk” over the repository; the places found are those the executor lists.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-slice-13/` with the worktree `probe` (of 6971acd7), downloads and outputs: removed, `git worktree prune` run. One text copy of the styleguide passages stood in the shell's `/tmp` for a moment, against the rule on working copies; removed.

## Unread material

- `.claude/skills/loop2-play/SKILL.md` — only searched for its rules on screenshots, since I made no walk.
- `guidelines/coding-browser-module.md` — read without the rows of its file table marked `copy`.
- `guidelines/testing.md:155-196` — outside the range named, seen in passing.
- `task.md` — lines 1-60 read, the named 39-44 among them.

## Searches not found or unclear

none
