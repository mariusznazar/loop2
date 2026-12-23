# executor-1, slice 1

**Status:** done with concerns

## The orchestrator changed the Change list

While the slice ran, the orchestrator changed it: the task-4 session is rewriting
`scripts/mage-sprites.mjs`, `scripts/mage-materials.mjs` and `tests/mage-sprites.test.mjs` (they will
read `assets/sprite-sources/mage/` and write `assets/sprites/`), so none of the three may change.
Instead: a new command `scripts/craftsman-variants.mjs` that imports from them, a new test
`tests/craftsman-variants.test.mjs`, and the lines in the shared files the checks need. None of the
three files had been edited when the message came. Slices after this one run
`node scripts/craftsman-variants.mjs`. The plan's *Goal* and *Change* no longer describe what was
made (one table of figures in the mage's script, one committed case over both figures).

## Commit and files

- `80e97552` feat: join the parts of each craftsman into variants by a command of its own
- `scripts/craftsman-variants.mjs` +132
- `tests/craftsman-variants.test.mjs` +231
- `README.md` +1 -1
- `foundations/part_map.md` +2 -1
- `guidelines/coding-node-script.md` +1
- `guidelines/testing.md` +2 -1

## Behaviour

As the slice's *Goal*: from every `assets/sprite-sources/craftsman-<label>/`, the plain craftsman and
the one in the kaftan with `variant.json` in
`assets/sprite-variants/characters/craftsman/<label>/` and `<label>-kaftan/`; nothing written unless
all join; refusal of a bad label and of a label that takes another's kaftan directory; no argument,
`usage:` and code 2; `craftsman/` with no label passed over. With no `craftsman-<label>` it refuses
(code 1), as the orchestrator set. A new craftsman's materials have the same form as the mage's
(`body.png`, `start.png`, `kaftan.png`, `parts.json`, `frames.json`).

Imports from the mage's files: `readFigure` (`mage-materials.mjs`) and `joinFigure`
(`mage-sprites.mjs`) only.

## Foundation entries

- `Foundation entries, row 1` (`row 1`), part map, `build-tools`, changed by the method of
  `the-way-update-part-map`. English: the part joins the parts of the craftsman, as those of the
  mage, into the finished frames of its variants. Polish (the task's language): część skleja części
  rzemieślnika, tak jak maga, w gotowe klatki jego wariantów.
- The same entry's *Files* gained `tests/craftsman-variants.test.mjs`. No other entry follows: the
  search of the foundation found D-539 (still true today, see below) and D-537 (kept).
- The sentence says "mage" through the craftsman only; task 4 changes what happens to the mage's
  frames, so the two branches will meet in this sentence.

## Checks

Before the first test run the worktree had no `node_modules`: `npm test -- ...` exit 1
(`Cannot find module ...typescript-compiler/bin/tsc`); `npm ci` in the worktree, then as below.
`npm ci` reported 31 vulnerabilities in the lock file as it stands; this change does not touch it.

- Test written first, against a stub returning nothing: `npm test -- tests/craftsman-variants.test.mjs`
  exit 1, 6 failed, 2 passed. The command case failed on `ENOENT scandir .../characters` (nothing
  written), the refusal cases on "Missing expected exception", the usage case on `0 !== 2`.
- `npm test -- tests/craftsman-variants.test.mjs` exit 0 (8 of 8)
- `npm test -- tests/mage-sprites.test.mjs` exit 0 (32 of 32)
- `npm test -- tests/craftsman-sprites.test.mjs` exit 0 (18 of 18)
- `npm test -- tests/invariants/test_node_script_rules.py` exit 0 (`OK (expected failures=1)`).
  Because the case over all scripts is an expected failure, `breaks_of` of that test was also run on
  `scripts/craftsman-variants.mjs` alone: `[]`, exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0
- `npx eslint scripts/craftsman-variants.mjs tests/craftsman-variants.test.mjs` exit 0
- `npx prettier --check` on the two new files and `README.md` exit 0
- The same with `guidelines/coding-node-script.md`, `guidelines/testing.md`,
  `foundations/part_map.md` added: exit 1, warns on those three. `testing.md` and `part_map.md` fail
  on the base too (`git show HEAD:<file> | npx prettier --stdin-filepath <file> --check`, exit 1).
  `coding-node-script.md` passed on the base: the new row is one character wider than the column.
  Left so on purpose, since `--write` realigns the whole table that the parallel branch also edits.
  No test of the gate checks Markdown.
- `python -B .the-way/elements/common/foundation_check.py` exit 0
- `python -B .the-way/instruction-files/check_instructions.py` exit 0 (0 error, 3 warn, 137 info)
- `node scripts/mage-sprites.mjs` exit 0, `git status --short` showed no change under `assets`
- `node scripts/craftsman-variants.mjs` exit 1, `holds no directory craftsman-<label>`
- `node scripts/craftsman-variants.mjs surplus` exit 2 with the `usage:` line
- Not run: `node scripts/mage-sprites.mjs surplus` (the file is unchanged); the full `npm test` (the
  cycle's).

No check ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: the command joins real materials of a full figure, not only the
one-pixel figures of the test. Check: a scratch copy with the committed `mage-1` materials as
`craftsman-1`, beside the real `craftsman/` directory; the command's output compared byte for byte
with the committed `elementalMage/1` and `1-kaftan`. Showed: exit 0, the ten files identical, only
`craftsman/1` and `craftsman/1-kaftan` made.

## Walk through the running product

The change adds a command in a terminal. System: Windows 11, this worktree.

| Case | By what | Verdict |
|---|---|---|
| With no craftsman materials the command refuses and writes nothing | terminal, in the worktree | passed (code 1, message, `git status` unchanged) |
| An argument is refused | terminal, in the worktree | passed (code 2, `usage:`) |
| Real materials of a full figure give plain and kaftan variants; `craftsman/` is passed over | terminal, scratch copy | passed |
| The mage's command and committed variants are as before | terminal, in the worktree | passed |
| Side observation | | none |

Not checked: the drawings page showing craftsman variants (none are committed; left to the slices
that draw them), and Linux or a browser.

## Other places that state what changed

Searched: `mage-sprites|mage-materials` over the repository, `mage-sprites|craftsman-sprites|sprite-sources`
over the skills, the style guide, the foundation and `README.md`, `craftsman|mage` over the
guidelines, the part map and `README.md`.

- Changed: `README.md` "The mage made of parts", `foundations/part_map.md` `build-tools`,
  `guidelines/coding-node-script.md` table, `guidelines/testing.md` (integration test *Files* and
  *Where in code*).
- Only named, outside *Change*: the opening comment of `scripts/mage-materials.mjs` says it reads the
  materials of one mage for `scripts/mage-sprites.mjs`, and it now serves the craftsman too (not to
  be edited now); `foundations/decisions.md:6034` D-539 places the hand-drawn layers of the craftsman
  in `craftsman/`, which still holds for today's craftsman and will meet the `craftsman-<label>/`
  directories once a slice commits them.
- `.claude/skills/loop2-scene-art/SKILL.md:162` speaks of the mage alone and stays true.

Repeats, not merged because the mage's files may not change:

- `scripts/craftsman-variants.mjs` repeats from `scripts/mage-sprites.mjs`: `labelsOf` (there with the
  refusal of an empty list inside), the list `VARIANTS`, the constant `FRAME`, the body of
  `makeVariants` (the description of `variant.json`) and the write loop of `makeSprites`. The
  difference: here `makeVariants` returns an empty list with no materials and `makeSprites` refuses,
  so the committed case passes with none committed. `UsageError`, `readArguments` and the direct-run
  guard are the repetition the node-script guidelines list.
- `tests/craftsman-variants.test.mjs` repeats in shorter form `materials`/`writeMaterials`, `runCopy`
  and the committed case of `tests/mage-sprites.test.mjs`. It depends on no mage file or variant.

Merging them is a task for after task 4 lands.

## Choices

- A new test fixture of one pixel per part, not a copy of the committed mage materials: those go with
  task 4. Cost if wrong: a second small builder to keep.
- `makeVariants` returns `[]` with no materials and the refusal stands in `makeSprites`. Rejected:
  refusing inside and catching in the test, which would match on a message.

## Concerns

- `craftsman-variants.mjs` depends on the exports `readFigure` and `joinFigure` and on the three
  layer names; task 4 is rewriting those files, so `tests/craftsman-variants.test.mjs` has to be run
  after the two branches meet. It also copies `mage-sprites.mjs` and `mage-materials.mjs` into its
  scratch repository; if task 4 adds an import to them, that list grows.

## Reach beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, `rules.md`, the part map's `template.md`,
  `decide_entry.md` and the whole `foundations/part_map.md`: the skill that writes row 1 asks for them.
- `tests/invariants/test_node_script_rules.py`: named by the orchestrator, no change needed (the
  script is a command, not in `MODULES`).

## Working copies

`.runs/executor-1/` (a scratch copy of the three scripts, the skill and materials) under the worktree:
removed. A temporary log `.runs/executor-1.log`: removed. `node_modules` installed by `npm ci` stays
in the worktree for the later slices.

**Unread material:** `foundations/part_map.md`, `task.md` and the decisions of the slice's *Read* were
read; of `task-4-spec.md` lines 70-134. None other.

**Searches not found or unclear:** none
