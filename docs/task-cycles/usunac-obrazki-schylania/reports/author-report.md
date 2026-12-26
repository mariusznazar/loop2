# Author report — usunac-obrazki-schylania

**Status:** done

**Commit:** `79980c94` — `refactor: :fire: remove the sheets of bending of both characters` (base `e0543db6`, not pushed).

## What changed

- Deleted `assets/sprites/mage-bend.png` and `assets/sprites/craftsman-bend.png`.
- The game no longer names or loads them: movement `bend`, the `bend` sheet of the character data, `sheetThing` (served only the bend sheet) and `columnsOf` (became the identity) are gone.
- The drawings page has no row „schylanie”.
- The scripts no longer make the pictures; the `bend` list is gone from both `frames.json`; a worn layer may now be called `bend`, since only the sheet of bending reserved the name.
- `scripts/mage-sprites.mjs --standing <file>` writes the first standing frame of the mage in starting clothes (64 x 64 px) and nothing else; it refuses a file inside `assets/sprites/`, a missing value, the option twice and any other argument (exit 2 with `usage:`).
- `README.md`, both copies of `loop2-scene-art` (byte-identical), the styleguide and the test of the wolf and mage boxes take the standing mage from that option (settlement row 1).
- D-539 and D-710 changed as *Decisions in play* gives.

## Files (added / removed lines)

| File | + | - |
|---|---|---|
| `.agents/skills/loop2-scene-art/SKILL.md` | 6 | 6 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 6 | 6 |
| `README.md` | 2 | 2 |
| `assets/sprite-sources/craftsman/frames.json` | 0 | 162 |
| `assets/sprite-sources/mage/frames.json` | 0 | 105 |
| `assets/sprites/craftsman-bend.png`, `assets/sprites/mage-bend.png` | binary, deleted | |
| `foundations/decisions.md` | 10 | 7 |
| `guidelines/styleguide-browser-view.md` | 2 | 1 |
| `scripts/craftsman-sprites.mjs` | 4 | 5 |
| `scripts/mage-materials.mjs` | 4 | 6 |
| `scripts/mage-sprites.mjs` | 59 | 22 |
| `src/browser/drawings/drawings-list.ts` | 0 | 1 |
| `src/browser/sim/data/movements.ts` | 1 | 2 |
| `src/browser/sim/data/scene.ts` | 2 | 10 |
| `src/browser/view/scene-picture.ts` | 4 | 16 |
| `src/browser/view/scene-pictures.ts` | 0 | 2 |
| `src/browser/view/scene-thing.ts` | 5 | 27 |
| `tests/agent_workflow/test_scene_art_sheet_frames.py` | 13 | 3 |
| `tests/craftsman-sprites.test.mjs` | 8 | 14 |
| `tests/drawing-variants.test.mjs` | 3 | 11 |
| `tests/mage-sprites.test.mjs` | 45 | 24 |
| `tests/view/action-coverage.test.mjs` | 2 | 2 |
| `tests/view/drawings-list.test.mjs` | 4 | 8 |
| `tests/view/drawings-page.test.mjs` | 2 | 3 |
| `tests/view/icons.test.mjs` | 0 | 2 |
| `tests/view/scene-described-movement.test.mjs` | 2 | 2 |
| `tests/view/scene-movement.test.mjs` | 2 | 2 |
| `tests/view/scene-picture.test.mjs` | 1 | 8 |
| `tests/view/scene-pictures.test.mjs` | 1 | 3 |

## Changed tests that hold a decision or an invariant (name them in the request)

- `tests/mage-sprites.test.mjs`: "the command writes the two pictures of each layer of the mage" (line `decision: D-539`; renamed, the assertions on the sheet of bending removed) and "the committed pictures of the mage are what the script makes of the committed materials" (two lines `decision: D-539`; the size of `mage-bend.png` removed).
- `tests/craftsman-sprites.test.mjs`: the same two tests of the craftsman (lines `decision: D-539`), changed the same way.
- `tests/view/action-coverage.test.mjs` (`invariant: scene-picture-coverage`): `NOT_SHOWN` holds only `MOVEMENTS.stand`, since `MOVEMENTS.bend` no longer exists. The sentence of the invariant is unchanged.
- `tests/view/icons.test.mjs` (`invariant: sprite-credits`): the two deleted files left `PACK_OF_SPRITE`.

