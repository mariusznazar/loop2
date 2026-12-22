# Executor report: slice 26

**Status:** done

## Commits and files
- `e8a86f26` docs: D-539 changed. `foundations/decisions.md` +6 -6.
- `ead113e3` feat: strips committed, default directory, comparing test.
  - `assets/sprite-sources/craftsman/body-{idle,run,bend,death}.png` (new, binary)
  - `scripts/craftsman-sprites.mjs` +12 -17
  - `tests/craftsman-sprites.test.mjs` +74 -9
  - `README.md` +1 -1

## Checks
- Failing first: `npm test -- tests/craftsman-sprites.test.mjs` with the new tests and the old script: exit 1, 17 pass, 1 fail ("with no argument the script joins the committed strips and layers into the committed sheets", `2 !== 0`, "expected one argument ... got 0"). The named-directory test passed already, as that behaviour existed.
- `npm test -- tests/craftsman-sprites.test.mjs` after the last edit: exit 0, 18 pass, 0 fail, 0 skipped.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run after the D-539 edit and again with all files added).
- `npx prettier --check` on the two `.mjs`: exit 0. `npx eslint` on the two `.mjs`: exit 0.
- Added: `npm test -- tests/invariants/test_node_script_rules.py`: exit 0 (2 tests, 1 expected failure, the known one).
- Not run: full gate and `progression` (handoff). No CI result: nothing pushed.

## Own-work check
Requirement most likely unmet: the strips are committed byte for byte. Compared the blob id in the index of each of the four files with `git hash-object --no-filters` of the file in `.runs/craftsman-body/`: all four equal.

## Walk
Alters no behaviour a user sees in the running product: the sprite files of `assets/sprites/` did not change, and the script is a developer's command.

## Choices
- The comparing test runs the real command in a temporary copy of the script, the skill's picture code and the committed inputs, so it writes nothing into the repository. Rejected: comparing through `joinSheet` in the test (would repeat the script's file names and not exercise the default); running the command in the worktree (rewrites real sprites while other test files read them). Cost if wrong: the test copies three paths, and a new import of the script from elsewhere needs a path added.
- D-539: the Rationale says the strips stand there "by the human's choice", without a date; the Rejected now holds "the strips in no commit". The entry is marked nowhere else; the request has to name it as the human's decision (spec, section 9).
- Changed tests, cause in the requirement: "the argument is one directory: none or more than one is a usage error" became "at most one directory: more than one is a usage error"; "the command with no argument refuses with a usage line and writes no sprite" was replaced by the test that runs it with no argument and expects the committed sheets (spec section 9: the script reads the committed strips when no directory is named).
- The comparing test carries `decision: D-539` with the sentence on joining body and outfit into the finished files.

## Reaches beyond the dispatch
- `.the-way/elements/decisions/skill/{read,decide_entry}.md`, `template.md`, `common/way_of_working.md`, `common/rules.md` (the last two in one output; `read.md` only as far as its preview), for the decision edit.
- `foundations/environment_facts.md`, `pixel-crawler-terms`: to keep the Rationale true.
- D-271's binding sentences and `foundations/part_map.md` around the craftsman's entries; `Dockerfile` and `.dockerignore`: the build copies no `assets/sprite-sources/`, so the strips stay out of the image.
- `spec.md` section 9 (and the lines around section 8 that the search printed).

## Working copies
None made by hand. The tests make temporary directories under the system temp and remove them. Scratch scripts and logs are in the session scratchpad.

## Other places that state what changed
Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg`: `craftsman-body|craftsman-sprites|sprite-sources|D-539|strips`, the phrases "stand/lie in no commit", "not committed", "never committed", "one argument, the directory", "directory of the body strips", "strips of the body/base character are not", with `\s+`/`-U` for the last group.
- Changed: the header comment and usage line of `scripts/craftsman-sprites.mjs`, `README.md` (paragraph on the graphics of `assets/sprites/`), D-539, the tests.
- Unchanged and still true: `guidelines/testing.md` (integration test list), `guidelines/coding-node-script.md` (table), `foundations/part_map.md` (build-tools paragraph and files), D-271.
- Guidelines and the part map held no sentence saying the strips stand in no commit.
- Code taken over: none. The path of the craftsman's sources in the script is now one function, used for the default and for the outfit layers.

## Unread material
`guidelines/testing.md`, `guidelines/coding.md`, `coding-node-script.md`, the scene-art and record-decision skills: read whole. `read.md` of the decisions skill: preview only.

## Searches not found or unclear
- README's statement that the 24 frames are cut unchanged from the pack rests on the handoff and spec; the pack lies outside the repository and the cut was not compared here.

## Problems observed
None.
