# Slice 23 — a held thing can have variants on the drawings page

**Status:** done with concerns (one plan mismatch adapted; two foundation-check errors in a file this slice did not touch).

## Commit and files

Commit `39e0220d` on `task/wydobycie-rzemieslnika`, not pushed.

| File | + | - |
|---|---|---|
| `scripts/drawing-variants.mjs` | 47 | 7 |
| `scripts/drawings.mjs` (outside *Change*) | 4 | 2 |
| `src/browser/drawings/clip-rows.ts` | 76 | 20 |
| `src/browser/drawings/drawings-list.ts` | 12 | 5 |
| `src/browser/view/worn-layers.ts` | 2 | 2 |
| `assets/sprite-variants/README.md` | 6 | 3 |
| `assets/sprite-variants/things/held-pickaxe/B/picture.png` | binary | |
| `tests/drawing-variants.test.mjs` | 36 | 1 |
| `tests/view/drawings-list.test.mjs` | 64 | 0 |

## What is done

- The reader takes a held thing by its picture's file name without `.png`, with the frames of that picture; a `variant.json` that gives another number is refused; an unknown held folder is refused with its name.
- The group „broń” has a row for each thing the main hand holds (the five weapons and now „kilof”), and for any other held thing whose picture has a variant. Each row shows the game's drawing and, beside it, one cell per variant (a gap where `picture.png` is missing).
- Variant `B` of the pickaxe: the game's own drawing, two frames of 20 x 20, a wide crescent head and a red grip wrap. The grips of the two drawings lie on its handle. The game's `held-pickaxe.png` is unchanged.
- The comment of `dressOf` is corrected; `drawings-list.test.mjs` holds „Zbocze — żleb”.

## Adaptation (small mismatch)

The plan's *Change* does not list `scripts/drawings.mjs`, which builds the data the reader is given (`knownParts`). Without it no held folder is known, so it passes `heldPictures(GAME_DRAWINGS)` there.

## Screenshot for the request

The drawings page, computer layout, row „kilof” with `obecny` and `B`: repository `github.com/mariusznazar/screenshots`, branch `loop2/wydobycie-rzemieslnika`, commit `776bce72740a03abe5422582dc212507e9930728`, path `loop2/wydobycie-rzemieslnika/rysunki-kilof-wariant-B.png`. Looked at before the push; it shows the drawings page alone. The request says the pickaxe's picture waits for Mariusz's choice (task, *Pictures*).

## Checks

Before the code:
- `npm test -- tests/view/drawings-list.test.mjs` on the unchanged tree: exit 1, 1 fail ("the names of the present data label the groups and their motions": the list lacked „Zbocze — żleb” of slice 20).
- `npm test -- tests/drawing-variants.test.mjs` with the new tests: exit 1, 2 fail (held variant read; other frames refused). The test of an unknown held thing passed already, since any unknown key was refused before.
- `npm test -- tests/view/drawings-list.test.mjs` with the new tests: exit 1, 2 fail (variant rows; „kilof” row).

After the code, each exit 0:
- `npm test --` of `tests/drawing-variants.test.mjs` (21 pass), `tests/view/drawings-list.test.mjs` (33), `tests/invariants/test_sprite_file_content.py` (6), `tests/view/drawings-page.test.mjs` (13), `tests/drawings-server.test.mjs` (6), `tests/view/drawings-motion.test.mjs` (18), `tests/view/drawings-unit.test.mjs` (30), `tests/quality/test_function_and_file_size.py` (2), `tests/invariants/test_node_script_rules.py` (2, one expected failure), `tests/invariants/test_application_build_drawings.py` (14).
- `npm run drawings -- --build-only`.
- `npx eslint` on the changed code and `npx prettier --check scripts src/browser` and the two tests.
- `python -B .the-way/instruction-files/check_instructions.py` (0 error, 0 warn).

