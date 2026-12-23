# Executor report — slice 18 (the skill and the README tell how to use the page)

**Status:** done with concerns (the concerns are in "Choices and concerns" below; none blocks the slice)

## Commits

- `a3dfce2f` — docs: :memo: tell how to add variants and open the drawings page in the scene-art skill and the README
- `2f25e091` — docs: :memo: name variant.json in the scene-art skill as a file, not a path (fixes two warnings of `check_instructions.py` that the first commit raised: the backticked name counted as a dead path)

Author address of both: `the address of the branch history`, the address the branch's history uses (47 of the commits since the base).

## Files changed

| File | Added | Removed |
|---|---|---|
| `.claude/skills/loop2-scene-art/SKILL.md` | 59 | 0 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 59 | 0 |
| `README.md` | 2 | 1 |

The two SKILL.md copies are byte-identical (`cmp` after each copy; the scene-art test checks it too). Every edit was made under ``; the main checkout was not touched.

## What the skill now says (section "Variants of a drawing", before "The still picture of the forest")

- The place `assets/sprite-variants/<kind>/<identifier>/<label>/`, the four kinds, the identifiers `campfire` and `dust`, and that a prop keyed `campfire` or `dust` stops the build.
- The label: shown word for word, never renamed, a removed label not given again while the choice is open; past labels are found with `git log --all --oneline -- assets/sprite-variants/` and `git log --diff-filter=D --name-only -- assets/sprite-variants/`.
- One PNG per part by key; campfire `full.png` and `low.png`; `picture.png` for props and dust; a landscape's trees one file per tree key.
- `variant.json` with at most two keys, `frames` and `sink`, with an example; the frame width rule; `sink` for creatures only, 0 when left out.
- A missing file is a gap: the page shows the label with "Brakuje:" and the missing file names in place of the drawing, never the present drawing; the rest of the page works; campfire extinguished is a gap exactly when `full.png` is missing; a landscape is a gap as a whole while one tree is missing. An unreadable file, an unknown name or any other file stops the build and names it.
- `npm run drawings` opens the page, Ctrl+C stops it, `npm run drawings -- --build-only` only builds; nothing `npm run build` writes holds the page or a variant.
- After the choice, the change that brings the chosen drawing removes the other variants in the same change; until the choice all stay, including when more are asked for; with "none convinces", the present drawing stays and the variants go once Mariusz says he wants none.
- A copy for the lab only when Mariusz asks or agrees; no task cycle makes it alone.
- Known limit: embers in a colour other than strong red do not glow, on the page as in the game.

## README

