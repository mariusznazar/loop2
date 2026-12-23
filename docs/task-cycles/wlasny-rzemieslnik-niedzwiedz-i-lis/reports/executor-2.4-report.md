# executor-2.4, slice 4 of phase 2: the credits and the texts name the own drawings

- **Status:** done
- **Commit:** 2815d61c `docs: :memo: name the craftsman, the bear and the fox as the game's own drawings` (on 1716f864), not pushed

## Files

| File | + / - |
|---|---|
| `src/browser/view/credits.ts` | 2 / 16 |
| `tests/view/icons.test.mjs` | 22 / 29 |
| `README.md` | 2 / 2 (point 2 of the list and the section on the mage made of parts) |
| `scripts/mage-materials.mjs` | 2 / 2 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 5 / 3 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 5 / 3 |

The skill's section is now „The frames of the mage and of the craftsman”. The foundation entries of rows 1, 2, 5 and 6 already stood in their new form; no foundation file was touched.

## Checks

| Check | Result |
|---|---|
| Test first: the two tables changed, `npm run build`, `node --test --test-concurrency=3 tests/view/icons.test.mjs` | exit 1, 46 pass, 5 fail (the four that count or read the credit lines, and the README assignment) |
| the same after the change | exit 0, 51 pass |
| `node --test --test-concurrency=3 tests/view/icon-credits.test.mjs` | exit 0, 3 pass |
| `node --test --test-concurrency=3 tests/view/drawings-page.test.mjs` (not in the list; its foot reads `PACK_CREDITS`) | exit 0, 11 pass |
| `python -B test_loop2_scene_art_skill.py` (from `tests/agent_workflow`) | OK, 7 tests |
| `diff` of the two copies of the skill | no output, exit 0 |
| the slice's `rg` over `bears,\s+deer\|craftsman-variants\|...` | no line |
| `npx eslint` on the three files | exit 0 |
| `npx prettier --check` on the three files | exit 0 |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the product's gate (the handoff forbids it). No check ran longer than 15 minutes.

## Own-work check

Requirement judged most likely unmet: To do 12 and 14, "the texts tell the truth about what is left". Check: a search of the tracked files (without `.the-way` and `foundations`) for `three\s+packs`, `trzy\s+paczki`, `Niedźwiedź\s+i\s+lis`, `tapatilorenzo`, `CC\s+BY\s+4`, `bear\s+and\s+the\s+fox`, `frame\s+of\s+the\s+mage`, `made\s+of\s+the\s+same\s+parts`. It showed only lines that stay true (the style of the bear and the fox in the styleguide and the skill, the new skill paragraph). Before that, `README.md` still said "three packs" after my first edit, which I corrected; the tests did not catch that count.

## Walk

The change alters what a player sees: the list of authors. Where: Windows 11, headless Chromium through `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:52147`, 1280 x 720 and the phone config 360 x 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Login card list: 59 lines, one pack line (the dust), no line of the bear's pack, `tapatilorenzo` or CC BY 4.0 | read from the page, both layouts | pass |
| Siedziba window „Autorzy grafiki”: the same | read from the page and screenshot, both layouts | pass |
| The icons „Anvil”, „Bear head”, „Fox head” keep their lines | read from the page, both places, both layouts | pass |
| Phone layout with the window open | `phone-measure.js` | no side scroll, no text over its frame; the only small-target entries are page controls lying under the open sheet |
| Side observation | screenshot, 1280 | the „✕” of the window lies over the end of the first visible credit line when the list is scrolled; window code and styles are not in this diff |

What I did not check: the drawings page in a browser (its test passes; it is not a player's screen); the console and the chronicle were not saved (the only console error read was the 401 before sign-in; an earlier start also gave 429 after my own repeated registrations hit the account limit).

Screenshots (pushed to `mariusznazar/screenshots`, branch `loop2/wlasny-rzemieslnik-niedzwiedz-i-lis`; game content only):

- ![the list of authors in Siedziba, 1280 px](https://github.com/mariusznazar/screenshots/blob/72a5423fcf68f229973c510d6158baf23c3e758b/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.4-credits-1280.png?raw=true)
- ![the list of authors, 360 px](https://github.com/mariusznazar/screenshots/blob/72a5423fcf68f229973c510d6158baf23c3e758b/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.4-credits-360.png?raw=true)

## Choices (way rejected; cost if wrong)

- The heading „The mage made of parts” in `README.md` stays and the craftsman is a paragraph's end under it (rejected: renaming the heading, which point 2 cites). Cost: one line.
- In the list of `README.md` the craftsman, the wolf, the bear and the fox stand in one sentence with the mage, since the test reads one sentence group per source.
- The comment over `PACK_CREDITS` says "today the one of the cloud of dust"; what it said of the bear's and fox's frames is removed.
- The skill's paragraph gives both commands in one block (rejected: a second section).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/{SKILL,slice,walkthrough,ui_check}.md`.
- `reports/executor-2.2-report.md` and `executor-2.3-report.md`, which the handoff's notes name.
- D-271, D-539, D-640 by search in `foundations/decisions.md`, to see that the entries already stand.
- `tests/agent_workflow/test_loop2_scene_art_skill.py`, `src/browser/drawings/drawings-foot.tsx`, `src/browser/view/credits-section.tsx` (part): who reads the changed data, and the window's class for the walk.
- `guidelines/styleguide-browser-view.md`, which `AGENTS.md` asks for before a change in `browser-view`: searched for `credit` and „Autorzy” only.
- `.claude/skills/loop2-play/SKILL.md` from line 128, past the range of *Read*: the phone layout and screenshots.
- The vault's `scripts.md` and `git.md`, served by the user's hook.

## Working copies

`.runs/executor-2.4/` (edit and walk scripts, logs, screenshots, the clone of the screenshots repository) and `.playwright-cli/`, both under the task's worktree: removed. Both local starts stopped, browsers closed.

## Other places that state what changed

- Searched: the words of the own-work check above and the slice's `rg`.
- Changed: all in the slice's *Change*.
- Only named, outside *Change*: `src/browser/sim/data/scene.ts` lines 74, 140 and 189-190 still describe the pack's base character and the bear's and fox's pack frames (slice 5).
- No code was taken over.

## Unread material

`guidelines/styleguide-browser-view.md`: only the lines the search printed. `foundations/invariants.md` and `foundations/part_map.md`: the named ranges. Everything else the slice names was read.

## Searches not found or unclear

- The handoff gives the same path twice as "else" for the method file.
