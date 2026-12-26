PASS 79980c944b1d7839d23511be1ea392de77635bf8

# Review of the whole change — e0543db6..79980c94

## Findings

### Critical

none

### Important

none

### Minor

All five lie within the task and block nothing.

1. `tests/view/drawings-list.test.mjs:770` — the comment "The rows a character has after the four of its sheets." stands over `rows.slice(3)`, changed in this range from `slice(4)`. A character now has three sheet rows, so the comment is untrue. Correct it to "three".
2. `src/browser/sim/data/scene.ts:106` — the rewritten comment over `SCENE_MAGES` was not wrapped again: one line of about 160 characters ("standing, running and dying. The mage's frames of dying are six, ...") between lines of about 100. Prettier does not wrap comments, so no check reports it. Wrap it.
3. `.claude/skills/loop2-scene-art/SKILL.md`, check 3, and its copy in `.agents/` — the preview command now lays `.runs/<name>/mage.png`, a file only the first command of check 1 writes. Check 3 does not say so. Before the change it named a committed picture and ran on its own; an agent who starts at check 3 now gets a missing file. Add one sentence naming the command that writes it.
4. `foundations/decisions.md`, D-710, *Verification* — it says no test checks the image a movement stands on under reduced motion, nor that a movement that does not repeat stands on its last image. Tests do check both: `tests/view/scene-movement.test.mjs`, "with no time passed to count, as under reduced motion, the movement stands on its still image" and "after the end, a movement that does not repeat stands on its last image"; also `tests/view/scene-described-movement.test.mjs`, "under reduced motion the character stands at its place at once, on the still image", which cites D-317. The wording follows the template of the-way, by which a test counts only by its line `decision:`, so this is no mismatch of the entry with the code, and no test was lost (WAY-419 does not apply). Lines `decision: D-710` at those tests would let the two parts leave the unchecked list.
5. `src/browser/drawings/drawings-list.ts:89` — the comment "A motion of a character: a sheet, or the columns it takes in the frames pictures of its layers." No character has a sheet of its own any more; the sheet half of `CharacterMotions` serves only the creatures that `figureGroup` takes through the same type. The code is still needed; the comment and the name of the type stopped being true.

### Out of scope

none

## The change against the task

| Item | Result |
|---|---|
| 1. Two pictures deleted | met; they are the only paths of `assets/sprites/` in the range |
| 2. Bending out of data and code | met; `bend` of the movements, of `SCENE_MAGES`, of the scene's drawing and of the loaded pictures is gone, and so are `sheetThing` and `columnsOf`, which served it. `dist/public/main.js` names neither file |
| 3. Drawings page | met; no row, and the parts a variant may have come from the data, so `bend.png` is an unknown part |
| 4. Scripts and materials | met; each `frames.json` equals its base with the key `bend` removed, compared as parsed JSON |
| 5. Mentions | met; the search was repeated, see Checks. What is left is the bend of the ravine, the heat and the backup test |
| 6. `--standing` | met; equal byte for byte in its pixels to the third frame of the base `mage-bend.png`, 22 x 34 px |
| 7. D-539 and D-710 | met word for word. The rewritten *Verification* of D-710 goes beyond the task's words, as the template asks of a touched entry |
| Settlement row 1 | met in both copies of the skill, which are byte-identical |
| Acceptance: same game, other sprites byte-identical, also after both scripts | met; `git status` empty after both scripts ran in a worktree of the head |

Removed and changed tests: the case "a worn layer named as the sheet of bending" and the assertions on the sheet checked only bending. The replaced examples (`death`, `hold`, `run`) still check the same rule. Changed tests that hold an invariant: `tests/view/action-coverage.test.mjs` (`scene-picture-coverage`) and `tests/view/icons.test.mjs` (`sprite-credits`); neither is weakened. No code made to pass a test, no reserved choice, no screenshot in the range.

