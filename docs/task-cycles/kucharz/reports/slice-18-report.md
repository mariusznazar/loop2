# Slice 18 report — the tests of the data list the lantern and the lighting

**Status:** done with concerns

**Base:** 57a4695053bdc9c270a02bb7db472247e226dfc4 (HEAD of task/kucharz before the commit)
**Commit:** b675d1e3 `test: :white_check_mark: hold the lantern and its lighting in the tests of the data` on task/kucharz (author the author's address, the private address the remote mariusznazar takes)

## Files changed

- `tests/sim/data.test.mjs`: 21 lines added, 1 removed (commit b675d1e3).
- `tests/sim/discovery.test.mjs`: not changed. It passed before any edit (75/75), so the plan's rule "a passing file stays unchanged" holds.
- `tests/sim/understanding-order.test.mjs`: not changed. It passed before any edit (6/6).

## What was wrong on the base

The lantern data (`lantern` item, `lanternCampfire` action, the `flameSpell` and `campfireCrafting` skill entries) already landed at the base, in commits e8d34c52 and later. The data tests were not updated with it, so 8 tests of `tests/sim/data.test.mjs` failed on the base. These were the tests written first, failing for the expected reason (missing `lantern` / `lanternCampfire` in the expected lists).

The 8 failing tests on the base (log: `.runs/executor-18/base-data.log`):

1. each action names its group and each condition its group in the pick
2. the items are the eight resources, ... with their words and their uses
3. every kind kept piece by piece draws each number of its row ...
4. every item of a resource takes its words from the resource, and every item of the campfire names an item of the data
5. every item carries the gender, the accusative and the instrumental of its name
6. the character skills grow the listed pairs of verb and target, and the walks stand in none
7. every action and condition stands in exactly one row, ... (the cook's meeting row was missing)
8. the campfire is revealed by the first gathered stick and has an identifier outside the items

## Changes made (all in `tests/sim/data.test.mjs`)

- Group list: `["lanternCampfire", "fire"]` right after `["flintItem", "fire"]`, with the D-290 sentence „Rozpal latarenką — ognisko” stands right after both „Skrzesaj” in Ogień. Source: the foundation entry D-290 and the task's item 6.
- Item order lists (two places): `"lantern"` after `"flint"`, before `"ore"`. This is the order of the item rows in `src/browser/sim/data/items.ts`. The task does not set an order for items, so this follows the data as the test pins it.
- Kind of numbers: `lamp: ["minutes"]` added to the map `numbersOfKind`. The lantern's minutes are a fixed starting value (`drawn: { minutes: "fixed" }`, D-1016, D-469), which the test would otherwise reject because no kind covered it.
- Gender forms: `lantern: ["feminine", "latarenkę", "latarenką"]`, written out from Polish grammar for the name, as the other items.
- Resource exclusion list: `"lantern"` added, since the lantern lies on no map (D-1016).
- Skill `Wytwarzanie ogniska`: `{ action: "lanternCampfire" }` after `dismantleCampfire` (D-560, D-479).
- Skill `Rzucanie czaru Płomyk`: `{ action: "craft", item: "lantern" }` added (D-479: the making of the lantern grows Płomyk, so the mage alone makes it).
- The local ROWS table of this file: a row `{ event: { kind: "met", archetype: "cook" }, actions: ["lanternCampfire"], conditions: [], items: ["lantern"] }` (D-1017: the meeting of the cook brings the lantern and the lighting).

No expected value was copied from the code's output: each value comes from the foundation entries D-290, D-479, D-560, D-1016, D-1017 and the task rows, and the group, the place and the skills match those texts.

## Checks (commands and exit codes)

- `npm test -- tests/sim/data.test.mjs`, on the base, before the edit: exit 1, 8 failing tests (log `.runs/executor-18/base-data.log`).
- `npm test -- tests/sim/data.test.mjs`, after the edit: exit 0, 86 of 86 pass (log `.runs/executor-18/after-data.log`).
- `npm test -- tests/sim/discovery.test.mjs`, on the base: exit 0, 75 of 75 pass (log `.runs/executor-18/base-discovery.log`). Not edited, so not run again.
- `npm test -- tests/sim/understanding-order.test.mjs`, on the base: exit 0, 6 of 6 pass (log `.runs/executor-18/base-order.log`). Not edited.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (log `.runs/executor-18/foundation-check.log`).
- `node node_modules/prettier/bin/prettier.cjs --check tests/sim/data.test.mjs`: exit 0.
- Not run: the full `npm test`. The handoff forbids it locally (CI on the pull request is the gate). The `heavy.py` queue ran with at most 2 processes at a time, as the common handoff says. Memory was not measured.

Own-work check (task requirement: "the group and the place right after both Skrzesaj, the skills they grow, and that the meeting of the cook brings the lantern and the lighting"): the data tests now pin each of these. A mistake in the group or the place would fail check 1 of the list; a lantern without `craft lantern` under Płomyk, or the lantern-lighting left out of Wytwarzanie ogniska, would fail check 6; a missing cook row would fail check 7.

## Concern: the discovery and order files hold none of the cook-meeting behaviour

The slice's Goal names the discovery and the Understanding-order tests, and says they hold the cook's meeting bringing the lantern and the lighting, and the first lighting with a lantern bringing „Zasil” and not „Energia natury”. Neither file says so: `grep` finds no `lantern`, `cook` or `lanternCampfire` in either. Both pass unchanged on the base.

That behaviour is tested in another file that is outside this slice's Change:
- `tests/sim/lantern-fire.test.mjs`, line 172: "its first finish reveals „Zasil” and not the condition „Energia natury”", citing D-1017.
- `tests/sim/lantern-fire.test.mjs`, line 194: the meeting of the cook with a `met` figure, through `discover`.

I did not add tests to the two passing files. Recommendation to the orchestrator: keep them unchanged, since the behaviour is already held by `lantern-fire.test.mjs` and the plan's rule says a passing file stays unchanged. If the orchestrator wants the cook's meeting also in `discovery.test.mjs` (its ROWS table of rows, line 478, has no cook row), that is a new test in a passing file. It would be a choice to make, not a fix.

## Choices made

- `lamp: ["minutes"]` as a new kind in the numbers check. Alternative: exclude the lantern from that check. Rejected: the check exists to cover fixed minutes too, and the lantern's minutes are fixed. Cost if wrong: small; one line to remove.
- Item order: lantern after flint, before ore, as in `items.ts`. Alternative: the end of the list. Rejected: the test pins the data's order. Cost if wrong: none to behaviour; only the test's list would change.

## Other places that state what changed

Searched: `lantern` and `Latarenk` across `tests/sim/*.mjs` and `src/browser/sim/data/*.ts` (grep, file names listed). Changed: the two item-order lists, the group list, the skill lists, the gender list, the resource exclusion list and the ROWS table, all in `tests/sim/data.test.mjs`. Named but not changed: `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs` and `tests/sim/program-closed-lists.test.mjs` also mention the lantern. They are not in this slice's Change, and I did not check them against the new data; they may need the same entry. Named, not searched further.

## Defects left uncorrected

None observed in the code under test. The only defects were the stale expectations in the data test, now fixed.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole (the method).
- `docs/task-cycles/kucharz/reports/common-handoff.md`: read whole.
- `guidelines/testing.md` and `guidelines/coding.md`: read whole (AGENTS.md says to read them before tests and code).
- `docs/task-cycles/kucharz/task.md`, lines 25-44: read (the handoff named 31-40; I read a little more for context).
- Foundation entries D-1016, D-1017, D-560, D-479, D-290 and D-474, read whole by heading, in `foundations/decisions.md`. D-474 was read as context only.
- `tests/sim/lantern-fire.test.mjs`: searched (grep), two lines read, for the concern above.
- `a note in the author's private notes`: read after the rules hook blocked the first commit attempt; the commit then followed it (explicit path, English message).
- `docs/task-cycles/kucharz/plan.md`: not read. The handoff gives the section and the rows' words, so I used those.

## Unread material

- `docs/task-cycles/kucharz/plan.md`: head and *Foundation entries* rows not read; the words came from the handoff.
- `tests/sim/data.test.mjs` lines 2275-3110: read only by the failing test names from the log. The eight failing tests are the ones listed above, and I did not read the rest in full.

## Working copies

No worktree, clone or copy was made. The directory `.runs/executor-18/` holds only the logs of the test runs named above; it stays for the orchestrator to read. Nothing was removed.

## Searches not found or unclear

- The plan's rule "a passing file stays unchanged" against the Goal's wording about discovery and order: resolved as described in the concern, with the recommendation to keep them unchanged.
- Whether `content-identifiers`, `former-names` and `program-closed-lists` need the lantern: not checked.
