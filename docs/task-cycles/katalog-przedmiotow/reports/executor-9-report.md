# Report — executor of slice 9 of the task katalog-przedmiotow

**Status:** done with concerns

Concerns, in short: (1) `tests/view/chronicle.test.mjs` fails 6 of its 33 tests on the base, with the same TypeError this slice fixed in `tests/view/tabs-area.test.mjs`; it is outside this slice's *Change* and I did not touch it. (2) `guidelines/styleguide-browser-view.md` was read only in lines 1-517 of 2261, not whole; see **Unread material**.

## Slice

Slice 9 — View tests of the scene's picture and the tabs name the three verbs with their targets. Worktree `the task's worktree`, branch `task/katalog-przedmiotow`. Base `3dfd89d9`; head before my commit `3dfd89d9`. No other slice started.

## Commits

- `5d0f680f` — `test: :white_check_mark: the view tests of the scene's picture and the tabs name the verbs Zapal, Zasil and Zjedz with their targets, and the mage's goal and badge follow D-318 (slice 9, D-318, D-443)`

## Files changed

- `tests/view/scene-picture.test.mjs` — +32 / −9
- `tests/view/tabs-area.test.mjs` — +10 / −4 (after `prettier --write`, see the check list)

No other file changed. No foundation entry changed.

## What changed and why

Cause for every change: D-318 (`foundations/decisions.md:12805-12848`) and its *Verification* (lines 12819-12834) name „Zasil — Patyk” as the target of „Zasil”, „Zapal — Patyk” and „Zjedz” (with an item) as the actions that leave the mage standing. The data made these verbs take targets (`src/browser/sim/data/actions.ts`: `lightItem`, `feedCampfire`, `eat` carry `itemTargets`), so the tests that used them without a target were out of date.

`tests/view/scene-picture.test.mjs`:
- Lines 147-157 (`Wytwórz — ognisko, Zapal — ognisko and Zasil — Patyk walk the mage to the place of the fire`): `feedCampfire` now carries `item: "stick"`; the goal stays at the campfire (`at(MAGE_AT_FIRE)`). Name updated to the target.
- Lines 159-170 (`Zapal — Patyk and Zjedz — Jagoda leave the mage where it stands`): `lightItem` carries `item: "stick"`, `eat` carries `item: "berry"`; goal stays `STAYS`. Name updated.
- Lines 376-393 (badge loop): kinds that take a target get one (`lightItem`/`feedCampfire` → stick, `eat` → berry, `craft`/`tend` → bandage), so the loop tests the verb with its target. Comment added above the table. `TARGETS` is a local literal table, not read from the data.
- Line 403: `lightItem` badge check now passes `item: "stick"`.
- Line 753: `finished({ kind: "eat", item: "berry" })` in the no-effect test.

`tests/view/tabs-area.test.mjs`:
- Lines 436, 634, 744: `started(230, { kind: "eat" })` → `started(230, { kind: "eat", item: "berry" })`. This is the fix of the three failing tests in the base run (TypeError in `actionSentence`, `dist/browser/view/program-editor.js:684`, reading `name` of an undefined item).
- Line 440: expected chronicle text `"Zjedz — jagoda"` → `"Zjedz — Jagoda"` (target written with a capital letter, as the task's passage says for targets, D-443).

Choice made: the „Zasil” case holds the stick only. The data gives fuel only to `stick` (`src/browser/sim/data/items.ts:149`), so a loop over "every fuel" would hold one item. Way rejected: deriving the fuel list from the data inside the test, which would make the expected set depend on the data it checks. Cost if wrong: a second fuel added to the data would not be covered by this test until someone adds it.

## Checks

Each run in the foreground, one file per call; logs were kept in my working directory, which is removed (see below).

1. `npm test -- tests/view/scene-picture.test.mjs` on the base (before my edits): exit 0, 79 tests, 79 pass.
2. `npm test -- tests/view/tabs-area.test.mjs` on the base (before my edits): **exit 1**, 14 tests, 11 pass, 3 fail. Failing tests: `the paragraph of the last encounter stands at its minute among the entries, under Walka alone, and grows when the turns are resolved` (tabs-area.test.mjs:416), `the paragraph is composed once for an encounter however often the list draws again` (:611), `an entry recorded above the rows drawn draws its own row alone` (:713). Each: `TypeError: Cannot read properties of undefined (reading 'name')` at `actionSentence` (`dist/browser/view/program-editor.js:684`), reached from `startWords` → `eventEntry` → `chronicle.record`, called with `started(230, { kind: "eat" })`. This is the failing run of the test the change fixes.
3. `npm test -- tests/view/scene-picture.test.mjs` after the edits: exit 0, 79 / 79 pass.
4. `npx prettier --check tests/view/scene-picture.test.mjs` after the edits: exit 0.
5. `npx prettier --check tests/view/tabs-area.test.mjs` after the edits: exit 1 (three lines too long, introduced by my `item: "berry"` edits; the base file was clean, checked with `prettier` on `git show HEAD:` copy). Fixed with `npx prettier --write tests/view/tabs-area.test.mjs`; re-check: exit 0.
6. `npm test -- tests/view/tabs-area.test.mjs` after the edits and formatting: exit 0, 14 tests, 14 pass.
7. `python -B .the-way/elements/common/foundation_check.py`: exit 0, output `0 errors`.

Not run, with the reason: the full `npm test` with no file (the handoff forbids it: several gigabytes of memory, waits for a start signal). The product's prettier check over the whole tree, the lint, the invariant tests: not run; only the two changed files were formatted-checked.

Invariant tests: none in the two files; no invariant test was written or changed, so no seen-failing run is needed.

## The own-work check (section 3)

- Requirement that my work most likely does not meet: D-318 says „Zasil” takes the mage to the campfire "with every fuel", and the *Verification* names every fuel and food. The test holds one fuel (`stick`) and one food (`berry`) only.
- Check: a read of the data (`items.ts:145-220`): `stick` carries `fuel` and `lightable`; `berry` carries `food`; `bandage` carries `healing`; no other item carries `fuel`, `lightable` or `food`. So for the current data the single case covers every fuel and food.
- Result: both focused files pass after the edits (79/79 and 14/14). The expected goal for „Zasil” with stick is the campfire, for „Zapal” and „Zjedz” with an item is `STAYS`; the badge and the chronicle text read the target.
- Mental mutations: if `feedCampfire`'s goal were `STAYS`, the test at line 147 fails on `at(MAGE_AT_FIRE)`; if `eat` moved the mage, line 159's `STAYS` fails; if the chronicle wrote `Jagoda` as `jagoda`, tabs-area line 440 fails; if `lightItem` lost its target, the TypeError of the base run returns.
- Rerun pairs: no check failed and then passed on rerun, so no paired runs to report.

## Walkthrough (`walkthrough.md`)

Not performed: the change edits only test files and alters no behaviour a user sees in the running product; one sentence why: the only changes are the inputs and expected texts of two test files, with no code under `src/` touched.

## ui_check

Not applicable: no screen's appearance changes; the change is test-only.

## Reaches beyond the dispatch (section 1)

- `foundations/part_map.md:3-34` read whole (browser-view part; the handoff named lines 3-32).
- `guidelines/testing.md` read whole in four ranges (1-182, 183-292, 293-402, 403-510), to satisfy the handoff's "whole".
- `guidelines/coding.md` read whole.
- `tests/view/tabs-area.test.mjs` read at lines 416-476, 606-646, 710-750, and grepped for label and kind strings — not in the handoff's *Read* list (the file is in my *Change*).
- `tests/view/scene-picture.test.mjs` lines 1-400 read, 380-395 read, 400-end read by grep for kinds and targets and at lines 722-805 (the no-effect and bending tests), since those contain kinds that take targets.
- `guidelines/coding-*.md`: not read (not named by the handoff; no product code changed).
- `src/browser/sim/data/actions.ts:150-240` and `src/browser/sim/data/items.ts` (property names and ids only), to learn which verbs take which targets. Named as a reach: the handoff did not name them; I read them to set the test inputs.
- `tests/view/chronicle.test.mjs` run once (the test run is outside my *Change*; see Other places).

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-517 of 2261 total; lines 518-2261 not read. Reason: the file is 2261 lines and one 517-line read was about 93k tokens, past what a single read here can hold; the handoff asks for it whole. What this change touches (test files only) is not CSS, TSX or tokens, which is what the styleguide's rules govern, so I judge none of the unread rules to bear on it; that judgment is mine, not a check.
- `.runs/task-cycles/katalog-przedmiotow/task.md:44` — not opened; I used the passage as copied in my handoff.
- `foundations/decisions.md` D-318 — read whole (12805-12848).
- Foundation entry row 8 — as copied in the handoff; not opened in the foundation.
- `tests/view/scene-picture.test.mjs` 61-100 and other unnamed ranges — read as part of 1-400.

## Other places that state what changed

Searched: the repository (`tests/`, `foundations/`, `guidelines/`, `src/`) for the old label forms `Zjedz — jagoda`, `Zasil — ognisko`, `Zapal — patyk`, and for the three verbs in bare form, plus `kind: "eat"`, `kind: "lightItem"`, `kind: "feedCampfire"` without an item, in tests.

Found and named, not changed (outside my *Change*):

1. `foundations/decisions.md:12823` (D-318 *Verification*): „Zapal — Patyk”, „Zjedz” and a fight leaving it where it stands — the „Zjedz” there has no target. With my change the test holds „Zjedz — Jagoda”. Stale wording of the decision's example; change it to „Zjedz — Jagoda” if the orchestrator wants the verification to match the test.
2. `foundations/decisions.md:12828-12829` (D-318 *Verification*): "For every fuel and food and for mushrooms and herbs as targets, which no test holds yet, an agent compares..." — the scene-picture tests now hold „Zasil — Patyk” and „Zjedz — Jagoda” (one fuel, one food). The sentence "which no test holds yet" is partly stale for fuel and food. The mushrooms and herbs part stays unheld.
3. `tests/view/chronicle.test.mjs` — **failing outside my Change**: 6 tests fail on the base with the same TypeError (`actionSentence`, `dist/browser/view/program-editor.js:684`) for `started(…, { kind: "eat" })` and similar without an item (e.g. lines 166-169, 278-295, 525-543, 826-828, 863-869 contain the old label `Zjedz — jagoda`). Failing tests named in the run: `the start of an action gives its entry in the words of the rule's row, with no number of a rule`, `an attack places the paragraph at its minute among the entries, and the next attack moves it`, `„Restart” clears the entries and the paragraph and keeps the tab and the filter`, `„Zakończ” clears the entries and the paragraph`, `a filter's window holds its newest entries up to its size, newest first, and says whether more stand beyond it`, and `the paragraph stands in the window of Wszystko only where the window reaches its place`. I did not fix them: outside my *Change*. The orchestrator should route them to the slice that owns the chronicle's tests.
4. `tests/view/icons.test.mjs:230, 337, 350` — contain the old label `Zjedz — jagoda` (names of the icon list's actions). Not run; state unknown. Outside my *Change*.
5. `tests/view/chronicle-entries.test.mjs` (2 places) and `tests/sim/campfire.test.mjs` (1), `tests/sim/saved-game.test.mjs` (1), `tests/view/program-editor.test.mjs` (1) — grep hits for the old label forms. Not read, not run; their status is unknown. `tests/sim/previous-programs.test.mjs` (9 hits) names the former verbs on purpose (translations of D-401), so it is not stale.

Searches that succeeded: `kind: "eat"` / `lightItem` / `feedCampfire` without an item in `tests/view/scene-picture.test.mjs` and `tests/view/tabs-area.test.mjs` — none left after the change (grep).

## Searches not found or unclear

- Whether `tests/view/chronicle.test.mjs`'s six failures predate slices 1-8 or come from them: not determined; the base is `3dfd89d9` and the failure reproduces there, so it is on the base. Which slice owns it: not in my handoff.
- Whether `Zjedz — jagoda` in `tests/view/icons.test.mjs` is a stale expectation or a label the icon list still shows: not checked.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or a correction.

## Working copies

- `.runs/executor-9/` — holds the test logs (baseline and after runs, prettier output, foundation check log, the chronicle run log) and two copies of `tests/view/tabs-area.test.mjs` from `git show HEAD:` and prettier output. Removed at the end of this run with `rm -rf` on the full path. The rebuilt `dist/` and `node_modules` of the worktree are the product's own outputs, not my copies, and stay.
- No worktree of a commit, no clone, no screenshot was made.
