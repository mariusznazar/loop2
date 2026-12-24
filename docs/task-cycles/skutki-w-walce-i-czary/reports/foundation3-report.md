# Report — Foundation entries, stage 3 (rows 22 and 23)

## Status: done

Commit `fa0f1c33` on top of `6971acd7`, in the worktree `.runs/worktrees/skutki-w-walce-i-czary-s13`; the tree is clean. Files: `foundations/environment_facts.md`, `foundations/invariants.md`.

## Entries

### Foundation entries, row 22 — `game-icons-burning-embers-title` (new environment fact) — mark: row 22
- EN: The page of Lorc's icon `burning-embers` on game-icons.net names the icon "Burning embers icon".
- PL: Strona ikony `burning-embers` autora Lorc na game-icons.net nazywa ją „Burning embers icon”.
- Source: https://game-icons.net/1x1/lorc/burning-embers.html, archived 20260621235751; heading read 2026-12-23 on the page and in the archived copy.

### Foundation entries, row 22 — `game-icons-frozen-orb-title` (new environment fact) — mark: row 22
- EN: The page of Lorc's icon `frozen-orb` on game-icons.net names the icon "Frozen orb icon".
- PL: Strona ikony `frozen-orb` autora Lorc na game-icons.net nazywa ją „Frozen orb icon”.
- Source: https://game-icons.net/1x1/lorc/frozen-orb.html, archived 20260924202133; heading read 2026-12-23 on the page and in the archived copy.

### Foundation entries, row 23 — invariant `icon-credits` (changed, *Rests on* alone) — mark: row 23
- EN: The invariant that the credits name each icon file's title, author, page, licence and change now also rests on the two title facts above; its sentence is unchanged.
- PL: Niezmiennik o podziękowaniach dla każdej ikony opiera się teraz także na dwóch nowych faktach o tytułach; jego zdanie się nie zmienia.
- Check: `tests/view/icon-credits.test.mjs`.

## Checks

- `npm test -- tests/view/icon-credits.test.mjs`: 3 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: 4 errors, none from these files — three D-290 quotations (`tests/view/pressure-pick.test.mjs:74`, `tests/view/repair-pick.test.mjs:75` and `:139`) and `craftsman-first-maps` with no citing test.
- Not run: the full `npm test`.

## Places outside my files that state what changed

None to change for rows 22 and 23: the icon files, `src/browser/view/credits.ts` and the test's rows came with slice 13. `D-27` *Verification* already names `icon-credits` and needs no change.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-s13/.runs/foundation3/` (downloaded pages, edit script) — removed.

## Searches not found or unclear

None.