Removed test case: "refused with nothing written: a worn layer named as the sheet of bending" (checked only bending). Cases that used bending as an example now use another and check the same thing: unknown drawing (`death` frames), the two plays for a target in `scene-described-movement` (`hold`) and `scene-movement` (`run`).

## Foundation entries

Both are marked `the cycle's` (no settlement row and no projected entry carries them; the task's *Decisions in play* gives the change word for word).

**D-539 — `the cycle's`**
- EN: The two figures' scripts no longer keep a sheet of bending as a finished file; they still join with the picture code of the skill `loop2-scene-art`.
- PL: Skrypty obu postaci nie utrzymują już arkusza schylania jako gotowego pliku; nadal łączą części kodem obrazków skilla `loop2-scene-art`.
- Passage of the task: "D-539, zmienia się. [...] Pierwsze zdanie znika, drugie zostaje. Z *Verification* znika „and that the sheet of bending stays whole”, a z *Rejected* „for the sheet of bending left whole: unknown”."

**D-710 — `the cycle's`**
- EN: The sheets of an archetype hold standing, running and dying, and no bending.
- PL: Na arkuszach archetypu zostają postój, bieg i śmierć, bez schylania.
- Passage of the task: "Z wyliczenia znika „bending”. Z *Rationale* znika „the bend sheets stand unused, and the game loads two pictures that nothing shows”, a z *Rejected* punkt „for the bend sheets no action uses”, bo to zadanie robi to, co tam odłożono."
- Also, as the template requires of a touched entry: the `tests:` clause of *Verification* is gone, and the parts no line `decision:` holds are named as unchecked (gathering uses no sheet while standing, running and dying stay; what each hand holds; the still image under reduced motion; a movement that does not repeat standing on its last image). No pair of examples added.

No new decision number used.

## Checks

| Command | Exit | Note |
|---|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | equal |
| `node --test --test-name-pattern="standing" tests/mage-sprites.test.mjs` with the base `scripts/mage-sprites.mjs` put back for the run | fail (1 of 5) | the test of `--standing` failed with "expected no argument, got 2"; restored; same command then 5 of 5 pass. The refusal test passes on the base too, since the base refuses every argument |
| `npm run typecheck` | 0 | |
| `node --test --test-concurrency=2 "tests/*.test.mjs" "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` after `npm run build` | first run 1, last run 0 | first run: one failure, "a play for a target serves that target alone" (my replacement example `run` shows as standing at the place); replaced by `hold`; final run on the committed code passed |
| `npm test -- tests/view/scene-described-movement.test.mjs` | 0 | 27 of 27 |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | 0 | 9 tests |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | 7 tests |
| `python -B scripts/test.py tests/quality/test_quality_invariants.py` (through `heavy.py`) | 0 | 8 tests |
| `npx eslint` on the changed `.ts`/`.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

The invariant test `action-coverage` was not seen failing: its invariant is neither new nor changed.

Not run: the whole gate `npm test` (handoff: CI on the request is the gate), so also `tests/invariants`, `tests/browser`, `tests/balance`, `tests/deploy`, the other files of `tests/quality` and of `tests/agent_workflow`. No balance measurement (no curve, price, healing or reference program touched). No check ran over 15 minutes.

## Own-work check

- Requirement most likely unmet: every other file of `assets/sprites/` stays byte-identical, also after both scripts. Ran `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`; `git status --porcelain assets/sprites` showed only the two deletions.
- The standing picture equals what the model was before: the output of `--standing` compared pixel by pixel with columns 128-191 of the base `mage-bend.png`: 64 x 64, equal.
- A variant with `bend.png` is refused: `readDrawingVariants` over a made variant, with the motions taken from the built game data (`idle`, `run`, `death`), answered "... bend.png is no drawing variant: the data know no part named bend".
- `node scripts/mage-sprites.mjs --standing assets/sprites/x.png`: exit 2, usage line.
- Trust boundary (`assets/sprites/**`): only the two files deleted, as above.

## Walk

The change alters behaviour a user sees: the drawings page and the script's command line. The game is to look and work as before. Checked on Windows 11, headless Chromium of the pinned `playwright-core`; the game on the local HTTPS start of `scripts/local-start.mjs`, the page served by `serveDrawings` on 127.0.0.1 under `/rysunki/`. Script of the walk: `reports/author-walk.test.mjs`.

| Case | By what | Verdict |
|---|---|---|
| A map run draws the mage and asks for no sheet of bending, no picture fails, no unhandled error | browser, network responses and console, about 6 s of a run on „Skraj lasu” | pass: 114 sprite responses, all 200, 0 for bend, scene drawn |
| The drawings page has no „schylanie” for either character and still changes the outfit | browser, text of the page and the outfit list | pass: no „schylanie” anywhere, „kaftan z włókna” chosen and drawn, no errors |
| `--standing` writes the mage and refuses the sprites directory | terminal | pass (above) |
| Side observation | — | nothing |

What I did not check: the craftsman, gathering and dying in the running game (held by the view tests only); the phone layout; the look of the craftsman's cells on the page by eye. Screenshots were inspected only and not published: the change adds nothing to look at.

## Reaches beyond the dispatch

- `npm ci` in the worktree (it had no `node_modules`), through `heavy.py`.
- `tests/view/scene-pictures.test.mjs`, `scene-picture.test.mjs` and other tests that listed the two files (part of task item 5).

## Working copies

`.runs\author\` (edit scripts, logs, a made variant, the walk script and its screenshots) — removed; the walk script is kept as `reports/author-walk.test.mjs` (it imports by paths relative to `.runs/author/`). I also removed `tests/agent_workflow/__pycache__/`, made by my own probe. The local game started for the walk was stopped by the script.

## Other places that state what changed

Searches over the worktree without `.the-way`: `mage-bend|craftsman-bend|sheet of bending|bend sheet|schylani|bending` (grep over all text files) and `git grep -niE "four sheets|four motions|cztery arkusze|czterech arkusz|third sheet|finished picture|ready sheet|\bbend\b"` without `foundations/decisions.md`.

- Changed: `README.md` (point 2 and section "The mage made of parts"), both copies of `loop2-scene-art`, `guidelines/styleguide-browser-view.md` (section "The style of the mage and of the wolf"), header comments of both sprite scripts and of `mage-materials.mjs`, comments in `scene.ts`, `scene-thing.ts` and in the tests named above.
- Named only: "four sheets" of an animal in `src/browser/sim/data/creature-movements.ts` (idle, run, bite, death; unrelated); `ravine-bend.png`, `bend` of the landscape and weather code (unrelated); rationale and *Rejected* of other decisions in `foundations/decisions.md` that mention bending as a movement or a risk of a picture not loading (history of those choices, not statements about this sheet).
- Repeat of code: the test "path lies inside `assets/sprites/`" stands now in `scripts/mage-sprites.mjs` (`isAmongSprites`, by resolved path, the file need not exist) and in `scripts/scene-stills.mjs` (`isAmongSprites`, by real path of an existing directory). Named, not merged: a shared module would have to be added to the files both scripts' tests copy.

## Unread material

`README.md` read only at point 2 of the list, the section "The mage made of parts" and the start of the next one; several changed test files and `foundations/decisions.md` read at the passages the change touches and around them, not whole. The handoff's foundation entries and guidelines: read whole (the part map entries `browser-view` and `simulation` near the end of the work).

## Searches not found or unclear

none

## Choices

- The option stands on the mage's script alone and replaces the joining (with `--standing` nothing in `assets/sprites/` is written). Way rejected: writing it beside the usual joining. Cost if wrong: one branch in the script.
- A file inside `assets/sprites/` is refused. Way rejected: trusting the caller. The check compares resolved paths, so a link leading into the directory is not caught. Cost if wrong: a stray picture that the script's report of obsolete files and `git status` show.
- The preview command of the skill now lays the working file of the first check instead of a frame of a sheet. Way rejected: a second command writing it again. Cost if wrong: one line of the skill.
- The two repeats of the containment check left unmerged, as above.

## Problems observed

none
