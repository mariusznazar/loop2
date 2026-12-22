# Spec — Spotkanie rzemieślnika — gracz poznaje rzemieślnika eksploracją na mapie przed Zboczem — granią i zakłada postać tego archetypu z własną postacią na scenie

- Task: `.runs/task-cycles/spotkanie-rzemieslnika/task.md`
- Open choice: where the inputs of the script that joins the craftsman's body and outfit lie in the repository, and whether the list of `sprite-credits` names them; and what that script reads and writes PNG with.

## Intent

The craftsman's four sprite files are made on a computer, before the commit, from the base
character of Pixel Crawler and an outfit drawn by hand over each of its frames (task, *To do* 8).
This spec says where those inputs are kept, what the script is made of and how the finished files
are held to their inputs, so that anyone with a clone of the repository can change the outfit and
make the files again. Everything else in the change is settled by the task and stays outside this
spec.

## Goals and non-goals

Goals:

- the inputs are kept in the repository, and no build and no container takes them;
- one command makes the four finished files from them, and a test notices when the files and the
  inputs no longer agree;
- no new package, and no second copy of the PNG code.

Non-goals:

- a general tool for any archetype: the script makes the craftsman's four sheets and takes no
  options; a later archetype may widen it;
- a check mode of the script, a watch mode, or a run of the script in the build or in the container;
- any change of the skill `loop2-scene-art`, of the build, of `Dockerfile` or of `.dockerignore`;
- a new line in the game's credits.

## Constraints

- The script is an `.mjs` file directly in `scripts/`, of the kind `node-script`, on the exemplar
  `scripts/measure-passwords.mjs`, and keeps both rules of the kind (task, *To do* 10).
- The finished PNG files lie directly in `assets/sprites/`; the script does not run in the image's
  build (*To do* 8).
- The build copies each `.png` file lying directly in `assets/sprites/` (`copySpriteFiles` in
  `scripts/static-files.mjs`) and nothing from its subdirectories. `Dockerfile` copies the whole of
  `assets/sprites/` into its build stage, and `.dockerignore` keeps every other directory of
  pictures out of the build context.
- A picture keeps pixels alone (D-271, `sprite-file-content`); the outfit's colours come from the
  packs' palettes (projected D-271).
- By the part map, `build-tools` does not depend on `agent-workflow`, and the test of
  `cross-part-imports` fails on such an import until the map allows it. The map already holds a pair
  of parts that depend on each other: `account-server` and `build-tools`.
- No tracked file names a path on the author's disk or a file of the predecessor game's repository
  (`tracked-file-private-paths`, `tracked-file-private-names`).
