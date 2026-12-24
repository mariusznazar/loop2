FAIL 54486d4fc68216cd4e9c96e31475118377394b13

Review of the whole change, range `6f6a61a5..54486d4f`, one commit. There is no plan, so no finding comes from a slice.
Blocking: 3 (all Important). Minor: 4. Out of scope: 5 (1 finding, 4 lines of Declined to judge).

# Findings

## Critical

None.

## Important

### 1. The check of the instruction files gives two new warnings

Place: `.agents/skills/loop2-scene-art/SKILL.md:208` and `.claude/skills/loop2-scene-art/SKILL.md:208`.

What is wrong: the new sentence "The movements of gathering stand in `src/browser/sim/data/movements-gathering.ts`, which `movements.ts` takes in." names the second file with no directory, and the check reads it as a path that does not exist.

Why it matters: the base has no warning, so the change ends the clean state of the check, and `whole_change.md` counts a warning of this run as Important within the task. The author's report names "2 warnings" and leaves them.

Evidence: `python -B .the-way/instruction-files/check_instructions.py` on the head: `WARN dead-path … :208 movements.ts does not exist`, twice, exit 0. On the base: 0 errors, 0 warnings.

Fix: write `src/browser/sim/data/movements.ts` in both copies.

Contradiction: no
Slice: none

### 2. D-367 is no longer true and is left as it was

Place: `foundations/decisions.md:14268` (statement) and `:14276` (rationale); the code is `mageDrawn` and `effectsAfter` in `src/browser/view/scene-memory.ts` and `flightOf` in `src/browser/view/scene-timeline.ts`.

What is wrong: D-367 says the scene "places the effect at the place the mage stands or walks to at the previous reading", with the reason that "it stands where that mage stood or was walking to". On a crossing of „Obchód” the change places the effect at the place the character has reached, not the place it walks to, and the icon then follows the character round the prop.

Why it matters: *To do* 3 requires the new behaviour, so the code is right and the entry is wrong. *To do* 6 requires the sentences the change makes untrue to be corrected. The next change to these effects would be made, or reviewed, against a rule the code breaks. The author's search for other places does not name D-367.

Evidence: the change's own test "…, the icon of what was gathered lands on the character" in `tests/view/scene-round.test.mjs:203` expects, on a crossing, the place reached (59.5) and not the target of the walk (77). The comment of `effectsAfter` was rewritten the same way.

Fix: correct the clause in the statement of D-367 and its reason, through the skill that records decisions.

Contradiction: yes — D-367
Slice: none

### 3. The test of `scene-picture-coverage` does not hold "no other action"

Place: `tests/view/gathering-movements.test.mjs`, the first test, the map `taken`.

What is wrong: for the other actions the test reads one movement only, `chooseMovement` with the target `null` and the phase `place`. A movement of gathering that another action plays for one of its targets, or on its way, is not seen. The plays of states that are no action are not read either.

Why it matters: *To do* 4 asks for this guard, and the widened invariant says "a movement of gathering that no other resource and no other action names", with the method `test` and "Violated: no". Rows by target are the very form this change uses for gathering, so they are the likely way for another action to take such a movement.

Evidence: `review-whole-probe-coverage.md` beside this report. With „Wytwórz — Opatrunek” playing the movement of moss and „Wyrzuć” playing the movement of the herb on its way, the file gives 4 pass, 0 fail.

Fix: gather the movements from every row of `PLAYS`, its `targets` and both phases, except the rows of „Zbierz” and „Obchód”.

Contradiction: no (the data on the head keep the invariant; its test does not hold the whole of it)
Slice: none

## Minor

4. `tests/view/drawings-page.test.mjs:33`: the comment "The page's own pictures, which the command puts under `pictures/` beside the page." lost its constant and now stands over `CANNOT`. It describes a directory the change removed.
5. `scripts/drawings.mjs:90`, `checkPicturesOfData`: the name is cut with `address.slice("/sprites/".length)` and the prefix is not checked. `pictures/` has the same length, so by reading, an address `pictures/<name of a sprite>.png` would pass although nothing is copied there now. Every address in the data comes from `spriteOf`, so nothing fails today and no hostile input reaches it. Not run as a probe.
6. `tests/invariants/test_application_build_drawings.py`: the removed cases took with them the one where a name differs from its file only in the case of its letters. No case for `/sprites/` replaces it, while the code still says names are compared as they are written.
7. `foundations/decisions.md`, after D-364: two blank lines where the file has one.

## Out of scope

8. Minor, beyond the task: at the far side of the bush the wolf that attacks runs through the character for about 200 ms before it stands on its left. D-316 accepts this ("at the right edge the creature runs in past the mage to its left"), and the task may not change D-316. „Obchód” makes it more frequent.

# Declined to judge