Item 4 added: `npm run drawings` and `npm run drawings -- --build-only`, the D-600 note, and the pointer to `assets/sprite-variants/README.md`. The old item 3 sentence about `npm run kitchen-sink` stays as it was. Former item 4 (`npm start`) is now item 5.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Scene-art skill tests (7) | `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | OK, run before and after the second commit |
| Icons test, reads README | `npm test -- tests/view/icons.test.mjs` | 0 | pass |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 | first run 0 errors, 5 warnings (two of them mine, fixed in `2f25e091`); after the fix 0 errors, 3 warnings, all `dead-path` in `guidelines/styleguide-browser-view.md` lines 919-920, not in this slice's files |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, run before and after the second commit |
| The skill's commands, as written: `npm run drawings -- --build-only` with a trial variant | see below | 0 | the build wrote `variants.json` listing the trial label; the trial folder and `dist/drawings/` were then removed |

The trial: I made `assets/sprite-variants/things/dust/trial-18/picture.png` (a copy of `assets/sprites/dust.png`), ran `npm run drawings -- --build-only` (exit 0, label `trial-18` in `dist/drawings/variants.json`), then removed the folder by its full path, the empty `dust/` folder, and `dist/drawings/`. I did not rebuild after the removal, so the page without the trial was not rebuilt; the removal of the folder was checked by `ls`.

Not run: the `npm run drawings` server and browser opening (the handoff asks for the command "as written", and the server only starts without `--build-only`; I did not open a browser). The full `npm test` was not run (handoff: CI runs it). The missing-motion gap and the stray-name refusal were not exercised by a trial; they are described from `scripts/drawing-variants.mjs` and `src/browser/drawings/drawings-list.ts`, not run.

Test-first: this slice changes documentation only; no test was written or changed, and the existing test file was run as it stands.

## Choices and concerns

1. **Where the reader and `assets/sprite-variants/README.md` agree:** the two keys, the label pattern, the reserved keys `campfire` and `dust`, the sink for creatures only, and that a missing file is a gap while other files stop the build.
2. **Where the reader is stricter than the README or the spec (the reader is right, as the handoff says, and the skill follows the reader):**
   - `scripts/drawing-variants.mjs` refuses a `frames` entry for a file that is not in the folder ("it gives frames for X, which is not there"). The README and the spec do not say this. The skill states it.
   - The reader refuses a sink that is not less than the lowest frame height (`sink >= lowest`). Not in the spec; the skill says only that `sink` is in whole scene pixel rows from the ground line.
   - A character or creature picture that has no `frames` entry is refused, but the reader checks only the motions that are on disk, not the motions the data name. The spec says "a character or creature must give the frames of every motion it has"; the skill repeats the spec's wording. A missing motion file is a gap, so the reader's and the spec's rules are not the same thing; this is a gap in the reader against the spec, not fixed here.
3. **`assets/sprite-variants/README.md` says a file "that cannot be read ... stops the build"; the reader does the same. The README's "The folder holds one PNG per part" does not mention landscapes; the skill adds one file per tree key, from `treePictures` in the data.** The README is not in this slice's *Change* and I did not edit it; it is a candidate for a later slice.
4. **Page text not checked against code beyond the grep.** "Brakuje:" and the label in the gap come from `src/browser/drawings/drawing-rows.tsx` (line 70) and `drawings-list.ts` (line 206). I did not read the landscape gap rule beyond `drawings-list.ts` line 437.
5. **Choice of wording for the lab copy:** the skill names the host `lab.mariusznazar.com` from the task's Q1 answer, which is still unconfirmed by Mariusz (the task's source line says so). If he changes it, the skill needs the same change.

## Other places that state what changed

Search: `assets/sprite-variants`, `npm run drawings`, `variant.json`, `/rysunki/` in the tracked files, via `rg` over the tracked files excluding `.the-way`. Places found:
- `assets/sprite-variants/README.md` — states the same place and rules; it points to the skill. Not changed (not in my *Change*); consistent with the skill, except the landscape point in item 3 above.
- `tests/invariants/test_application_build_drawings.py` — uses a fixture variant `things/dust/proba-1`; not changed.
- `README.md` — changed (item 4).
- The skill copies — changed, both.
- `foundations/part_map.md` and `guidelines/styleguide-browser-view.md` — not in my *Change*; not changed by this slice. The style guide's drawings rule is in commit `c94d951c` (earlier).

## Reaches beyond the dispatch

- Read `scripts/drawing-variants.mjs` (whole), `scripts/drawings.mjs` (whole), `assets/sprite-variants/README.md` (whole) — the handoff's "where the reader is right" points at the reader.
- Read `src/browser/drawings/drawings-list.ts` lines 200-215 and grep of `src/browser/drawings/drawing-rows.tsx` for the gap wording — to check "Brakuje" and the label.
- Read `guidelines/coding.md` and `README.md` whole, as the `AGENTS.md` of the worktree asks before changing scripts and the README; read `.claude/skills/loop2-scene-art/SKILL.md` whole before the edit, as `AGENTS.md` asks.
- Read `foundations/decisions.md` at the range of D-539 through D-601 (lines 6060-6118), D-539 not needed for the text but inside the range the handoff gave.

## Unread material

- The spec and task passages: read as the handoff quotes them; I did not open `spec.md` or `task.md` directly.
- `guidelines/testing.md`: not read (no test written).
- `guidelines/styleguide-browser-view.md`: not read (not my file).
- `.the-way/task-cycle/change/SKILL.md`: read whole. `slice.md`, `walkthrough.md`, `ui_check.md`: not read; the slice changes no screen and no behaviour, so the walk does not apply (stated here as "alters no such behaviour, because it only changes text read by agents and by the README").

## Working copies

- None made. The trial variant was made inside the worktree's `assets/` and removed by its full path, with `dist/drawings/` removed as well. `.runs/executor-18/` holds the logs of the checks (ignored by git); it stays, since it is this agent's own directory.

## Searches not found or unclear

- The skill's new `git log` commands were not run against this branch's history, so I have not seen their output; the branch has no deleted variant yet.
- The reader and the README differ on whether a character's missing frames entry is refused (see Choices, item 2). Unclear which is the intended rule; the spec wins by its text, the reader does not enforce it.
