FAIL 63d6ee607c904a7528e27cff2932eddf4e839957

# Review of slice 2 of the task katalog-przedmiotow

Range `f8912f0b..63d6ee607c904a7528e27cff2932eddf4e839957` (commits `fa4e2d52`, `63d6ee60`), on the
branch `task/katalog-przedmiotow`; `git rev-parse HEAD` is the head given. Reviewed against the
slice's section of the plan, the passages of the task and the rows of *Foundation entries* the
handoff carries word for word, D-401, D-443, D-206, D-213, D-386, the invariants `save-version` and
`previous-save-programs-reader`, the part-map entry `simulation`, and the four guideline files, each
read whole.

The product code is right. `src/browser/sim/previous-programs.ts:102-122` translates `eat`,
`feedCampfire` and `lightItem` of a document up to version 15 into the verb with the item
`FORMER_ACTION_ITEMS` gives, before the editor's check; a document of version 16 is not translated;
`SAVED_GAME_VERSION` is 16. Crafted input at both trust boundaries behaves as D-401, D-206 and D-213
require (probe below, 0 unexpected results out of 33). The blocking finding is in the test fixtures
of the saved game.

## Findings

### Important

**1. The documents of the earlier versions in `tests/sim/saved-game.test.mjs` were rewritten. The
document of version 15 now loads as a game of version 16, so no test shows that the shape of version 15
is refused.**

Place: `tests/sim/saved-game.test.mjs:247` (`COPY_BASE`, rule 3, `strikeWithStick` → `{ kind:
"strike", item: "stick" }`) and `tests/sim/saved-game.test.mjs:276` (`COPY_PROGRAM`, rule 4,
`{ kind: "lightItem" }` → `{ kind: "lightItem", item: "stick" }`). These two constants are not the
current document's own. `DOCUMENT_V1` holds them (`:534`, `:537`). `COPY_BASE_10` and
`COPY_PROGRAM_10` (`:882-887`) are built from them, and those two are in the copy of `DOCUMENT_V10`
(`:989-990`) and therefore of V11 through V15 and the current document. The edit therefore rewrites
the documents of versions 1 to 15. They now hold „Uderz — Patyk” (from version 13 on, in the game) and
„Zapal — Patyk” with a target (from version 16 on), which those versions never wrote.

What is wrong, and why it matters:

- **The version-15 document is no longer a version-15 document.** Its only one of the three verbs is
  the copy's rule `{ kind: "lightItem", item: "stick" }`. Its game, held under the current version,
  loads: `loadSavedGame({ ...DOCUMENT_V15, version: SAVED_GAME_VERSION })` returns `{ ok: true }`
  (probe `reports/review-2-probes/v15-under-16.appended-case.mjs`, output
  `reports/review-2-probes/v15-under-16.log`: `PROBE result {"ok":true}`, `PROBE verbs in V15
  {"kind":"lightItem","item":"stick"}`).
- **The new case's comment is false of its own fixture.** The case „the document of version 15 is
  refused as version, whatever its game holds” (`:2396-2414`) says above it: "its verbs of a program
  had no target (D-443)". The fixture it refuses has a target.
- **The new case lacks the third assertion the cases before it have.** The cases of versions 10, 12
  and 13 (`:2318-2322`, `:2364-2368`, `:2389-2393`) assert that „the game of version N held under the
  current version” is refused as `shape`. The version-15 case does not, and with this fixture it
  could not: the assertion would fail. So nothing in the tests shows the load refusing what the raise
  is for — a game whose program, copy or activity holds one of the three verbs with no target.
- **The guideline the review must check is not met.** `guidelines/coding-saved-game.md:104-110`
  (rule „Wersja podnoszona razem z kształtem”, invariant `save-version`): "Dokument w teście przepisz
  tylko razem z podniesieniem wersji; poprzednie dokumenty zostają w teście i każdy jest odrzucany
  jako inna wersja. Przegląd sprawdza tę parę." The current document was written anew with the raise,
  as allowed. The previous documents did not stay as they were.
