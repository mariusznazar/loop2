# Report — slice 22, executor (`make-change`), task `mapy`

**Status:** done

## Commits (branch `task/mapy`, after `098b43e5`)

| Commit | What |
|---|---|
| `032544f2` | the cases of `tests/view/account-screen.test.mjs` that go through Mapy go through the circle of a map, its page and the card „Wyślij na wyprawę”; the `decision:` lines quote today's wording |

`git diff --numstat 098b43e5 HEAD`: `tests/view/account-screen.test.mjs` 232 added / 186 removed. Nothing else.

There is no commit of tests first: the slice changes tests only, and its cases to repair were the ten that failed on the base.

## What changed

- Helpers: `whoOf` gave way to `sendCardOf`, `tileOf` and `tileLineOf`; `startLoopOf` picks the tile, then presses the card's buttons.
- The ten cases that failed on the base go through the new screen; each passes.
- All 27 `decision:` lines the foundation check reported are re-pointed (D-53, D-217, D-243, D-244, D-280, D-287, D-325, D-329, D-330, D-331) or gone with what they held; new lines quote D-329 and D-505.
- Comments and titles of these cases say what they check now.

## Changes to existing expectations, each with its cause

| Case | Before → after | Forced by |
|---|---|---|
| acts of D-207 | „Zatrzymaj” at a character on Mapy → „Zatrzymaj” on the screen Postać (see Choices 1) | D-243, D-244, D-329: the card has no „Zatrzymaj” |
| acts of D-207 | „Wejdź: Ala, mapa Las” → „Wejdź jako Ala →” | D-329, D-53 |
| earning loop | the loop line, „Zatrzymaj” and Ala's disabled „Wejdź” and „Puść w pętlę” on Mapy → Ala's tile „Pętla: Las · …”, no pick, no control of the card naming her; Ola picked, „Wejdź jako Ola →” and her list active | D-329, D-505, D-244 |
| end of a map run | one sentence and an inactive „Wejdź” per character → Ala's tile takes no pick, „Wejdź jako Ola →” inactive with the one sentence under it | D-287, D-329 |
| „Puść w pętlę” | focus on „Zatrzymaj” → focus on the heading of the card; „Wejdź →” inactive and no „Puść” button, in place of the two disabled buttons | D-329 (the card with no pick); the focus: styleguide, line 1468 |
| „Zatrzymaj” stops at once | „Wejdź: Ala” → „Wejdź jako Ala →” | D-329 |
| chest | the block and its list stay → the card, a tile and the list stay (see Choices 2) | D-329: one list, of the picked character |
| reload | the marked row of the list and the name of a character as a link to Postać → the page of Las with a tile per character and no catalog; „Wybierz mapę z listy.” → the circles with no page and no card | D-325, D-329 (the tile is a pick, not a link), D-331 |
| send and „Zakończ” | the button's name only | D-53, D-329 |
| three clicks | the row of the list and „Wejdź” → the circle and „Wejdź jako Ala →”; „Wybierz mapę z listy.” → no page before a pick | D-280, D-325, D-330, D-331 |
| clock tick | the resurrection line with the time to the next return → the tiles' counts; the middle tick (58 min 59 s) now leaves the tiles as they were; a second character, Ola, stands beside Ala so `danger` shows on a tile that takes a pick | D-217, D-505 |

No invariant test changed.

## Checks (command, exit code)

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/account-screen.test.mjs` on the base `098b43e5`, before any change | 1 | 135 tests, 125 pass, 10 fail; `reports/executor-22-red-run.txt` |
| the same after the change (first run, again after the last edit, again after the mutations were restored) | 0 | 135 pass |
| `node node_modules/prettier/bin/prettier.cjs --check tests/view/account-screen.test.mjs`, first run | 1 | the layout of my new lines; then `--write` |
| the same after `--write` | 0 | |
| `node node_modules/eslint/bin/eslint.js tests/view/account-screen.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (27 on the base, all in this file) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |

Not run: the full gate, CI, `task-cycle/gate_times.py` (held back by the handoff); typecheck (no TypeScript changed). No command ran longer than 15 minutes.

## Own-work check

**Requirement most likely unmet:** „each change keeping what the case checks” — a rewritten case that passes whatever the card does.

**Check:** the screen broken for a moment in the worktree, the file run, the source restored with `git checkout`.

| Break | Cases that failed |
|---|---|
| all at once: no sentence of a waiting run; the card keyed by the chest; the tile's line frozen at its first moment; no focus after the loop starts | end of a map run, „Puść w pętlę”, chest, clock tick (4 of 135) |
| every character takes a pick | earning loop, end of a map run, „Puść w pętlę”, chest, clock tick (5 of 135) |

