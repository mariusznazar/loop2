# Executor report — slice 22a

- **Status:** done with concerns (the concerns are places outside this slice's *Change*, below)
- **Commit:** 7fbe0c65f73a5ee281f75b2a06792e61cc04038c `docs: :memo: speak of landscapes, light and weather in the styleguide` (not pushed)
- **Files (added/removed):** `guidelines/styleguide-browser-view.md` 38/17 · `src/browser/run-screen.css` 4/4 · `src/browser/view/scene-view.tsx` 5/5

## What changed

- Section "The screen of a map run": decisions D-314, D-620, D-621, D-622, D-711 added; Good and Bad without the tint; layers in the new order; warmth and gold in place of the tint; the glow of Otulina; frost from two pixels; the still picture of the map's kind; `map-landscape.ts` in the file list; new rules on night readability, snow at 7 °C or less and the room for props; the table of the twelve kinds with what each shows and its ground.
- Times of motion (warmth's return, weather's movement in `stage-weather.ts`), the sentence on the light's tokens (weather too), the sources paragraph, the drawings page passage (`SCENE_TINT.requiredShare`, the still pictures).
- Comments in `run-screen.css` and `scene-view.tsx` (comments only).

## Checks

- `git grep -nE "scene-tint|SCENE_TINT" -- guidelines` — nothing, exit 1.
- `npm test -- tests/view/scene-view.test.mjs` — 10 pass, 0 fail (exit code hidden by the pipe to `tail`).
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, exit 0.
- `npx prettier --check` on the three files — exit 0.
- Not run: full `npm test` (the cycle's).
- No test written: prose and comments only.

## Own-work check

The requirement most at risk: the styleguide's description agrees with the code (order of layers, warmth and gold, frost, still picture). Checked by reading `stage.ts`, `stage-landscape.ts`, `stage-things.ts`, `stage-weather.ts`, `stage-finish.ts`, `stage-overlay.ts`, `scene-timeline.ts` (`sceneAt`), `SCENE_FROST`, `warmthShown`. It showed that the specks lie over the frost, so the frost bullet no longer says the frost is drawn last, and that the cold layer does not get the WCAG luminance back, so the finish bullet says so.

## Walk

None: the change alters no behaviour a user sees (a guideline and two comments).

## Choices

- The table drops the task's column of maps: the maps are data and the column would go stale. Rejected: copy it. Cost if wrong: one column.
- Frost contrast is stated as "outline or fill, 3:1" (D-271), not as measured colours, which slice 23 changes.
- In the sources paragraph, rewriting the phrase on the tint, I also dropped the outline of the frost from "Mariusz's choice": `tokens.css` gives `--scene-frost-outline` as the agent's choice.
- The exceptions from the room are referred to by the list `ROOM_EXCEPTIONS`, with no count, so the text does not go stale (the list is empty today).
- The reasons of the three new rules and of the table are worded by me from the task's and D-622's content; the reason of the snow rule ("a falling snow on a warmer map would contradict its temperature") stands in no source word for word.

## Other places that state what changed

Searched with `git ls-files -z | xargs -0 rg -n -i` (without `.the-way` and `foundations/decisions.md`): the tint in Polish and English, "obraz(ek) lasu", "still picture of the forest" (with any whitespace). Changed: the places in the three files. Named only, outside my *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/...` lines 15 and 133 (the tint) — slice 22b.
- `.claude/skills/loop2-play/SKILL.md` and `.agents/...` lines 273 and 502 (still picture of the forest) — slice 22b.
- `tests/view/scene-frost-contrast.test.mjs` lines 41, 43, 117-118 (comments and a test name on the tint) — the file is in slice 23's *Change*.
- `src/browser/sim/data/scene.ts:392` ("as the forest of the scene is (D-314), in full light and with no tint (D-315)") — in no remaining slice that I saw.
- `tests/view/scene-picture.test.mjs:67` and `:654` ("still picture of the forest") and `tests/scene-stills.test.mjs:68` ("a tint laid over a picture") — comments and test names; 67 and 654 speak of one still picture.
- `src/browser/tokens.css` source comments that mention the tint are records of past choices and stay.

## For the orchestrator

- The drawings page passage of the styleguide says nothing of the maps' light and weather on that page; slice 25b adds them and its *Change* holds no styleguide. It may need that file.

## Reach beyond the dispatch

`stage-*.ts`, `scene-timeline.ts`, `scene-picture.ts`, `drawings-list.ts`, `drawings-page.tsx`, `tests/view/layout-rules.mjs`, `main.ts`, `run-entry.ts`, `scripts/` listing: to check the prose against the code. Task question 1 and spec sections 7 to 12: values and wording of frost, weather and stills. D-415, D-621: read by identifier. The line ranges of the decisions in the handoff were stale; all were read by identifier.

## Working copies

`.runs/executor-22a/` held two edit scripts (`edit.py`, `wrap.py`); removed.

## Unread material

`guidelines/coding-browser-module.md` read whole; `guidelines/coding.md` read up to the middle of its rule on operator commands, the rest (server, deployment and similar rules) not read; `task.md` and `spec.md` in the ranges named and around them. All of this for `coding-browser-module.md` and most of `coding.md` was read after the commit; nothing in them asked for a change of the comments.

## Searches not found or unclear

none
