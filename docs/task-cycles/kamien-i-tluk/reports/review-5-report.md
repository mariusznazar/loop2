FAIL 0119bd863b0716c86fa1ffd963ed42f36947fae9

# Review of Slice 5 (review-change) - the previous save's "Uderz - patyk" read as "Uderz - Patyk"

Range `ad04985d..0119bd86` on `task/kamien-i-tluk` (commits `3064c337`, `12b25c10`, `0119bd86`); `git rev-parse HEAD` = `0119bd863b0716c86fa1ffd963ed42f36947fae9`, the head given. Trust boundary: `src/browser/sim/previous-programs.ts` (part map, simulation, *Trust boundary*), reviewed for crafted input.

Counts: blocking 1 (Important), Minor 0, out of scope 0.

## Findings

### Important

**1. The agents' copy of the loop2-play skill was not changed with the Claude copy, so the two are no longer byte-identical and the gate fails.**
Place: `.agents/skills/loop2-play/SKILL.md:334-335` (unchanged, still "its pick holds the cells „Uderz — patyk”, „Kopnij”, „Odskocz” and „Obchód”"), against `.claude/skills/loop2-play/SKILL.md:334-336` as commit `0119bd86` rewrote it.
What is wrong: the repository keeps the skill in two copies, and `tests/agent_workflow/test_loop2_play_skill.py::test_both_copies_are_byte_identical` requires `SKILL.md` (and the other three files) to be byte-identical in `.claude/skills/loop2-play/` and `.agents/skills/loop2-play/`. On the base `ad04985d` the two copies were identical (compared with `git show`); at the head the test fails. An agent that reads the `.agents` copy (Codex, Cursor and other agents of the repository) is still told that the pick holds a cell „Uderz — patyk”, which the game no longer shows, so it looks for a cell that is not there; and the full `npm test` before the merge fails on this test.
Why it matters: the slice's Goal is that the skill "writes the strike as the game writes it now"; half of the skill still does not, and the change breaks a test that passed on its base. The plan's *Change* for Slice 5 names only `.claude/skills/loop2-play/SKILL.md`: the omission is the plan's, and it is still a defect of the slice (method, section 3). The fix is to copy the changed `SKILL.md` byte for byte to `.agents/skills/loop2-play/SKILL.md` in the same slice.
Evidence: `npm test -- tests/agent_workflow/test_loop2_play_skill.py` exit 1, `FAIL: test_both_copies_are_byte_identical ... AssertionError: b'...Uderz\xe2\x80\x9d, \xe2\x80\x9eKopnij...' != b'...Uderz \xe2\x80\x94 patyk\xe2\x80\x9d...' : SKILL.md` (7 of 8 tests pass); log kept at `.runs/task-cycles/kamien-i-tluk/reports/review-5-evidence/play-skill.log`. `git diff --stat ad04985d 0119bd86 -- .agents` is empty.
Contradiction: no

### Minor

none.

## The points the orchestrator asked me to judge

**(1) Crafted input at the reader's new step.** No value a JSON document can hold makes the translation throw, change the document or share anything with the result. The code reads the program, its groups, rules and actions only through `isPlainObject` / `ownData` (own data keys, no inherited key, no accessor), walks a fixed depth (program - group - rule - action), copies with object spread (which defines an own `__proto__` key as data and never sets a prototype), and returns every value it does not recognise as it stands, so the check is the only one that refuses it. My probe (`review-5-evidence/probe.mjs`, output `probe-out.txt`), on documents made with `JSON.parse`, of versions 12 and 8:
- former strike with an own `__proto__` key holding `item: "bandage"`: read as `{kind:"strike",item:"stick"}`; former kind standing only in a `__proto__` key, or a rule's action standing only in a `__proto__` key: skipped; a rule with an own former action and a `__proto__` key holding another action: read, translated; a program with an own `__proto__` key: read; a program whose `groups` stand only in `__proto__`: skipped;
- an action that is a number or a list holding the former action, a rule that is a string, `rules` that is an object: skipped; a duplicated `kind` key (JSON keeps the last): read as JSON gives it; the former kind in a group's condition: skipped (the table reads only rule actions, and the check refuses it);
- every case: the document compared with a fresh parse of its text after the read: unchanged;
- a version-13 document with the former strike: unreadable (the bound of `readableVersion`); a cyclic value (a rule as its own action, made in memory): skipped, no throw; 200 000 rules of the former strike: read in about 0.2 s, the document's action still `strikeWithStick`; two reads and two rules in one read give distinct action objects.
- One input outside what a document can hold: a throwing getter on an extra key of a program, defined in memory, now throws out of the reading (object spread invokes it), where the base's check, which reads only named keys, did not. I judge it no finding: the reader's one caller (`src/browser/view/programs-pull.ts:109`) passes the value the API client parsed from JSON, which holds no accessor; a getter on `groups` or any other key the check reads already threw on the base; and the test file's own range of hostile values is "values a JSON document can hold" (`tests/sim/previous-programs.test.mjs:106`).

