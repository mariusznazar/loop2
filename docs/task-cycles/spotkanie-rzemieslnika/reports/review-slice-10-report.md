PASS 42297522503459e80ff129aad15a82dbdb0d1e34

# Review of slice 10, range 66ef1391..42297522

No blocking finding. The shape, the version, the load's refusals, the defaults and the three hand-built Understandings do what the slice's Goal asks.

## Critical

None.

## Important

None.

## Minor

1. **D-128 and the craftsman's row can be read against each other.** `src/browser/sim/data/archetypes.ts:20-21,64` gives the archetype a field `revealedBy`, documented as "The event that brings the archetype into the Understanding", with `{ kind: "met", archetype: "craftsman" }`. D-128, which this task changed, says "What reveals an archetype stands in the data of the game map that places its figure", in contrast to actions, items, conditions and creatures, where it stands beside the thing. The plan's Goal mandates the field.
   - Why Minor: nothing D-128 forbids is done. The row holds no map or place, so moving the figure stays a change of map data alone (the entry's "complies" case), and the field's working effect today is only to keep the archetype out of a new game's Understanding.
   - Why it matters: a reader who takes D-128 literally would look for the event in the map data, or remove the field as a departure; the next archetype's author has two places to fill and nothing that says how they divide.
   - Suggested: before the request, one sentence in D-128 (the archetype's own data say only that it is met; the map says where), or a narrower comment on the field. Slice 20, which adds the map data, is the natural place to check it again.
2. **A test title is left behind.** `tests/sim/understanding-order.test.mjs:150` still reads "in all five lists", in a file whose header (line 1) and other titles now say six. The case does assert growth of only five (`GROWING`) and the order of all six (`KINDS`), so the title should say so. The author's search did not list this place.
3. **Four behaviours of new code have no test yet.** Mutations 9, 10, 14 and 15 of `reports/review-slice-10-probes/mut.mjs` survived the six focused test files:
   - `newMapRun` sharing the caller's figure instead of copying it, and dropping a given figure (`src/browser/sim/run.ts:273`);
   - `isEmpty` not counting archetypes (`src/browser/sim/understanding.ts:653`);
   - `sameRevelation` not comparing the archetype (`src/browser/sim/understanding.ts:442`).
   No caller reaches any of them until the meeting is made, and the author says so (concerns 2 and 3). Slice 20 needs a case for each: a meeting that is the only discovery of its minute covers `isEmpty`, and a figure that arrives in the started map run covers the option. Were `isEmpty` wrong then, a meeting alone would neither stop the map run nor enter the Understanding.

## Out of scope

None.

## Declined to judge

- A document whose Understanding holds no archetype loads (probe: `[]` gives `ok`), and one with a character whose archetype its Understanding lacks loads too (`["craftsman"]` with a mage in the team gives `ok`). Task point 11 requires both refused; the slice's Goal does not hold them, and the author's report says the orchestrator gave them to slice 11. I did not check this against the plan, which the handoff does not name. They must exist before the request.
- `createCharacter` refusing an archetype the Understanding lacks: given to slice 12 by the same statement.
- The sentences on D-213's exception in `guidelines/coding-saved-game.md` and over `game` in `saved-game.ts`: they go with those refusals.
- `hasNatureEnergy` and `figure` having no reader and no caller that passes them: slices 12 and 20 by the Goal.
- A saved figure of an archetype the Understanding already holds, or of the mage, loads as it stands: well formed though today's rules would not make it (D-213), and it costs only its own player.

## Trust boundary: `src/browser/sim/saved-game.ts`

Probe `reports/review-slice-10-probes/probe.mjs` on a real started game, 41 documents, no exception thrown:
- the Understanding's archetypes: `toString`, `__proto__`, `constructor`, a nested list, `null`, an object posing as a list, a text, a hole in the list, a repeated name, 100 000 repeats and an own `__proto__` key are all `shape`; `["craftsman"]` loads as it stands;
- the figure: inherited names, a list as the archetype, a missing, extra or `__proto__` key, a tile off the map, a text or fractional coordinate, and `[]`, `false`, `0`, `""` are all `shape`; `null` and a figure on a tile load;
- `hasNatureEnergy`: `0`, `1`, `"true"`, `null`, `{}` and `[true]` are `shape`;
- a held discovery without its sixth list is `shape`, a full one loads.

The version is raised with the shape, and version 24 has its small document, refused as `version`.

## Checks

Run in a worktree of the head commit with its own `npm ci`.

- `node scripts/build.mjs`: exit 0
- `node --test <file>`, exit 0: `tests/sim/` saved-game (79 pass), actions (35), discovery (67), repertoire (34), understanding-order (6), body (40), saved-game-suppression (5), saved-game-tiers (7), saved-game-spells-cast (3), knowledge-seen (10), encounters (30), purity (3), simulation-inputs (2), saved-game-admitted (13), over-limit (8), map-run-repeatability (3); `tests/balance/` engine (11), agreement (21); `tests/view/scene-picture` (81)
- `node --test <file>`, exit 1, as the Goal announces for slice 11: saved-game-pieces (1 fail), saved-game-spells (2), previous-programs (2). Only these cases fail; I read their names and the literals `24` in the first two files, not each full failure text.
- `python -B scripts/test.py` with `tests/invariants/test_simulation_isolation.py`: exit 0; with `tests/quality/test_function_and_file_size.py`: exit 0
- ESLint and Prettier `--check` on the changed TS and MJS files: exit 0, all matched
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- 15 mutations of the built files against six test files: 11 killed, 4 survived (Minor 3). Among the killed: the uniqueness and data check of the sixth list, its order on load, both new fields' type checks, the figure's tile and archetype checks, the default of nature energy, a new game holding every archetype, and `discover` dropping the held archetypes. The run went in the background and I did not time it exactly; it may have passed 15 minutes. The mutations run one at a time, and nothing I saw stops them running in parallel on separate copies.

The first `agreement` and `test_simulation_isolation.py` runs overlapped the mutation run, so I ran both again on the restored build; the results above are of the second run.

Not run: the full gate and a `progression` measurement (the handoff's limits). StrykerJS, which `guidelines/testing.md` asks of a reviewer for changed simulation files: its first run needs every listed test to pass, and three listed files fail until slice 11; the hand-made mutations stand in for it on the changed lines only.

## The author's report, checked

- Changed invariant test: `understanding-order` now covers six lists. The change follows the changed invariant and weakens nothing: the five lists keep their growth check, and the sixth is held, carried and reversed with them.
- Edits outside the plan's *Change* (`discovery`, `encounters`, `understanding-order`, `knowledge-seen` with its test) follow from the sixth list; expected values are written out by hand.
- Own-work check: fits the weakest place, the load asking for a new game's archetypes; my probe repeats its result.
- Walk: "no behaviour a user sees changes" agrees with the diff, save for the discarded saves of version 24, which it names.
- No code made for a test's input, no reserved choice, no screenshot in the range, no operation that cannot be undone.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-541, D-542, D-543: what a meeting is, for Minor 1 and the figure.
- `task.md` points 3, 4, 6 and 7, and a search of it for D-128 and the data of maps and archetypes: whether the task settles where the revealing event stands.
- `src/browser/sim/data/skills.ts`, `items.ts`, `creatures.ts` (declarations): the author's claim that the type cycle is broken as `skills.ts` breaks it; true.
- `git log -S` for the changed sentence of D-128: it is of this task (550c2b37).

## Working copies

`.runs/review-slice-10/` held a worktree `wt`, scripts and logs. The worktree was removed with `git worktree remove --force` and pruned, and the directory deleted. The mutation script and the load probe are kept in `reports/review-slice-10-probes/`; both run from the root of a built checkout.

**Unread material:** `guidelines/testing.md`, `guidelines/coding.md` and the named entries were read whole except the opening section of `guidelines/coding.md` before "Rules" (its first lines read) and the middle of D-206's verification text. Of `tests/sim/saved-game.test.mjs` I read the diff, not the ranges the plan's *Read* names.

**Searches not found or unclear:** whether slices 11 and 12 hold the refusals of point 11, which only the author's report states.
