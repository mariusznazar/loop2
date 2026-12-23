# Executor report — slice 3, "a thing says that it is a flame or dust"

**Status:** done

## Commits

- `2b5a5316` feat: :sparkles: mark a thing as a flame or dust, not by its file
  - `src/browser/view/scene-timeline.ts` — 23 lines changed
  - `src/browser/view/stage-things.ts` — 32 lines changed
  - `src/browser/view/stage-light.ts` — 10 lines changed
  - `tests/view/scene-marks.test.mjs` — new, 243 lines
- `a8600d7f` test: :white_check_mark: quote the sentences of D-373 the marks test holds
  - `tests/view/scene-marks.test.mjs` — comment lines only (the `decision:` lines)

Author address of both commits: `the address of the branch history`, the address the branch history uses.

## What changed

- `scene-timeline.ts`: `SceneThing` gets optional `mark?: SceneMark` (`"full-flame" | "small-flame" | "dust"`). The campfire gets `small-flame` when its picture is `SCENE_FIRE.low.picture` (compared by the sprite href the data give), else `full-flame`; an extinguished fire gets `full-flame` too (it is grey). The miss's dust and the scuffle's cloud get `dust`. No other thing gets a mark.
- `stage-things.ts`: the `FIRE_HREFS` and `SHADOWLESS_HREFS` address sets and the `SCENE_FIRE`/`SCENE_DUST` imports are removed. Embers: `!grey && (mark is full-flame or small-flame)`. Shadow: `grey || mark === undefined`. The material cache key now includes the embers flag. `CHARACTER_HREFS` (the glow's recognition of the character) is kept.
- `stage-light.ts`: `flameShare` reads the mark, not the href; `FULL_FLAME`, `SMALL_FLAME` and the `spriteOf` import are removed. `SCENE_FIRE` stays for the place of the fire.

## Checks run (command, exit code)

- Red, before the implementation: `npm test -- tests/view/scene-marks.test.mjs` — exit 1, 8 of 9 failing for the expected assertions (marks undefined; light 0 vs >0; embers 0 vs 6; castShadow true vs false). The "no mark on the props, character, creature" case passed on the base, as a guard against over-marking; it is not an invariant test seen failing.
- Green, after the first implementation: `npm test -- tests/view/scene-marks.test.mjs` — exit 1, one failing: my own miss-dust case passed the same state object as both the before and the after reading, which the memory does not treat as a change. Fixed in the test by building two equal states. Not a code fault.
- Green: `npm test -- tests/view/scene-marks.test.mjs` — exit 0, 9 of 9 pass (also after the comment commit `a8600d7f`).
- `npm test -- tests/view/scene-timeline.test.mjs` — exit 0, 31/31.
- `npm test -- tests/view/scene-timeline-effects.test.mjs` — exit 0, 33/33.
- `npm test -- tests/view/scene-timeline-moments.test.mjs` — exit 0, 25/25.
- `npm test -- tests/view/scene-host.test.mjs` — exit 0, 45/45.
- Extra, for `addLight` and the shader helpers, not in the slice's Checks: `tests/view/scene-stage-landscape.test.mjs` exit 0, `tests/view/scene-stage-shader.test.mjs` exit 0.
- `npx eslint src/browser tests/view/scene-marks.test.mjs` — exit 0.
- `npx prettier --check` on the four files — exit 0 (I ran `prettier --write` on them first; that formatting is in the first commit).
- Not run: the full `npm test` (per the cycle's rules; CI runs it), the foundation check (not named in the slice's Checks).

## Own-work check (section 3)

- Requirement most likely unmet: the stage must read the mark, not the file, and grey must keep "no light, no embers, a shadow".
- Check: the `scene-marks` tests with made-up addresses — a full and a small flame of a made-up address give light and embers; the grey one gives neither and casts a shadow; a flame and dust of a made-up address cast no shadow, a plain stone does. Run through the real `addThings`/`addLight` and read through the real material shader (the `onBeforeCompile` uniforms, on a stand-in shader text that holds the marks the stage replaces).
- Showed: pass.

## Test-level notes

- Decision lines in `tests/view/scene-marks.test.mjs`: the D-373 lines quote sentences I read in `foundations/decisions.md` (lines 7506–7545). The D-317 and D-316 titles are copied from the existing `scene-timeline-effects.test.mjs`. My first version quoted a D-373 title I had not verified; `a8600d7f` replaces it with the real sentences.
- The break each test catches: a mark not set in the timeline (dust, cloud, campfire, extinguished fire) fails the mark cases; a stage that reads the address again fails the made-up-address cases; embers on the grey fire or on dust, and a shadow on a flame, fail the shader and shadow cases.
- Mutation thinking: a wrong small/full choice in the timeline, or a missing mark on the scuffle cloud, is caught by the mark tests.

## Reaches beyond the dispatch (section 1)

- Read whole: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (large; read to honour the handoff's *Read* list), `guidelines/styleguide-browser-view.md` (its `browser-view` token section only, in the first Read of `.the-way` — not the full styleguide).
- Searched, not whole: `src/browser/view/scene-picture.ts` lines 168–187 (how the fire picture is chosen), `src/browser/sim/data/scene.ts` lines 160–226, `src/browser/view/scene-sprite.ts`, `tests/view/scene-timeline-fixture.mjs` (whole), `tests/view/scene-timeline.test.mjs` lines 1–80, `tests/view/scene-timeline-effects.test.mjs` lines 1–110 and 248–335, `tests/view/scene-stage-landscape.test.mjs` (whole).
- Found by a search: `src/browser/view/camp-picture.ts` and `scene-pictures.ts` use `SCENE_FIRE` for the picture set and camp picture; they do not read addresses for light, so I left them alone.

## Unread material (section "Unread material")

- `foundations/decisions.md` D-315 (lines 13529–13570) and D-553 (lines 14188–14202): not read. The slice's *Read* names them; the stage change does not touch the tint or the look, so I did not need them, but I did not verify this.
- `.runs/task-cycles/strona-przegladu-rysunkow/task.md` line 109: not read; the handoff quotes its sentence.
- `.runs/task-cycles/strona-przegladu-rysunkow/spec.md` lines 61–69: not read; the handoff quotes it whole.
- `guidelines/styleguide-browser-view.md`: not read beyond what the `.the-way` styleguide-token section gives; the orchestrator accepted leaving it out.

## Other places that state what changed

- Search: `FIRE_HREFS|SHADOWLESS_HREFS|FULL_FLAME|SMALL_FLAME` and the address-based reads of the fire and dust, through `src/browser`: found only in `stage-things.ts` and `stage-light.ts`, both changed. Found no other place stating the old rule. The camp picture and the picture set (`camp-picture.ts`, `scene-pictures.ts`) use the picture only, not the light.
- Not searched across the whole repository with `rg -U`; the search was limited to `src/browser` and `tests/view`, where the rule lives.

## Working copies

- None made by me. The worktree is the cycle's own, which the handoff names as the place to work; nothing to remove.

## Defects left uncorrected

- None seen in the files I changed.

## Searches not found or unclear

- None.

## Choices made

- The campfire's small-flame test compares the sprite href with `spriteOf(SCENE_FIRE.low.picture).href`, which is the data's own picture. Rejected: a `low` flag on `ScenePlacedSprite` in `scene-picture.ts`, which would widen the *Change* beyond the four files. Cost if wrong: a future second small flame would need its own comparison.
- Embers use the mark and not the href, so a variant under another address with the same mark lights and glows as the present one. The known limit stays: the shader knows an ember by its strong red, so an ember of another colour does not glow.