Exit 1:
- `python -B .the-way/elements/common/foundation_check.py`: 2 errors, `tests/view/icons.test.mjs:446` and `:465`, "the quotation does not begin a sentence of `D-27`". Neither that file nor `foundations/` is changed by this commit, so the errors are on the slice's base; I did not run the check on a separate copy of the base. Somebody has to repair them before the gate.

Not run: the full gate (the cycle's).

## Own-work check

Requirement: the page shows variant B beside the game's pickaxe (task, *Pictures*: variants lie on the drawings review page). Check: the built page in headless Chromium, group „broń”. It showed the row „kilof” with `obecny` and `B` in both sizes at 1280 x 720.

## Walk (the drawings page)

Chromium (playwright-core), Windows 11, the built page served by `serveDrawings` on 127.0.0.1 under `/rysunki/`.

| Case | By what | Verdict |
|---|---|---|
| Row „kilof” shows `obecny` and `B`, two drawings each, computer 1280 x 720 | browser screenshot and page text | passed |
| Phone, 360 px with touch: page does not scroll to the side, no error, no missing cell | browser, `scrollWidth`, console and page text | passed; the screenshot shows the row's `obecny` cell, `B` wraps below it and was read in the page text, not seen |
| An unknown held folder `things/held-shovel/B` stops `npm run drawings` and names it | command in terminal | passed, exit 1, "the data know no things named held-shovel"; the folder was removed and the build passed again |
| Side observation | — | nothing |

Not checked: Firefox and Edge; a variant of the shared weapons sheet in the browser (none exists; the unit test holds it). No requirement is left to a later slice; no error outside the task's scope beyond the foundation check above.

## Choices

- Rows are chosen by data: an item that is a weapon or fits the main hand, or a picture with a variant. Rejected: rows only for things with a variant (the pickaxe would lose its row once a variant is chosen). Cost if wrong: one condition in `heldRows`. The existing test's list of the group's labels gains „kilof” for this reason (a requirement change, not a weakened assertion).
- "In the same cell" of the plan is read as a labelled cell beside `obecny` in the same row, as all variants of the page stand. Rejected: both drawings inside one cell, which would lose the label `B`.
- A description with other frames than the game's picture is refused. Rejected: letting it override, which draws cells the picture does not have.
- `weaponRows` renamed `heldRows`; the group keeps its identifier and label „broń”.

## Other places that state what changed

Searched: `weaponRows|fightGroups`, "only a weapon", `picture.png`, "a prop's key" / "key of a prop", "the weapons a hand", `variant` in `foundations/`, `guidelines/`, `.claude/skills/`, `README.md`.

- Changed (in *Change*): `assets/sprite-variants/README.md`, comments of `clip-rows.ts`, `drawings-list.ts`, `worn-layers.ts`, the header of `drawing-variants.mjs`.
- Named only, outside *Change*: `.claude/skills/loop2-scene-art/SKILL.md:475-489` and its copy `.agents/skills/loop2-scene-art/SKILL.md` — the list of identifiers and of `picture.png` omits a held thing.
- No repeated code added: the side-by-side placement moved into `heldClip`, used by the game's drawing and the variants.

## Reaches beyond the dispatch

- `scripts/drawings.mjs` (where `known` is built); `src/browser/sim/data/things-doings.ts` and the `mainHand` rows of `items.ts` (which items the hand holds); `.claude/skills/loop2-scene-art/SKILL.md` (AGENTS.md requires it for a picture) and `grid.mjs`; section "Show a screenshot to the human" of `loop2-play`.

## Working copies

`.runs/executor-23/` (grid script, previews, logs, screenshots, a clone of the screenshots repository) and the temporary `assets/sprite-variants/things/held-shovel/`: both removed. No `node_modules` was made.

## Unread material

None. The styleguide was read in three parts.

## Searches not found or unclear

- The handoff does not say that a slice's screenshot is pushed; I followed `ui_check.md` and D-418.
