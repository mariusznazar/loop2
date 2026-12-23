PASS a6b2c9eb631d1d78a1e94cfcb03d8fc7ee327c0d

# Review of the return step — Scena na three.js

Range: `git diff 65548c12..a6b2c9eb`, one commit; HEAD is a6b2c9eb and the tree is clean.

## Findings

Critical: none. Important: none. Out of scope: none.

### Minor

1. **D-322, *Verification* (`foundations/decisions.md`): "coming out of the forest" is dropped with no successor.** The base clause said the icons come "out of the forest"; the new one says "one after another", and neither the pair nor the list of what the agent compares names the forest. The entry's sentence still requires it ("comes out of the forest on a plaque"). It is held by a test, so WAY-419 does not make it blocking: `tests/view/scene-landscape.test.mjs:205` checks that each starting place lies in the crown of a tall pine at both scales, and `scene-timeline-moments.test.mjs:67` that the plaques start at those places. The first of the two carries no `decision:` line, so a reader who starts from the entry does not find it. The return report does not name this removal. Fix: put "out of the crown of a tall pine" back in the clause and quote D-322 in the landscape test.
2. **D-555, *Verification*: the entry has no pair of examples, and its list omits two cases its sentence names, "after its pictures have loaded" and "after a load".** The report says tests hold all of the entry. They do: `scene-host.test.mjs` "pictures that come while the player is on another screen…" and "a new game view begins with a first draw…", and `scene-host-failures.test.mjs:231`. The base pair did not name them either. Fix: add the two cases to the list.

## Declined to judge

- Whether the human said what D-415 records: the source is a message relayed to the orchestrator. I compared only the text.
- The look of the scene in a browser: the commit changes only comments in code and stylesheets.

## What was compared

- **D-415:** the new words are those of the return handoff, no more. They limit the confirmation to the colours of the light and of the effects and to later correction, and say the frost is not confirmed. No name of a person.
- **D-349:** "frame" agrees with the stylesheet (672 × 304) and with `SCENE` (336 × 152). Every quotation of it is updated.
- **D-421:** agrees with `styles.css` (the rule for `.camp-member img, .camp-fire img`, the keyframes `scene-frames`) and `character-screen.css:293`.
- **D-311:** agrees with To do 14 and the code. The end is told at once where the scene is not drawn, still waits for its pictures, stops being drawn or motion is reduced; leaving the screen is covered by "at an entry". In a background tab a timer tells the end.
- **The `tests:` clauses of the other entries:** I compared each part moved out of a pair with the assertions of the tests, not their names: D-271, D-314, D-315, D-316, D-317, D-319, D-322, D-364, D-365, D-372, D-373, D-550, D-551, D-552, D-553, D-555. Apart from finding 1, each removed part has an asserting test or stays in the pair. The cut of the wolf's effects, named in D-317, is held by `scene-memory.test.mjs:219`.
- **Moved to the comparing agent:** the frost over the tint, the place of the cold layer and its brightness, and the value of the grey each stand in a pair.
- **Other places:** I repeated the search for the size, "scene's picture", "scene-frames", D-415 and D-421 in tracked files. No stale statement found. The two copies of `loop2-scene-art/SKILL.md` are identical.
- **Own-work check and walk of the author:** the requirement named fits the weakest place. "Alters no behaviour" is right: only comments and `decision:` lines changed outside the foundation and the skill. No screenshot in the range, no invariant or invariant test changed, no reserved choice taken.

## Checks

- `git -C .the-way rev-parse HEAD`: equal to the gitlink.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `node --test` on `forest-scene`, every `tests/view/scene*.test.mjs`, `world-area`, `world-look`, `end-window-game`, `run-screen`: 414 passed, 0 failed. It ran on the `dist/` found in the worktree; I did not rebuild.
- `python -B -m unittest discover -s tests/invariants -p test_application_build_output.py`: 9 tests, OK.
- `npx prettier --check` on the changed `.mjs`, `.tsx`, `.css`: all match. `git diff --check`: exit 0.
- Not run, as the handoff says: the full gate and a `progression` measurement. No mutation of the code was run; the tests were judged by reading. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `spec.md`, headings and first words of each paragraph: to judge D-311 and the hidden scene.
- `return-handoff.md` and the lines on D-415 in `cycle.md`: the source of the text of D-415.
- The tests named above and `styles.css`: to verify the clauses.

## Working copies

`.runs/review-return/` (scripts of search, outputs), removed.

## Unread material

- `task.md`: read to the first projected entries of *Decisions in play*; the rest not read.
- `spec.md`: only as named above.
- *Rejected* of D-271: its last lines not read.

## Searches not found or unclear

none
