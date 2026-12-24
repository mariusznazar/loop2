PASS d82299d268adc846305693c66693697c6f3831e3

Review of correction 1, range `0232e292..d82299d2`. No Critical and no Important finding. Five Minor findings, none blocking. No variant is ranked or recommended here.

## Critical

None.

## Important

None.

## Minor

1. **Two comments still state the rule the correction removed.** `src/browser/sim/data/movements-branches.ts:3` says the plays "give each action its own (D-720)", also of its three actions outside a fight, and `src/browser/sim/data/movements-gathering.ts:2-3` says "gives each resource its own (D-364)". D-720 now lets both share movements. The sister header in `movements-doings.ts` was corrected, these two were not, and the author's report says no old statement was left. Consequence: whoever adds an action there may draw a movement nobody asks for. Minor, because the sentences still describe today's data truly and no test or code follows them. Evidence: `git grep -niE "each (resource|action) (has|its)" -- src`.
2. **A broken sentence in D-720, *Verification*.** `foundations/decisions.md:14954`: "…whatever is put on. at „Idź” and „Idź — ognisko” the ordinary step with empty hands; …". The new items were appended after the full stop that closed the list, with a small letter. A semicolon in place of the full stop mends it. The meaning can still be read.
3. **The exception of D-601 has no example of its breach.** The new binding sentence says the forests `a`, `b` and `c` stay. The changed *violates* example only excuses them from the ban on kept variants; none says that removing them, or putting one on Las, is a breach. Not Important under WAY-419: the *Verification* says that what no test holds is compared by an agent, and the older example on variants removed without the human's word reaches the removal in part.
4. **The test of `sprite-credits` holds less of the invariant than before.** `tests/view/icons.test.mjs`, "each pack with a file in assets/sprites whose licence asks for a credit…", accepts any line with the pack's title; the invariant also asks for the author, the page and the licence with links and the change made. The removed test held those for the dust. Nothing is uncovered today, since no pack in the game asks for a credit and D-271 admits no further pack; it would matter only if that changed.
5. **The styleguide was edited by hand, without `the-way-maintain-styleguide`,** which `AGENTS.md` names for that work. I compared the three changed passages (lines 875-876, 1896, 1897) with D-271, D-720 and the code: they agree, and each rule keeps its reason. The class `drawings-foot` in `src/browser/drawings/drawings-foot.tsx:35` now has no style rule left and could go.

## The human's remarks

| Remark | Made? | Evidence |
|---|---|---|
| 1. sticks 1 | made | git blob of `sticks.png` is that of `things/stick/1/picture.png` at the base (`4a37a414`) |
| 2. bush 1 | made | the same, `6ef30f05` |
| 3. moss 3 | made | the same, `dc34f226`; its place moved by one pixel so the centre stays |
| 4. dust 3 | made | the same, `6adab232`; 7 frames, as its `variant.json` gave |
| 5. campfire 1 | made | full `42ddc723`, low `b11dc654`, both those of `campfire/1` |
| 6. campfire also in Siedziba and the tutorial | made | the band and the window take `SCENE_FIRE`, whose file was replaced; read in the code, not looked at by me |
| 7. maps not looked at, let through | nothing to make | |
| 8. movements may repeat | made | see below |
| 8. ordinary step for „Idź” and „Idź — ognisko” | made | seen in the browser: running sheet at the right edge, empty hands; basket and brushwood gone from data, files, README and tests |
| 9. three variants each of fibre and herb on the page beside the present ones | made | the page shows „obecny”, 1, 2, 3 for both, no gap; nothing in the author's report ranks one |
| forests a, b, c kept, Las keeps its forest | made | `landscapes/forest/a`, `b`, `c` untouched; no forest picture in the diff |
| only Mariusz chooses the drawings | kept | |

**The orchestrator's choice on point 8:** it fits the remark. The words ask that the character goes to the particular object, so the own prop picture of each resource serves the requirement that stays. PR 252 and PR 257, which the remark names, are those of gathering and of the other actions, not of the fight, so the fight and creature rules stand. That is my judgement, not the human's approval.

I checked that the relaxation is neither too small nor too large by breaking the built game: two resources sharing a movement, and an action repeating the movement of another, pass; an action that merely bends, a walk that stands at the edge, and moss gathered at the place of the sticks fail. The uniqueness of a fight's movements against every other doing is still held by `tests/view/fight-coverage.test.mjs`, so what the two trimmed tests dropped of it is not lost.

**Part two of the task (items 6 to 11):** variants of the five things gone, replaced files gone, the pack Smoke & Fire gone from credits, README, facts, part map and D-271, the fact `cc-by-3-adaptation-credit` kept, comments and both skill copies updated and identical. The test of the small flame checks the new colours and that a removed flame pixel shows what stands behind it. That the request carries the human's dated words is the orchestrator's to do.

**Changed invariant tests:** `action-coverage`, `doing-movements`, `gathering-movements` (`scene-picture-coverage`) and `icons` (`sprite-credits`). Each change follows from the changed rule.