- **The strike change was not needed.** The executor's report (choice 2) gives this reason for
  rewriting `COPY_BASE`: "keeping the former kind, which the current load refuses as shape". That is
  false. The current document already gets its strike through `struckWithStick` (`:1432-1433`). A copy
  of the test file at the head, with only `COPY_BASE` rule 3 put back to `{ kind: "strikeWithStick" }`,
  passes all 61 cases (`node --test`, exit 0;
  `reports/review-2-probes/strike-kept.log-tail.txt`). As the code stands, `struckWithStick` does
  nothing to the copy. The comment at `:103-104` ("Its strikes are the former kind
  `strikeWithStick`") is now false for version 12's copy and base.

Fix in the slice's own files:

1. Put `COPY_BASE` rule 3 and `COPY_PROGRAM` rule 4 back as they were.
2. Give the current `DOCUMENT` its copy with „Zapal — Patyk” when it is derived from version 15, the
   way `struckWithStick` gives version 13 its strike.
3. Add to the version-15 case the assertion that the game of version 15 held under the current
   version is refused as `shape`.

`Contradiction: no`

### Minor

**2. The trust-boundary table of `guidelines/testing.md` still calls version 15 the current one.**
Place: `guidelines/testing.md:177`, the cell of `src/browser/sim/previous-programs.ts`. The cell still
says that the case „a document of each readable version, the current one included, …” reads "po
dokumencie każdej wersji od 1 do 15, a 15 jest bieżącą". This slice edited the same cell. The case now
reads up to version 16 (`tests/sim/previous-programs.test.mjs:272-286`), and 16 is the current
version. A reader of the table is told the wrong bound of the case.

**3. The *Verification* of D-401 and of D-443 still says no test holds the three translations.**
Place: `foundations/decisions.md:4331` (D-401: "For the translations of „Zjedz — jagoda”, „Zasil —
ognisko” and „Zapal — patyk”, which no test holds yet, … an agent compares") and
`foundations/decisions.md:8857-8858` (D-443: "which no test holds yet"). After this slice, cases of
`tests/sim/previous-programs.test.mjs:1423-1551` hold the translations, the bound of version 15 and
the skip of a version-16 program without a target. These cases quote the decisions in their decision
lines. Neither entry forbids or requires anything the code does otherwise. This range did not change
them, and the handoff gives rows 3 and 4 as already written. This is for whichever step of the cycle
corrects the foundation: the entries now understate their own tests.

**4. No case of the saved-game tests refuses a document of the current version that holds one of the
three verbs with no target or with a target of another property.** Place:
`tests/sim/saved-game.test.mjs:4508` (`VERBS` of the crafted-place cases lists `craft`, `tend`,
`equip`, `pressure`, `strike`, `repair`). The load does refuse such a document, through the program
check. The probe (`reports/review-2-probes/probe-output.txt`) gives `shape` for `eat` with no target,
with `stick` and with an unknown item. Only the probe shows it, though. Finding 1's fix covers the
no-target case for the copy. A target of another property at each place is not covered. This may be
planned for a later slice; I cannot see the plan beyond slice 2.

**5. The walk was not performed, and the reason given is a matter of setup.** The executor's report
judges that the change alters what a user sees (the pull of programs, the discard of a version-15
save). It leaves both cases unchecked, saying "starting the product, a browser and a server with a
version 15 previous save was outside what I set up". This leaves the pull of a real previous save
unchecked in the running product. Below the product, the probe's end-to-end step covers it: a
version-15 document with the three former verbs is read, appended with `appendPrograms`, saved and
loaded back.

## Declined to judge

- The other test files that still build `{ kind: "eat" }`, `{ kind: "feedCampfire" }` or
  `{ kind: "lightItem" }` with no target (for example `tests/sim/loop.test.mjs:66-77`,
  `tests/sim/campfire.test.mjs:42-44`, `tests/sim/reference-programs.mjs:40-42`). They lie outside
  this slice's *Change*, and the executor's report places them in slices 3 to 11.
- `src/browser/sim/previous-programs.ts:135`, the surviving Stryker mutant (`typeof kind.value !==
  "string"` → `false`). This line came before this range, and the mutant is equivalent: `Map.get` with
  a key that is no text returns `undefined` for a map keyed by text.

## Checks run

- `npm test -- tests/sim/saved-game.test.mjs`: exit 0 (61 pass).
- `npm test -- tests/sim/previous-programs.test.mjs`: exit 0 (36 pass).
- `npm test -- tests/sim/saved-game-suppression.test.mjs`: exit 0 (5 pass).
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0 (14 pass).
- `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 0 (16 pass).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". `.the-way` stands at
  `a1037baf`, the pinned commit.
- `npx prettier --check` and `npx eslint` on the seven changed `.ts`/`.mjs` files: both exit 0.
- Hostile-input probe at both trust boundaries, `node .runs/review-2/probe.mjs` (input kept at
  `reports/review-2-probes/probe.mjs`, output at `reports/review-2-probes/probe-output.txt`): 0
  unexpected results out of 33.
  - Reader, version 16: the three verbs with no target, with `stick` for eat, with `berry` for feed
    and light, with an unknown item, a number, `__proto__` and `constructor`, and `strikeWithStick` —
    all skipped. The three with their right targets are read as they stand.
  - Reader, version 15: the former kinds with hostile extra fields are translated and the fields
    dropped. An inherited or accessor `kind` is skipped, `kind` in capitals or as a list is skipped,
    and a null-prototype action is translated. Version 17 is unreadable. The table is not shared with
    a result.
  - End to end: a version-15 document with the three former verbs is read, appended, saved and loaded
    back.
  - Load: the same game under version 15 is refused as `version`. Under version 16, „Zjedz” with no
    target, with `stick` and with an unknown item is refused as `shape`.
- Copy of `tests/sim/saved-game.test.mjs` with `COPY_BASE` rule 3 back to `strikeWithStick`,
  `node --test`: exit 0, 61 pass (finding 1).
- Copy of the same file with one case appended that loads the version-15 game under the current
  version, `node --test --test-name-pattern="REVIEW PROBE"`: exit 0. The load returns `ok: true`
  (finding 1).
- StrykerJS (`guidelines/testing.md`, „Mutation testing”) on `src/browser/sim/previous-programs.ts:94-140`
  with `tests/sim/previous-programs.test.mjs`, configuration `reports/review-2-probes/stryker.json`,
  log `reports/review-2-probes/stryker.log`: exit 0, 39 killed, 1 survived (equivalent; see *Declined
  to judge*).
  - I restricted the test files because the configured set of all `tests/sim/` files cannot pass its
    initial run at this mid-change head (other test files still build the verbs with no target).
  - `src/browser/sim/saved-game.ts` was not mutated: its change is the constant 16 and a comment, and
    the version cases above hold the constant.
- Not run: the full `npm test`, which the cycle's limits forbid. The walk in the running product was
  not run either; see finding 5.

## Reaches beyond the dispatch

- `src/browser/sim/programs.ts:170-238` (`checkAction`), to see where the target of the three verbs
  is checked for the reader and the load.
- `src/browser/sim/types.ts:61-140` (`Action`, `RuleGroup`, `Program`), to confirm that an action
  stands only in `groups[].rules[].action` of a program, the one place the translation reaches.
- `tests/sim/saved-game.test.mjs` beyond the dispatch's ranges:
  - `:1-320`, `:1250-1440`, `:2300-2410`, `:3200-3210`, `:4340-4600` and `:5434-5447` — to follow
    `COPY_BASE` and `COPY_PROGRAM` into the earlier documents, the earlier version cases and the
    crafted cases (findings 1 and 4);
  - the `^const DOCUMENT` lines — to find each document's start.
- `src/browser/sim/game.ts:820` (`withSaveTime`), to stamp the probe's save.
- `stryker.config.json`, for the mutation run.

## Working copies

- `.runs/review-2/` held the test logs, the probe, the
  two copies of `tests/sim/saved-game.test.mjs` (under `sim/`), the Stryker configuration, its log and
  its JSON report. It was removed with `Remove-Item -Recurse -Force` on that full path, and the path
  no longer exists.
- Stryker's own `.stryker-tmp/` in the worktree root was cleaned by Stryker and does not exist.
- What the findings need is kept in
  `.runs/task-cycles/katalog-przedmiotow/reports/review-2-probes/`:
  `probe.mjs`, `probe-output.txt`, `v15-under-16.appended-case.mjs`, `v15-under-16.log`,
  `strike-kept.log-tail.txt`, `stryker.json` and `stryker.log`.
  - `probe.mjs` imports `../../dist/…`, so it runs from a directory two levels under the worktree
    root after a build.
  - The two test copies were `tests/sim/saved-game.test.mjs` of the head, with the import paths moved
    three levels up, plus the one change named above.
- The reviewed worktree has no changed tracked file (`git status --short` empty).

## Unread material

none. The task passages were read as the handoff carries them word for word, as the handoff
directs. `cycle.md`, the plan and the other reports were not read, as the handoff directs.

## Searches not found or unclear

- Unclear: whether the crafted cases of the three verbs at the places of an action (finding 4) are
  planned for a later slice; the plan is not mine to read.
