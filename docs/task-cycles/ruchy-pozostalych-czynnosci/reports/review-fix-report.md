PASS 5ddc963d2ec82d74944f48fa63bd939b940e7031

Review of the fix of the Minor findings, range `ec174e92..5ddc963d` (one commit, 6 files), once.

## Findings

- Critical: none.
- Important: none.
- Minor: none.
- Out of scope: none.

## The findings of the findings file

- **M1 — fixed.** `.claude/skills/loop2-scene-art/SKILL.md:261` says "flash at most three times a second"; `guidelines/styleguide-browser-view.md:1870` says „błyskają najwyżej trzy razy na sekundę”. The two movements that broke the old wording keep 1.9 and 1.7 flashes a second. No other tracked file outside `foundations/` states the old wording.
- **M2 — fixed.** `thingsOf` in `tests/view/doing-movements.test.mjs` compares the picture file of a held thing. The probe `reports/review-whole-2-probe-copied-thing.mjs`, „Napraw” holding the hammer and the block of „Wytwórz” under new names, passed 34 of 34 on `ec174e92`; on this head it ends with exit 1, 33 passed and 1 failed. The probe prints no name of the failed test. The fix changes only this test among the two files it runs, and both files pass without the probe's edit.
- **M3 — fixed.** I drew every image of „Zapal” from the built head, on both characters and both sides: the first two images show a slanted branch without a flame, held in the hand, and the third the raised, burning one. The still image is the third, lit. The highest pixel of the third image stays at y=29 for the mage and y=31 for the craftsman; the face is visible in it whole (22 of 22 and 28 of 28 pixels).
- **M4 — fixed.** The comment in `src/browser/sim/data/movements-doings.ts` says "on one knee over the hearth", which is what `KNEELING` is.

What the fix could have broken: the picture is 24 × 23 px, two cells of 12 px, as its row in `things-doings.ts` says; it holds only IHDR, IDAT and IEND. `burningBranch` is used by „Zapal” alone, so the narrower cell and the new grip change no other movement.

## Declined to judge

- Whether a person who has not seen the names still reads „Zapal” as lighting a torch with the new first images. I know the names, so my look is no such reading. The author's earlier look without names was at the former picture.

## Checks run

On a worktree of `5ddc963d`, with its own dependencies and its own build, unless said otherwise:

| Check | Exit |
|---|---|
| `npm ci --no-audit --no-fund` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `doing-movements`, `gathering-movements`, `scene-figure`, `scene-timeline`, `scene-pictures`, `icons`, `drawings-list` in `tests/view/`: 156 passed, 0 failed, 0 skipped | 0 |
| `review-whole-2-probe-copied-thing.mjs`, run twice: the break is caught, inner exit 1; the built files it edits were restored, by hash | 0 |
| `python -B scripts/test.py tests/invariants/test_sprite_file_content.py`: 6 tests | 0 |
| `npx eslint` on the 3 changed `.ts` and `.mjs` files | 0 |
| `npx prettier --check` on the same 3 files | 0 |
| `render-fix.mjs`: every image of the 21 movements; I looked at the sheets with „Zapal”, right and left | ran, exit not recorded |
| `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree: 0 errors, 0 warnings | 0 |
| `git diff --check ec174e92 5ddc963d` | 0 |

The drawing used the build that lay in the reviewed worktree; my own build, made after it, is identical to that one.

Not run: the full `npm test` and `tests/quality` (the handoff forbids the full gate, and the fix's files were linted on their own); the game in a real browser; the other tests of the repository, which the fix does not touch.

## Commands over 15 minutes

None.

## Reaches beyond the dispatch

None. No tracked file changed, no process stopped.

## Working copies

- `.runs/review-whole-2/fix`, a worktree of `5ddc963d`: removed with `git worktree remove --force`, then `git worktree prune`.
- Remainder under `.runs/review-whole-2/`, not tracked: `render.mjs`, `render-fix.mjs`, `probe.mjs`, `index.md`, the drawn sheets `sheet-*.png` and `fix-*.png`, `foundation.txt`, `instructions.txt`.

## Unread material

None of what the fix changes. The sheets without „Zapal” were drawn and not looked at again, since the fix does not change those movements.

## Searches not found or unclear

- "change at most", „zmieniają się najwyżej”, "on both knees" in tracked files outside `foundations/`: no hit, which is what the fix should leave.
- The Polish wording on changes or flashes per second in `foundations/`: no hit.
