# Report: executor of slice 16

**Status:** done

## Commit and files

`50a6cf632` feat(browser-view): :sparkles: show a waiting character as one at the camp (added / removed):

- `src/browser/view/character-status.ts` 12 / 9 - `inCamp` takes a waiting loop as at the camp; `statusLine` asks it first
- `src/browser/view/camp-picture.ts` 2 / 10 - its own `atCamp` removed, uses `inCamp`
- `src/browser/view/send-lines.ts` 4 / 3 - `takesPick` is "no loop and at the camp"
- `src/browser/view/tutorial-tracker.ts` 5 / 5 - the step of Postac asks `takesPick`
- `src/browser/view/team-cards.tsx` 10 / 4 - a waiting card holds the loop line with „Zatrzymaj” and under them the camp line
- `src/browser/view/character-screen.tsx` 3 / 2 - comments only; the dot and the link already follow `inCamp` and the loop
- `tests/view/waiting-character.test.mjs` 175 / 0 (new)

The foot of the card needed no code: it already returns nothing for a character with a loop.

## Checks

- Test written first, `npm run build && node --test tests/view/waiting-character.test.mjs` on the unchanged sources: 3 of 3 failed on assertions (`expected true, got false`; twice `expected false, got true`). Exit code not read, output was piped.
- After the source change the two screen cases still failed on `hints.standing()`: the windows of a knowing game (`cookWindow`, `skillsWindow`) stood. The setup now counts every hint of kind `window` as shown, so a window cannot hide a step.
- Mutation check: `takesPick` returning `inCamp` alone - 3 of 3 failed; restored.
- `npm run build` then `node --test --test-concurrency=2` on the seven files of the slice's *Checks*: 158 pass, 0 fail, exit 0 (final tree).
- Before the last comment-only edit, the same plus `camp-lines`, `page-earning-loops`, `tutorial-character`, `tutorial-maps-catalogue`: 179 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0 (first run on the new test: 3 errors, quotations not starting a sentence of D-329, D-389, D-447; fixed).
- `npx eslint` and `npx prettier --check` on `src/browser/view` and the new test: clean.
- Not run: `npm test`, `tests/quality` (handoff).

## Own-work check

Most likely unmet: "the tutorial does not take it for a character that can be sent" on all three screens. Held by the test (Siedziba, Postac, Mapy) and seen to fail under the mutation above. D-447's *Verification* says no test holds how a waiting character looks or that no step of D-520 stands at it; this test now does. D-389's *Verification* says no test checks the place of a waiting character in the band; the test now does. Both fields are left for the return step.

## Walk

System: Windows 11, Chromium of `playwright-cli` 0.1.22, headless, local start `https://127.0.0.1:51942`, made-up account, state composed by the simulation: Ala waits for a stick and makes a rope, Bela is free, Celina walks a loop. Layouts: 1280 x 720 without touch; 360 x 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Picture of Siedziba holds the waiting character, not the walking one | screen, both layouts | ok: two figures by the fire (Ala, Bela) |
| Card of Ala: no green frame, dot not green, loop line, „Zatrzymaj”, camp line, no „Wybierz mapę →” | computed styles and text, both layouts | ok |
| Postac of Ala: dot not green, „Pętla: Las · czeka na komplet”, „Zatrzymaj”, no „Wybierz mapę →” | computed style and text, both layouts | ok |
| Map page: tile of Ala dimmed, not the first pick, takes no pick | screen and click, 1280; text of the tiles, 360 | ok (`greyed`, `aria-disabled`, Bela picked) |
| Phone layout: no side scroll, no text over its frame, no small touch target on Siedziba and Postac | `phone-measure.js` | ok |
| „Zatrzymaj” on the waiting card | tap, 360 | ok: „W obozie · robi: sznury”, „Pętla zatrzymana …”, „Wybierz mapę →” |
| Side observation | - | see below |

What I did not check: the tutorial steps in the browser (the composed state marks every hint as shown; the test holds them); Firefox, Edge, a real phone; the tap on a dimmed tile at 360.

No screenshot is shown to the human, so none was pushed; I inspected them and removed them.

Left to later slices, seen on the walk:

- Postac of a waiting character has no camp line, though D-447 puts it on both cards: Slice 18 (its goal names that line).
- Postac still says „Postać jest w pętli. Zmiana działa od następnego przejścia.” on the gear tab: Slice 18.
- The report after an absence says „Bez ciebie 2 pętle chodziły bez przeszkód.” for one walking and one waiting loop (phone session), and the waiting card shows only „1 min”: Slice 19.

## Choices

- Order on the waiting card: loop line, „Zatrzymaj”, then the camp line as a paragraph of its own, not indented beside the dot. Rejected: both paragraphs in the dot's row (they would stand side by side), or a new column wrapper with a rule in `headquarters.css`, outside *Change*; Slice 17 lays these lines out. Cost if wrong: a move of one line in Slice 17.
- `takesPick` answers "can be sent" for the tutorial too, rather than a new function. Cost if wrong: none seen.

## Other places that state what changed

Searched with `git ls-files | xargs rg` (without `.the-way` and `tests/view`): „Wybierz mapę”, „at the camp is”, „in the camp”, „the camp is”, „not in the camp”, „character(s) at the camp”, and `atCamp|inCamp|\.loops` in `src/browser/view`.

- Changed: comments in `character-status.ts`, `send-lines.ts`, `tutorial-tracker.ts`, `team-cards.tsx`, `character-screen.tsx` (all in *Change*).
- Named only, outside *Change*: `src/browser/view/headquarters.tsx` header comment, lines 16-21 ("„Wybierz mapę →” on the card of a character in the camp" and "on the card of the first character at the camp") - a waiting character is at the camp and has none; it should say "a character that can be sent".
- Repeat merged: `atCamp` of `camp-picture.ts` into `inCamp`.
- Repeat named only, outside *Change*: the local `away` inside `atCamp` of `src/browser/sim/waited-things.ts` (from about line 41) answers the same question as `inCamp`, negated. The view may import the simulation and not the other way, so one function would stand in `src/browser/sim/` (for instance beside `runOfLoop`) and both would use it.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`, as the method gives.
- Foundation entries D-447, D-389, D-520, D-244, D-1015 and glossary „at the camp”, to quote them and to settle the order of the lines.
- `.claude/skills/loop2-play/SKILL.md` "Compose a game state", "Show a screenshot to the human" and `compose-state.mjs`, for the walk.
- `src/browser/headquarters.css` and `character-screen.css` (rules of the dot and frame), `headquarters.tsx` (`drawnOf`, which already redraws on the camp line of a waiting character), `waited-things.ts`, `hints.ts` (`HINTS`, `WINDOW_KIND`), and the harness of `tutorial-headquarters.test.mjs`.

## Working copies

`.runs/executor-16/` (edit scripts, compose script, state, screenshots) and `.playwright-cli/` in the worktree: removed. Browser session closed, local start stopped with `npm run local:stop`.

## Unread material

The guideline files were read whole. `foundations/part_map.md` was read for browser-view only, as the range gives. `loop2-play/SKILL.md` lines 31-141: read. The task's lines 51-54 and Foundation entries rows: read in the ranges printed.

## Searches not found or unclear

none