- The side from which a creature runs in: it belongs to D-316, which the task leaves alone.
- The sheets of the bend that nothing plays any more and the page still loads: settled by Q3.
- `src/browser/drawings/` still named by `sprite-file-content`: the check of that directory stays in the command, so the entry agrees with the code.
- With reduced motion, the icon landing at the new place of the character when the next „Obchód” is elsewhere: it follows from *To do* 3.

# What was checked against the requirements

- *To do* 1: seven resources, seven movements, „Obchód” the same as „Zbierz”. In the recording and the pictures they differ in posture and rhythm on both characters.
- *To do* 2 and 3: read in the code and probed. The creature, the archetype met, the glow, the badge, the fall and the effects all take the place reached. Exception: none found.
- *To do* 5: no use of the trial movement, its picture or its directory of pictures is left in code. Finding 4 is the one leftover in a comment.
- Trust boundary: the pictures of `assets/sprites/` still go through the check of pixels; the page's own list of pictures is gone, which narrows the input. Refusals of `#`, `?`, `%`, of a missing file and of a file with more than pixels stay in code. Findings 5 and 6 are what I found there.
- Reserved choice: none taken. Irreversible operation: none. Screenshot in the commit: none. Code made for a test: none found.
- Size: no function or file over a threshold; the largest changed code file has 755 lines.
- The author's walk through the running game: its judgment that a user sees the change is right and its cases follow the task. I judged the appearance from its recording and pictures and did not run the game or a browser.
- Changed invariant tests: `tests/invariants/test_application_build_drawings.py` (cases of the trial movement and of the page's own pictures removed, the case of `#` and `%` moved to `/sprites/`) and a new test of `scene-picture-coverage` in `tests/view/gathering-movements.test.mjs`. The removals follow from *To do* 5.

# Checks

| Check | Result |
| --- | --- |
| `git rev-parse HEAD`, pin of `.the-way` | both as the handoff gives |
| `check_instructions.py`, head / base | exit 0 with 2 warnings / exit 0 with 0 warnings (finding 1) |
| `foundation_check.py`, head | 0 errors |
| `node scripts/build.mjs`, head worktree | first run failed, no `node_modules` in the worktree (my setup); second run ended and wrote `dist/`, which the tests below used |
| `node --test --test-concurrency=2` on `gathering-movements`, `scene*`, `drawings*` under `tests/view/` and `tests/mage-sprites.test.mjs` | exit 0, 578 pass, 0 fail |
| `test_application_build_drawings.py` | 13 tests, OK |
| `node tests/quality/eslint-size-rules.mjs`, head / base | exit 0 and 0 over a threshold / the same |
| Probe of continuity, `review-whole-probe-continuity.mjs`: 400 random runs, 10 000 readings | 0 jumps of the character at a reading, 0 moves faster than a walk, 0 instants drawn differently when asked twice, 0 changes of pose at a reading that repeats the same action |
| Probe of coverage, `review-whole-probe-coverage.md` | the test stays green with the invariant broken (finding 3) |
| How much of a prop the figure covers, both characters, both sides | at most 0.503 of its pixels (stone), under the two thirds the test allows |

Not run: the full suite (the CI's), the type check and the linter on their own, the mutation run. The change to `src/browser/sim/` is data with no logic, for which the testing guideline lets the mutation run be left out.

The probe of continuity imports `./head/tests/view/scene-timeline-fixture.mjs`; to run it again, place it beside a built worktree of the head named `head`.

# Reaches beyond the dispatch

- The pictures and the recording of the author, downloaded from the public repository of screenshots, to judge the appearance. The pictures `napasc-przy-*.png` were downloaded and not opened.
- `the shared memory queue script of the computer`, to see how the queue waits.
- D-349, D-415 and D-532, for the size of the scene, the maker's choice of a movement and the memories of the scene.

# Working copies

All stood in `.runs/review-whole/`: the worktrees `head` (54486d4f) and `base` (6f6a61a5), each with a junction `node_modules` to the one of the reviewed worktree, the downloaded pictures and scratch files. The junctions, both worktrees and the directory itself were removed, and `git worktree prune` was run; nothing is left.

# Unread material

Decisions of the index read whole: 19 (D-18, D-271, D-316, D-317, D-318, D-319, D-349, D-364, D-365, D-366, D-367, D-415, D-532, D-540, D-541, D-600, D-710, D-711, D-720). The index listed 120 decisions in full and 390 by heading; I read the index whole.

- `guidelines/styleguide-browser-view.md`: not read whole, only the parts the change touches.
- `guidelines/testing.md`: read, but for a break of a few characters between two reads.
- The part-map entry of `build-tools`: its description and the start of its list of files read, the rest not.

# Searches not found or unclear

- Sentences in the foundation, the guidelines, the skills, `README.md`, `src/`, `scripts/` and `tests/` that still tell of the bend, of the trial movement or of its picture: found only true ones, and finding 4. The words of D-318, "bending it no more than „Zjedz” does", are old but still true.