Trust boundary `assets/sprites/**`: no file added or changed, and the refusal at the build (`sprite-file-content`) is untouched and passes. `--standing` refused `assets/sprites`, another case of letters, `..` in the path, an absolute path and a subdirectory. A name with a trailing dot or space (`assets/sprites./x.png`) is accepted but makes a separate directory and does not reach the real one. A link leading into the directory is not caught, which the author names; the caller is the developer, so this is no finding.

Structure: no function or file over the threshold. `isAmongSprites` stands in `scripts/mage-sprites.mjs` and `scripts/scene-stills.mjs`; the two differ (a file that need not exist, against the real path of an existing directory), so I report no finding.

The author's own-work check names the right requirement and would catch it unmet. The walk agrees with the change, its cases follow from the task, and what stayed unchecked is named. I did not repeat the walk in a browser.

**Declined to judge**

none

**Parts neither checked nor named:** none

## Checks

| Check | Exit or result |
|---|---|
| `git rev-parse HEAD` against the head given; `.the-way` against its gitlink | equal |
| `npm run typecheck` | no error printed; read through a pipe, so its own exit code was not captured |
| `npm run build` | finished; exit code not captured for the same reason; `dist/public/sprites` holds only `ravine-bend.png` of that name |
| `node --test --test-concurrency=2` on the 12 test files nearest the change | 370 of 370 pass |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` | 4130 of 4130 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0, one expected failure (the invariant is marked violated) |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | 0 |
| `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` | 0; all formatted |
| `python -B .the-way/instruction-files/check_instructions.py` | 0; 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py e0543db6 79980c94` | `scripts/mage-sprites.mjs` 306 to 343, `tests/mage-sprites.test.mjs` 1099 to 1120, the other code files shorter or within 10 lines |
| Broken copies of `scripts/mage-sprites.mjs`, one at a time: body with no clothes; last standing frame for the first; no refusal of `assets/sprites/` | each fails exactly the one test meant for it; the unbroken script fails none |
| Both changed commands of the skill, `measure` and `preview.mjs` | run; mage 22 x 34 px, wolf 62 x 32 px |
| Search: `mage-bend`, `craftsman-bend`, `sheet of bending`, `bend sheet`, `schylani`, `bend(s/ing)`, `four sheets`, `four motions`, `sheetThing`, `columnsOf` | only unrelated uses, and the history in *Rejected* of other decisions |

Not run: the whole gate (forbidden by the handoff, CI is the gate) and a browser. Mutation testing: left out, since in `simulation` only data and types changed. No balance measurement is due. No command ran longer than 15 minutes.

An early round of my probe deleted `assets/sprites/` in my own scratch worktree, by a `git clean` of mine and not by the script. I restored it and repeated the broken-copy runs; the table gives the repeated ones. The reviewed worktree was clean throughout.

**Reaches beyond the dispatch**

- `.the-way/elements/decisions/template.md`, "Verification", and WAY-419: to grade finding 4.
- `scripts/scene-stills.mjs`, `isAmongSprites`: to judge the repeated check.

**Working copies**

`.runs/review-whole/`, with the worktree `head` in it: removed, and `git worktree prune` run.

**Unread material:**

- Of the 65 decisions the index lists in full, 7 read whole: D-539, D-552, D-600, D-710, D-711, D-720, D-830. Of the 480 listed by heading alone I ran a word filter over the headings and did not read each one.
- `guidelines/styleguide-browser-view.md` not read whole: its headings and most of the section "The style of the mage and of the wolf", the only one the change touches. The rest was not compared with the change; the only change of appearance is one row fewer on the drawings page.
- `guidelines/testing.md`: part of the permission table of accounts not read. `guidelines/coding.md`, `coding-node-script.md`, `coding-content-data.md` and `coding-browser-module.md` read whole.
- Of the invariants, read those the changed tests cite and those of the sprites, scripts, size, simulation and identifiers; not every one whose *Part* names a touched part.
- `README.md` read at the changed passages.

**Searches not found or unclear:**

none