**Author's claims that were inexact:** the sizes of three variants. The files are fibre 3: 20 x 17, herb 1: 18 x 20, herb 3: 18 x 21; the report gives 20 x 16, 18 x 19, 16 x 21. If the request quotes sizes, take them from the files.

**Walk of the author:** its judgement that the change alters what the player sees is right, its cases follow from the remarks and the task, and each unchecked case is named. No screenshot file is in the range.

**Trust boundary (picture files and variants):** the pictures in the range hold only `IHDR`, `IDAT`, `IEND`, with no bytes left over. The reader of variants, given crafted input under `things/fiber/1`, refused all ten: a text chunk, bytes after the end, markup named `.png`, oversized pixel data, a stray script, an unknown thing, a label with markup, frames that do not divide the width, frames given as text, and a `__proto__` key.

**Reserved choice:** none taken. **Irreversible operation:** none.

## Declined to judge

- The campfire of Pixel Crawler behind the login card (`login-backdrop.png`): out of scope. Q3 a) lists the scene, the band and the tutorial window, and D-271 says that picture stays. The author names it for the human.
- The dust at the bush, for part of its time behind the mage: the place of the bush, the mage and the cloud is as before the change.
- Which variant looks better or less fairy-tale-like: the human's choice alone.

## Checks

Run in a worktree of `d82299d2`, unless said.

| Check | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` and `node scripts/build.mjs --check` | 0, 0 | |
| `node --test --test-concurrency=2 tests/invariants/*.test.mjs tests/view/*.test.mjs` | not read | 4018 pass, 0 fail |
| the same over the scene, drawings, credits and movement tests with `tests/drawing*` and `tests/scene-stills` | not read | 436 pass, 0 fail |
| `node --test tests/browser/credits-window.test.mjs` | not read | 2 pass, 0 fail |
| `npx eslint src/browser tests/view` | 0 | |
| `npx prettier --check` on the changed code files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | not read | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | not read | 0 errors, 0 warnings |
| `correction-review-probe/break.py` | 0 | six changes of the built game, results above; the sixth, dust said to have eight frames, fails two tests |
| `correction-review-probe/hostile.mjs` | 0 | ten refused, the clean copy accepted |
| `correction-review-probe/page.mjs` (page of drawings, 1440 px) | 0 | four cells for each of the two things, no gap, no sideways scroll, no console message, foot with the licence link alone |
| `correction-review-probe/sheet.mjs` | 0 | old and new pictures enlarged side by side: none of the new ones is a recolouring or a cut of the old |
| the author's `zz-look.mjs`, set `acts`, phone width, headless Chromium with the graphics card | passed | looked at six of its eleven actions: moss, berries, „Wytwórz”, „Zasil” at the low flame, „Idź”, „Idź — ognisko” |

"Not read" means the output went through a filter, so I have the counts and not the exit code. Two first runs of `zz-look.mjs` stopped at a case I had added, „Wędruj” with no tile to step to, a state the game does not make; with the tile it passed. One run before the last failed to start on a browser channel that is not installed here.

Not run: the full `npm test` (left to CI), `tests/quality`, `tests/sim`, the server's tests, and `lost-answer`, `screen-acts` and `screen-layout` of `tests/browser`. Not looked at by me: Siedziba, the tutorial window, the night maps, the dust in motion; for these there is the author's report alone.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/scene-movement.ts`, part of `scene-timeline.ts`, `tests/view/fight-coverage.test.mjs`, `fight-kinds.mjs`, `scene-props.test.mjs`: to see what still holds after the uniqueness went.
- D-271, D-364, D-373, D-601, D-720 and the invariants `sprite-credits` and `scene-picture-coverage`: the entries the change writes.
- The comment that D-720 names as its origin: it is the human's choice as the remarks file holds it.

## Working copies

All stood in `.runs/correction-review/`: the worktree `wt`, with a link to the dependencies and a changed `tests/browser/local-game.mjs`, and the enlarged pictures and screenshots. The link was removed first, then the worktree, then the directory; nothing remains. The reviewed worktree is clean. The probes are kept in `reports/correction-review-probe/`; they ran from the root of the scratch worktree, `sheet.mjs` from that of the reviewed one.

## Unread material

- `guidelines/testing.md`: lines 109-156 (inputs, changing a test, behaviour) and the good and bad examples from line 95 to 470; the change of the tests follows from a changed requirement, as the rule asks.
- `guidelines/coding-browser-module.md`: its first 200 lines, and the names and the good and bad examples of the later rules.
- `guidelines/styleguide-browser-view.md`: lines 845-900 and 1866-1940, and a search for credits, packs, dust and campfire in the rest.
- `guidelines/coding-content-data.md`: whole, long lines cut.
- `guidelines/coding.md`: whole but for long lines cut. The change keeps its rules on comments, format and size; finding 1 aside, no departure seen.
- The skill `loop2-scene-art`: the changed passages alone. D-389 and D-415: not opened whole.
- No index of the decisions was written with the script; I went by the entries the diff changes and by searches.

## Searches not found or unclear

None.