**(2) The extra fields of the former strike dropped, not the program skipped.** This stays inside D-401's strict reading. D-401's strictness ("An item is read strictly, as every version wrote it, so a document that does not look like one the game wrote gives a skip and no guess") is about the item of the list, its keys `id`, `name`, `program` and the content revision; the program in it "is still accepted only through the check the program editor uses", and that check builds each action from the fields it reads and drops the rest, for every kind (the pre-existing case "a field of an action „Wytwórz” or „Opatrz” beyond its kind and its item is dropped, and the program is appended without it" holds that as the reader's behaviour). The check of `main` (`71cb1f1c`, `src/browser/sim/programs.ts`) built the former strike as `{ kind: "strikeWithStick" }` whatever else it held, so a program whose former strike held extra fields was read before this task, and is read now with the action that took its place; nothing read before is now skipped. "With the same item as its target" names the item the former kind acted on, the stick, which is part of the kind; a stray `item` field was never read by any version and is no guess dropped. The stricter way (skip a former strike with any key beside `kind`) would make the former strike the one kind of action whose extra fields refuse the program, which D-401 does not say either.

**(3) The bound `version <= 12`.** StrykerJS confirms that no test catches its removal (mutant `112:20` survives); as the handoff says, Slice 16 gives the case. No finding.

**(4), (5)** Not reported, as the handoff says: the row of `guidelines/testing.md` for `src/browser/sim/previous-programs.ts` does not list the five new cases; the foundation check's 7 errors stand in `tests/sim/data.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/gear-combat-wear.test.mjs` and `tests/sim/gear-combat.test.mjs`, none in a file of this slice.

## Against the task, the foundation and the guidelines (no other finding)

- To do 17 and Q11: the table `FORMER_ACTIONS` (`src/browser/sim/previous-programs.ts:93-98`) has one row, `strikeWithStick` up to version 12 becoming `{ kind: "strike", item: "stick" }`; `readItem` passes `translatedProgram(program.value, version)` to `checkProgram` inside the same `try`, so only the check's refusal is a skip and the check alone accepts the program (`:184-193`). The rest of the program is copied as it stands. Comparing the check's case labels of `main` with the head, the only kind of action rewritten is `strikeWithStick` -> `strike`, so one row is complete for this task.
- D-401 (its new sentence and *Verification*: "complies: ... a program of a previous save with a rule „Uderz — patyk” appended with that rule as „Uderz — Patyk” and every other rule as it stood"; "violates: ... a program with „Uderz — patyk” skipped ...; a translated program appended without passing the check of the editor"): the code and the case at `tests/sim/previous-programs.test.mjs:838` do what it says; the case appends through `appendPrograms`.
- D-443 *Verification* ("a program with the former „Uderz — patyk” read and appended with it as „Uderz — Patyk”"): the same case; the case "every kind of action of today" (`:716`) no longer holds the former strike, which is no kind of today. The executor split the case rather than change it in place (its choice 5); D-443's sentence names two things, so the split agrees with it.
- D-206, D-213, invariants `previous-save-programs-reader`, `save-version`, `program-closed-lists`: the reader still reads only version, the list and the items; a version above 12 stays unreadable; the former kind is now refused by `setProgram` and the load (`strikeWithStick` added to `UNLISTED_ACTION_KINDS`), so the translation cannot leak out of the reader.
- Changed invariant tests: `tests/invariants/test_program_closed_lists.py` (`program-closed-lists`: `ACTION_KINDS` writes `strike`, the valid program holds `{"kind": "strike", "item": "stick"}`, `strikeWithStick` among the unlisted kinds) and `tests/sim/previous-programs.test.mjs` (`previous-save-programs-reader`: the former strike out of the "every kind of today" case, four new cases marked with the invariant and one without). The cause of each change is the data of the actions and D-443/D-401, not a failing test (testing.md, "Changing an existing test").
- `guidelines/coding-simulation-module.md`: inputs unchanged (copies only, shown by the frozen-document case and my probe), imports only of the simulation (`import type` from `./action-targets.js`). `guidelines/coding.md`: linter, formatter and size rules pass on the changed files (checks below). `guidelines/testing.md`: expected values are written out in the cases; the hostile sweep and the frozen case were seen failing on a broken variant (executor's mutations); "Mutation testing" run by me (below).
- The tests: the new cases fail when the translation is removed (executor's run before the code), when the guard of a rule is removed or the document is written in place (executor's mutations), and StrykerJS kills 96 of 101 mutants of lines 78-193.
- No reserved choice is taken. No screenshot file is among the commits. No code made for a test's input (WAY-409): the table's row is the requirement itself.
- The executor's walk: its judgment that the change alters what the button gives agrees with the change; its cases follow from To do 17 and D-401; the unchecked ones give reasons. Not re-run by me.

## Declined to judge

- The case "a program holding every kind of action of today ..." (`tests/sim/previous-programs.test.mjs:716`) lists no verb with a target (`craft`, `tend`, `pressure`, `equip`, `strike`) and its comment says "the rest name nothing": pre-existing, set by the earlier change of those verbs; this slice only removed the former strike from it, and the verbs are covered by other cases of the file.
- A document of version up to 12 that holds `{ kind: "strike", item: "stick" }`, which no such version wrote, is read (probe): the check, which alone accepts a program (D-401), accepts it since Slice 4; not this slice's behaviour.
- The surviving mutant at `src/browser/sim/previous-programs.ts:183:7` and the two without coverage at `:183` (`if (!program)` after `hasExactKeys`): pre-existing code, reachable only by an accessor at `program`, which no JSON document holds.
- The rest of `strikeWithStick` in the tests of other parts and slices (`tests/sim/data.test.mjs`, `encounters`, `gear-combat`, `tests/view/*` and others): owned by other slices of the plan.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 (30 pass) |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 |
| `npm test -- tests/sim/actions.test.mjs` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/sim/previous-programs.ts tests/sim/previous-programs.test.mjs tests/sim/actions.test.mjs` | 0 |
| `npx prettier --check` on the same three files | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 7 errors, none in a file of this slice (point 5 above) |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | **1**, `test_both_copies_are_byte_identical` fails (finding 1) |
| `node .runs/review-5/probe.mjs` (hostile-input probe on the built reader) | 0; results above, kept as `review-5-evidence/probe-out.txt` |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/previous-programs.ts:78-193"` with the repository's config | 1: the initial run fails on `tests/sim/action-targets.test.mjs` ("both verb pairs with the bandage are grown by the tree of tending ..."), a test another slice leaves failing, so Stryker refuses to start |
| the same with a config limited to `tests/sim/previous-programs.test.mjs` (`review-5-evidence/stryker.review.json`) | 0: 101 mutants, 96 killed, 3 survived, 2 no coverage. Survivors: `110:16` (`typeof kind.value !== "string"` -> `false`) equivalent, since `Map.get` with a key that is no string never finds a row (no coercion); `112:20` the version bound, point (3); `183:7` pre-existing, Declined. Log `review-5-evidence/stryker2.log` |

Not run: the full `npm test` (the cycle's run), `tests/view/*` (no view file changed).

## Reach beyond the dispatch

- `tests/agent_workflow/test_loop2_play_skill.py` and `.agents/skills/loop2-play/SKILL.md`: found by a search for `Uderz — patyk` across the repository; they give finding 1.
- `src/browser/view/programs-pull.ts:90-124`: the reader's one caller, read to judge what values reach it (point 1).
- `src/browser/view/rule-panel.tsx:109` (the label „Cel czynności”) and `src/browser/sim/data/actions.ts:209-214` (the label „Uderz”): read to check the skill's new sentence.
- `src/browser/sim/programs.ts` of `71cb1f1c` (`git show`): the former check of `strikeWithStick` and the list of kinds, for point 2 and the completeness of the table.
- `foundations/invariants.md` near line 410 (`eslint-source-rules`) and `foundations/decisions.md` near line 480 (D-28): read after a search for `.agents/skills` in the foundation, to see whether an entry requires the two copies; none does (the requirement is the test), hence `Contradiction: no`.
- `stryker.config.json`: read to make the limited config for the mutation run.

## Working copies

- `.runs/review-5/` (logs, `probe.mjs`, `probe-out.txt`, the Stryker config): removed. What the report needs is kept in `.runs/task-cycles/kamien-i-tluk/reports/review-5-evidence/` (`probe.mjs` imports `../../dist/...` as it stood under `.runs/review-5/`; run from another place, its import path needs changing).
- `.stryker-tmp/sandbox-IqZYFw`, left by the failed first Stryker run: removed, and the empty `.stryker-tmp/` with it. The second run removed its own sandbox. `git status --short` is empty after the review.

## Unread material

- `.runs/task-cycles/kamien-i-tluk/task-frozen.md`: read only through the passages the handoff carries word for word.
- `foundations/invariants.md`: read by the three ranges given; `foundations/decisions.md`: D-401, D-443, D-206, D-213 whole by the ranges given now, plus the reaches above.
- `src/browser/sim/programs.ts`: read lines 150-349 (checkAction, checkProgram and around), not the helpers `isObject`, `checkTarget`, `shown` above line 150.
- Otherwise none: `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/testing.md` read whole; `foundations/part_map.md:34-65` and `:140-158` read.

## Searches not found or unclear

- A foundation entry that requires the two copies of the loop2-play skill to be identical: not found (searched `.agents/skills` in `foundations/`); the requirement stands in the test alone.