- The repository is public.
- The body in the pack's sheets has only wholly opaque or wholly transparent pixels, and is not
  placed as the mage is: its lowest row is 47 in the frames of standing (the mage's is 63), between
  45 and 47 in the frames of running, 47 in the six frames of gathering, and between 47 and 54 in the
  frames of dying. The shift is therefore given for each frame, not for each sheet.

## Decisions

### 1. The inputs lie in `assets/sprite-sources/craftsman/`

A new directory beside `assets/sprites/`, eight PNG files, two for each finished sheet:

| Finished file in `assets/sprites/` | Body | Outfit | Frames of 64 × 64, side by side |
|---|---|---|---|
| `craftsman-idle.png` | `body-idle.png` | `outfit-idle.png` | 4, from `Idle_Side` |
| `craftsman-run.png` | `body-run.png` | `outfit-run.png` | 6, from `Run_Side` |
| `craftsman-bend.png` | `body-bend.png` | `outfit-bend.png` | 6, frames 0–5 of `Collect_Side` |
| `craftsman-death.png` | `body-death.png` | `outfit-death.png` | 8, from `Death_Side` |

- A body file is a strip cut from the pack's sheet by the `cut` command of the skill's
  `sheet-frames.mjs`, every pixel unmoved and unchanged. Only the frames the game uses are kept: no
  whole sheet with unused frames, no other direction, no `.aseprite` file.
- An outfit file has the size of its body file and is transparent wherever the body shows through.
  It is drawn in the body's own frame, before any shift, so that the two lie on each other exactly.
- The names of the finished files follow the mage's (`mage-idle.png`, `-run`, `-bend`, `-death`).

Rejected:

- *A subdirectory of `assets/sprites/`.* The build passes over it today, but only because the copy
  does not go into subdirectories; it would go into the image's build stage, and it would fall under
  `sprite-credits`, which speaks of the pictures "under `assets/sprites/`".
- *Beside the script, under `scripts/`.* `Dockerfile` copies `scripts/` whole, so the inputs would
  enter the build stage.
- *The body outside the repository, its place given to the script as an argument.* It keeps the
  pack's strips out of a public repository, but the files could be made again only on a computer that
  has the pack, and no test could compare them with their inputs.
- *Inputs as letter grids, as `grid.mjs` writes them.* A change would read well in a diff, but the
  script would need a second format. The outfit can still be edited as a grid with the skill's
  commands and turned back into PNG.

Cost if wrong: low. Moving the directory changes one path in the script, one line of the part map,
one sentence of `README.md` and one decision.

### 2. The list of `sprite-credits` does not name the inputs

The list in `README.md` and the table `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` get the four
finished files, all from Pixel Crawler. They do not get the inputs, which are not pictures of the
game: no player receives them. The invariant's wording stays. The pack asks for no credit from this
game, so the credits section stays as it is.

`README.md` still says where the inputs come from, in the sentence about Pixel Crawler: that
the craftsman's files are joined from the pack's base character and an outfit drawn by hand for this
game, where both lie, and the command that joins them. The inputs are written there by their
directory, not as files of `assets/sprites/`, so the test that reads the list does not take them for
sprites.

Rejected: *naming the inputs in the list* — the list would say of files the build never copies that
they are the game's pictures, and its test would have to read a second directory. Cost if wrong: one
sentence and eight rows of a test's table.

### 3. The licence allows the use, and says nothing of a public repository

What the sources say:

- The fact `pixel-crawler-terms`: no credit is needed except with a saxophone solo; the arts may be
  altered; they may be used in commercial products "or any other project where they are functional";
  they may not be sold as a final product.
- `Terms.txt` in the downloaded pack agrees, and adds that altered assets may not be sold without
  the author's permission or marketed as a final product. It has no point about the saxophone.
- The repository already holds, in public, frames of the same pack moved unchanged: the chest, and
  the pictures composed of its sprites.

Conclusion: keeping the four strips is a use in a project, with no sale, and it is of the same kind
as what the repository already does. It is accepted, limited to the 24 frames the game uses.

What stays unknown: neither text says whether the pack's graphics may be passed on in source form,
such as in a repository anyone may read. The silence is not a permission, and the new decision
says so. The repository holds no word from the author on it.

Cost if wrong: the body strips are removed and the script takes their place as an argument (the
third rejected way of decision 1); the finished files stay, as the mage's do. Removing the
strips from git's history would be a separate, costly step.

### 4. PNG is read and written by the code of the skill `loop2-scene-art`

The script imports `readPicture` and `writePicture`, and what else it needs of the pixel helpers and
of the refusal type, from `.claude/skills/loop2-scene-art/`. The part map lets `build-tools` depend on
`agent-workflow`. The code needs only Node.js, writes pixels alone, refuses a damaged file by name,
has tests of its own, and does nothing when it is imported. The copy under `.agents/` is not
imported; a test already keeps the two copies the same.

Rejected:

- *Moving the picture code to `scripts/` and letting the skill import it.* The dependency would
  follow the direction the map already has, but both copies of the skill would lose files, every
  script of the skill and its tests would change, and the moved code would come under the linter,
  which D-29 leaves off it on purpose. That is too much for one script.
- *A PNG reader and writer of the script's own.* Over two hundred lines that exist already, to be
  kept right in two places.
- *Running the skill's commands as processes.* The part would depend on the skill all the same, and
  the import test would not see it.
- *A library from npm.* A choice of technology the task does not settle, and nothing needs it.

Accepted with it: the two parts depend on each other, and a change of the skill's picture code can
break the script. The test of decision 6 notices that. Cost if wrong: low; the imports are in one
file.

### 5. The script is `scripts/craftsman-sprites.mjs`, in three units

- **The table of sheets** — data: for each of the four sheets, its name, its number of frames and,
  for each frame, the shift in whole pixels across and down that puts the figure where the mage's
  figure stands. It depends on nothing. The shifts are set by hand and are part of the drawing work.
- **The join of one sheet** — a function that takes a body picture, an outfit picture and the
  shifts, and returns the finished picture. It touches no file. In each frame an opaque outfit pixel
  replaces the body's, a transparent one leaves it, and then body and outfit move together by the
  frame's shift. It refuses, naming the sheet and, where there is one, the frame:
  - a body and an outfit of different sizes, or of a size other than the table's frames give;
  - an outfit pixel that is partly transparent;
  - a shift that would push a visible pixel out of its frame.
- **The command** — `node scripts/craftsman-sprites.mjs`, with no arguments. It finds the
  repository from its own place, not from the working directory, joins all four sheets, and only then
  writes them to `assets/sprites/`, so a refusal leaves every file as it was. It ends with code 0
  and names the files written, or with code 1 and the reason on standard error. Any argument is
  refused with a message, a line starting with `usage:` and code 2, and nothing is written. The work
  starts only when the file is run directly.

The table, the join and the reading of arguments are exported for the test.

Rejected: *an option that only compares* — the test does it, in the gate. *Shifts kept in the outfit
files, by drawing the outfit already moved* — body and outfit would no longer lie on each other while
the outfit is drawn.

### 6. A test holds the finished files to their inputs

`tests/craftsman-sprites.test.mjs`, a Node test, as `tests/password-measurement.test.mjs` is for the
exemplar, belonging to `build-tools`. It checks that:

- each finished file has, pixel by pixel, what the join makes of its inputs. Pixels are compared,
  not bytes, because another version of Node.js may compress the same pixels differently;
- each colour of the outfit files is held by a visible pixel of a picture in `assets/sprites/` other
  than the craftsman's own;
- the figure in each frame of `craftsman-idle.png` lies within columns 16–47 and rows 30–63
  (*To do* 8);
- the join replaces, keeps and shifts pixels as decision 5 says, and gives each of its refusals, on
  small pictures made in the test.

The two rules of the kind `node-script` are held by the kind's own test and review, not here. That
test runs the scripts in a copy that must also hold `.claude/skills/loop2-scene-art/`, because this
script imports from it.

Rejected: *trust in the author to run the script* — an outfit changed without a new run would pass
unseen. Cost if wrong: one test file.

### 7. The new directory is no trust boundary

`assets/sprite-sources/` belongs to `browser-view`, as the other pictures do, and does not enter
that part's *Trust boundary*. Its files reach no player and are read only by the script, on a
developer's computer; what comes from the pack passes through the skill's reader when it is cut,
which writes pixels alone. The finished files enter the boundary `assets/sprites/`, whose review
stays as D-273 gives it: four more PNG files do not change it.

Rejected: *listing the directory as a boundary* — it would ask for a refusal rule and a permanent
test of files no player gets.

### 8. Override after the review: the body strips are not committed (until the human answers otherwise)

Set by the human's day advisor on behalf of the human, after the spec's review. It replaces decision 1 for the body strips, and every part of decisions 3 and 6, of *Foundation entries* and of *Goals* that rests on the strips being in the repository.

- The script takes the directory of the body strips (`body-idle.png`, `body-run.png`, `body-bend.png`, `body-death.png`) as its one argument. Without it, with more arguments or with a directory that does not hold them, it refuses as decision 5 says (code 2 with a `usage:` line for a bad call).
- The strips are never added to any commit, a local one on the task branch included, because the branch's history is pushed to a public repository. While the cycle works they lie under the ignored `.runs/craftsman-body/` of the task's worktree, cut from the pack with the `cut` command of the skill.
- The outfit layers, drawn by hand for this game, are committed in `assets/sprite-sources/craftsman/` (`outfit-*.png`), with the finished files in `assets/sprites/`.
- The test does not compare the finished files with their inputs. It keeps the checks of the join on small pictures made in the test, the colours of the outfit files and the bounds of the idle figure.
- `README.md` says how the strips are cut from the pack and how the script is run.
- The made change stays such that a later answer "a" adds one small piece alone: the four strips in `assets/sprite-sources/craftsman/`, that directory as the default of the argument, and the test that compares the finished files with their inputs.

### 9. The human's answer: the body strips are committed

The human answered the question of decision 8, relayed by the day advisor on 2026-12-22: „apropo pytania o klatki - to tak, dodaj”. The 24 unchanged body frames of the pack Pixel Crawler are committed in `assets/sprite-sources/craftsman/`, the script reads them there when no directory is named, and a test compares the committed sheets with the inputs. It replaces decision 8. The request says it is the human's decision.

## Foundation entries

Only those this choice brings; the task names the rest.

- **Decision, new** — "Where do the layers of a joined sprite lie, and what joins them?": the body
  strips and the outfit of the craftsman lie in `assets/sprite-sources/`, which no build reads; a
  script run before the commit joins them into the files of `assets/sprites/` with the picture code
  of the skill `loop2-scene-art`; the finished files hold exactly what the join makes. It derives
  from D-271 and is based on `pixel-crawler-terms`; it holds the rejected ways and what the terms
  leave unsaid. Scope: browser-view, build-tools, agent-workflow.
- **D-271, changed** — as the task words it; this choice adds nothing to that wording.
- **Part map, `build-tools`, changed** — its description says that it joins the craftsman's sprite
  files and why it may depend on the skill's picture code; *Depends on* gains `agent-workflow`;
  *Files* gains `tests/craftsman-sprites.test.mjs`. The source of the dependency, this spec under the
  task's second carried question, goes into the commit message.
- **Part map, `browser-view`, changed** — *Files* gains `assets/sprite-sources/**`; *Trust boundary*
  stays.
- **No change** — the invariants `sprite-file-content`, `loop2-container-sprites` and
  `sprite-credits`, D-273, the fact `pixel-crawler-terms`, and the table "External context", which
  already has the pack.

## Left to the maker

- The drawing of the outfit, frame by frame, and the shift of each frame, within the bounds above
  and the accepted trial's colours.
- The names of the exported functions, the wording of messages and the split into helper functions.
- Which of the skill's small helpers the script imports besides reading and writing.
- The wording of the sentence in `README.md` and of the foundation entries.
- The order of the work, and whether the finished files come in the same commit as their inputs.