A first attempt at the first break did not compile (`npm test` exit 1, TS18047 in `send-lines.ts`) and ran no case; I rewrote the break. After the restore the file passes whole and `git status` shows no change under `src/`.

Not broken on purpose: the cases of D-207's acts, reload, send and three clicks; they failed on the base and pass on the real flow.

## The walk

None: the slice changes one test file and no behaviour a user sees. No screen changes, so no UI check.

## Choices (the way rejected, the cost if wrong)

1. **The „Zatrzymaj” act of D-207's list moved to the screen Postać** (`#/postac/1`, „Zatrzymaj: Ala”). Rejected: deleting the entry, leaving Siedziba's alone. Cost if wrong: one entry of a table to delete. It keeps the list checking the save from two places that hold the button.
2. **The chest case has a third character, Ela**, so the card still holds a list „Program” after Ola's loop starts (the pick passes to Ela). Rejected: two characters and no list checked. The list assertion holds that the same `select` stays; React keeps that element across a change of pick, so it catches a rebuild of the card, not a redraw of the options.
3. **The „Puść w pętlę” case focuses the second button before the press** (`second.focus()`), as a click in a browser does; `press` of `page-document.mjs` only fires the click, and the screen moves the focus only where the pressed button held it.
4. **The clock case reads the two tiles of the card**, not one. Rejected: Ala alone, whose tile is `text-disabled` at zero uses too, which would drop the `danger` the case checked.

## Other places that state what changed

Searched with `rg -U` over git's files, `.the-way` left out, for phrases of the old titles and for `whoOf`, `startLoopOf`: `reload\s+at\s+#/mapy/forest\s+stays|every\s+character.s\s+„Wejdź”|change\s+of\s+the\s+chest\s+redraws|earning\s+loop\s+shows\s+its\s+line|puts\s+the\s+character\s+into\s+an\s+earning\s+loop|resurrection\s+line\s+of\s+Mapy|through\s+„Mapy”,\s+the\s+row|„Zatrzymaj”\s+at\s+a\s+character|the\s+pick\s+at\s+a\s+character|whoOf\b|startLoopOf\b`. Found: only my own cases, and two cases of other files whose titles share a phrase and speak of Postać (`tests/view/character-screen.test.mjs:510`) and Siedziba (`tests/view/headquarters-screen.test.mjs:1583`), which my change does not alter. Nothing outside the file names a title I changed. In the file, the comments and helper docs that said „Kto idzie” or a „block” are rewritten.

## Reaches beyond the dispatch

- `plan.md:1-92`, the whole table of *Foundation entries* and the note under it, where the *Read* names rows of it.
- `decisions.md`: D-243, D-244, D-287 (rows 19-21 name them; the handoff gave no ranges), D-170 (the comment of a case cites it).
- `task-cycle/change/slice.md` (the method).
- `executor-21-report.md` (its first 150 lines), `executor-20-report.md` (by search).
- `src/browser/view/maps-screen.tsx`, `send-lines.ts`, `maps-phone-bar.tsx`, `controls/react-pick-cell.tsx`, `map-page.tsx:150-224`; search of `character-screen.tsx` for „Zatrzymaj”; `createCharacter` in `sim/game.ts`; `press` in `tests/view/page-document.mjs`; `tests/sim/understanding-fixture.mjs`; search of `foundation_check.py` for how a quotation is matched; `tests/quality/eslint-size-rules.mjs` by search; `foundations/part_map.md` by search.
- `guidelines/styleguide-browser-view.md`: searched for the focus rule; see *Unread material*.

## Unread material

- `tests/view/account-screen.test.mjs` (about 7000 lines): not read whole, though the method asks it of a changed file. Read: every range the slice's *Read* names, lines 150-200, 2196-2470 and 3300-3350 for its helpers, and the places I changed.
- `guidelines/styleguide-browser-view.md`: not named by the slice's *Read*; `AGENTS.md` asks for it before a change of a file of `browser-view`, which holds `tests/view/`. I read only the lines a search showed (1232-1236, 1468).
- `executor-18-report.md`, `executor-19-report.md`: not read (offered by the handoff).
- Everything else the dispatch names: read as named.

## Searches not found or unclear

none

## Working copies

`.runs/executor-22` (logs of the runs and the commit message) was removed. No worktree or clone was made. One log written before that directory existed went to the session's scratch directory and was removed too.
