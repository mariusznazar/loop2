# Handoff: executor of slice 21 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-21-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-21/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-539: `foundations/decisions.md:6112-6131` (the plan's 6129-6147 is of its base)
- sprite-credits: `foundations/invariants.md:1347-1355` (the plan's 1347-1356 is of its base)
- sprite-file-content: `foundations/invariants.md:1247-1255` (the plan's 1247-1256 is of its base)
- build-tools: `foundations/part_map.md:79-129` (the plan's 79-130 is of its base)
- agent-workflow: `foundations/part_map.md:143-160` (the plan's 143-161 is of its base)

## Your section of the plan, word for word

### Slice 21 — Today's joined files go, and the documents say how to add a worn thing

- **Goal:** the eight finished files `mage-` and `craftsman-` `idle`, `run`, `death` and `parts` are gone
  from `assets/sprites/`, from `README.md` and from `PACK_OF_SPRITE`; the two commands
  `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, run at the end, name no
  obsolete file and change none. `README.md`, the head comments of the two scripts and both copies of the
  skill `loop2-scene-art`, word for word equal, name the layer files and say, step by step, how a new worn
  thing is added: its material for each character, its name in `gear.worn`, the commands, its entry in
  `src/browser/sim/data/worn-things.ts`, its place in `README.md` and `PACK_OF_SPRITE`, the drawings page
  and the tests that name what is missing. The skill's examples and the test of `sheet-frames.mjs` that
  measure the standing mage take the third frame of `mage-bend.png`, that figure whole, with the numbers
  that test asserts unchanged. Nothing a user sees changes, so the slice has no walk.
  From slice 3: `README.md` drops its sentence that the eight old files are named as obsolete but stay; both copies of the skill no longer say the run makes `*-parts.png` in the starting clothes.
  From slice 12: `README.md` no longer says the game draws the death sheets.
- **Change:** `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` · `README.md` ·
  `tests/view/icons.test.mjs` · `.claude/skills/loop2-scene-art/SKILL.md` ·
  `.agents/skills/loop2-scene-art/SKILL.md` ·
  `tests/agent_workflow/test_scene_art_sheet_frames.py` · `scripts/mage-sprites.mjs` ·
  `scripts/craftsman-sprites.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:61-61` To do, item 8 · `.runs/task-cycles/ubrania-na-postaci/spec.md:212-216` 11. Beside the choice ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:56-65` 2. Materials and scripts · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 ·
  `foundations/invariants.md:1347-1356` sprite-credits · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:143-161` agent-workflow ·
  `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  src/browser/sim/data/worn-things.ts (made by an earlier slice) · `tests/agent_workflow/test_loop2_scene_art_skill.py`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/mage-sprites.test.mjs`;
  `npm test -- tests/craftsman-sprites.test.mjs`;
  `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py`;
  `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`;
  `npm test -- tests/invariants/test_sprite_file_content.py`; `npm run build`; `npm run drawings`;
  `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U '(mage|craftsman)-(idle|run|death|parts)\.png|kaftan\.png'`,
  whose printed matches are none; `python -B .the-way/elements/common/foundation_check.py`;
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 20 · Foundation entries, rows 2 and 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. — D-539

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another — D-539
- Foundation entries, row 7 — 7. D-271 — D-271

`npm run drawings` opens the default browser: run it with `-- --build-only` (common.md: no visible browser).
