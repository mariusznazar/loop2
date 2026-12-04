PASS 29ba6cee51e171c60fb571769b90f1e8381a3eee

# Review of slice 6, task pierwsze-narzedzie — the version of the saved game state rises to 17

- Range: `63f61170..29ba6cee` (commits `c6dda771`, `29ba6cee`). `git rev-parse HEAD` in the worktree is `29ba6cee51e171c60fb571769b90f1e8381a3eee`, the head given.
- Trust boundary: `src/browser/sim/saved-game.ts` (load of a crafted document), checked below with focused tests and a hostile-input probe.
- Blocking findings: 0. Minor: 4. Out of scope: 0 findings, 2 lines under Declined to judge.

## Findings

### Critical

none

### Important

none

### Minor

**M1. Two comments still call version 15 the one before the current version.**
`tests/sim/saved-game.test.mjs:1732` reads "The document of version 15, the one before the current version 16", and `tests/sim/saved-game.test.mjs:2586` reads "The document of version 15 is the one before the current version". Since this slice the current version is 17 and the one before it is 16 (the slice's own new comment at `tests/sim/saved-game.test.mjs:1842` says so for `DOCUMENT_V16`). The earlier raises rewrote the comment of the previous document (e.g. `:1740` "It is refused as another version since version 16"); this one did not, so a reader of the fixtures is told the wrong chain of versions. No assertion depends on it. Evidence: the two lines quoted; Grep for `current version,? 16` over `tests/`, `src/`, `guidelines/` finds `:1732` only, and `:2586` was found by reading the case.

**M2. The comment of `withHatchetCounts` says a chest holds every item of the data; the load admits a chest without them.**
`tests/sim/saved-game.test.mjs:1898-1900`: "`stoneHatchet` at none in each backpack and in the team's chest, since a backpack or a chest holds every item of the data". A backpack does (the load refuses a backpack missing a key), but the chest is read by item with any subset of keys: `tests/sim/saved-game.test.mjs:5238` loads a chest of `{ stick: 60 }` alone, and `guidelines/coding-saved-game.md:176-178` describes the chest as counts by item, a key with 0 allowed. Adding `stoneHatchet: 0` to the chest is harmless, but the comment states a rule of the shape that is false for the chest, and the next author raising the version may take it as a requirement. The wording is inherited from `withCatalogItems` (`:38-39`), so the same sentence is wrong there too (pre-existing).

**M3. The table row of `saved-game.ts` names the toporek's refusal case without the crafted values it holds.**
`guidelines/testing.md:176`, the sentence added for the toporek: the case "a toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place" is listed with its places but not with its crafted values, while the sibling cases of the same row list theirs in parentheses (e.g. for clothing and the shield: "liczby innego rodzaju, liczba brakująca albo dodana, izolacja poniżej 0, powyżej 100, …"). A reader of the table cannot see that the case holds a number missing or added, 0, a fraction, text, a value beyond the safe integers and a wear at, above and below its range (`tests/sim/saved-game-pieces.test.mjs:849-874`). Polish of the guideline; the case itself is complete.

**M4. The table test of `previous-programs.test.mjs` now stands exactly at the function-size limit.**
`tests/sim/previous-programs.test.mjs:136`, the test "a document of each readable version, the current one included, …", is 200 lines counted as D-425 counts them (ESLint `max-lines-per-function`, `skipBlankLines`, `skipComments`, `IIFEs`); the slice's row of version 17 brought it there. The limit is 200, so the size gate passes today, but the next raise of the version adds a row to this same table and pushes the function over, failing `tests/quality/test_function_and_file_size.py` in a change that only raises the version. Below the threshold, so Minor (WAY-363). Evidence: probe below, at limit 200 nothing reported; at limit 150 it reports "Arrow function has too many lines (200)" at `:136`.

## The task's point and the plan's slice, checked

- *To do* 11 (version rises with the shape, the game refuses a save of another version): `src/browser/sim/saved-game.ts:125` `SAVED_GAME_VERSION = 17`; the comment above it names version 17's content. The game of version 16 held under the current version is refused as `shape` (`tests/sim/saved-game.test.mjs:2580-2584`), which shows the shape did change, so the raise is required, not cosmetic (`guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem").
- Current document version 17 with the toporek in the backpack and its piece (4 / 30 / wear 9): `tests/sim/saved-game.test.mjs:1920-1932`. Version 16 document kept as `DOCUMENT_V16` and `HEADQUARTERS_V16`, written as before; both refused as `version` in the new case beside the version 15 case (`:2563-2584`, the case at `:2566`). The rule "poprzednie dokumenty zostają w teście i każdy jest odrzucany jako inna wersja" holds.
- `previous-programs.test.mjs`: table of versions 1 to 17, precondition `SAVED_GAME_VERSION, 17`, loop includes 17; a version above the current one stays unreadable through the existing `SAVED_GAME_VERSION + 1` case (`:1101`). The case of version 16 with the three verbs without target reads a document of version 16 again (`checkVerbsWithoutTarget(16)`), matching D-401's and D-443's Verification wording ("a program of version 16 holding one of the three with no target skipped and named", `foundations/decisions.md:4331`, `:8898`). The added companion case for the current version is an extra the plan did not ask for; it tests behaviour D-401 requires (a document up to the current version is read), so it is no finding.
- `saved-game-pieces.test.mjs`: edges (shortening 1, uses 1, wear below the uses) load at six places; numbers of another kind, missing, added, 0, fractional, text, beyond the safe integers (`2 ** 53` against the bound `Number.MAX_SAFE_INTEGER`, `saved-game.ts:735-736`), wear at, above and below its range are refused as `shape` at the same six places. Each place is first shown to load a valid toporek, so each refusal is due to the piece, not to the place.
- `guidelines/testing.md` rows: version 16 case, slice 2's two tool cases, the two toporek cases, versions 1 to 17, and the restored and new verb cases are named. The "place the foundation step left" (numbers of a tool in the table) is covered by the new sentence "Liczby narzędzia, czyli skrócenie i użycia (D-469, D-471) …".
- `tests/sim/saved-game-spells.test.mjs` lies outside the slice's *Change*: its two changes are the version guards `SAVED_GAME_VERSION, 16 → 17` (`:225`, `:584`), which pin the current version and would fail otherwise; the plan's *Checks* run that file. Needed, not a finding.
- Changed expectations of existing tests (`guidelines/testing.md`, "Changing an existing test"): the other-version list `[…, 15, 17, -1] → […, 15, 16, 18, -1]`, the cases "version 17 of another shape / with an archetype absent" → version 16, the version guards, the two crafted backpacks gaining `stoneHatchet: 0`. Each follows from the raise (D-206) or from the new item every backpack holds; the commit names D-206; no check was weakened. The two crafted backpacks now refuse for their named reason (capacity) and not for the missing key; the second is the edge that must load (`:4939-4956`) and does.
- Code passing a test without the requirement: none. The product change is one constant and a comment; no branch or value in `saved-game.ts` is made for a test's input.

## Trust boundary: hostile input at the load

Probe of the load at head with crafted toporek input (fixture `documentWithPieces` of `tests/sim/saved-game-pieces.test.mjs`, changed in place, then `loadSavedGame`), all beyond what the slice's tests hold:

| Input | Result |
|---|---|
| control: valid toporek in the team character's `pocket3` | `ok: true` |
| toporek in the team character's `mainHand` | refused `shape` |
| toporek in the map run's `head` | refused `shape` |
| count 1 in the backpack, no piece | refused `shape` |
| piece in the backpack, count 0 | refused `shape` |
| piece in the chest, count 0 | refused `shape` |
| count 2 in the chest, one piece | refused `shape` |
| `pocket3` names the toporek, no piece | refused `shape` |
| a club piece in a `pocket3` that names the toporek | refused `shape` |
| numbers with an own `__proto__` holding `uses` | refused `shape` |
| wear `null` | refused `shape` |
| shortening `1e400` (Infinity through JSON) | refused `shape` |

Nothing threw; nothing crafted loaded. No finding.

## The executor's own-work check and walk

- Own-work check: it named the version-16 refusal and the toporek's edges and refusals, the place this change is weakest, and its mutation of the shortening bound (1 → 0) turned two cases red. It would catch the requirement unmet.
- Walk: neither turn ran the product; the first report gives a reason (cost, the handoff's focused checks) and names the one user-visible change, a version-16 save discarded and the player starting anew. Its judgment agrees with the change: nothing else a user sees changes. The page's path for a save of another version reads the version only relatively; I ran `tests/view/account-screen.test.mjs`, whose cases use `OLDER_VERSION = SAVED_GAME_VERSION - 1` (now 16) for the message "Zapis pochodził z innej wersji gry …" and the new game, and it passes, so the discard of a version-16 save is held at the page's level. The walk in a real browser stays unchecked; given that test, not a finding.

## Declined to judge

- Whether a game state holding a toporek made by the game's own functions (made with „Wytwórz”, put on with „Załóż”) saves and loads back (D-386): it is made by other slices and belongs to the review of the whole change. Within this slice, the load's bounds (shortening and uses from 1) admit every draw `tests/sim/hatchet.test.mjs` describes (around 4 minutes and 30 uses, 2 and 3 each way).
- D-471's Verification still says the numbers of a tool and the uses it has borne are held by no test (`foundations/decisions.md:13754-13756`), while this slice and slice 2 add load tests of them: a foundation entry outside the slice's *Change*, for the whole-change review or the return step.

## Checks run

- `npm test -- tests/sim/saved-game.test.mjs` → 63 tests, 63 pass, 0 fail (exit code not captured separately; the run reported no failure).
- `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 0; 23 of 23 pass.
- `npm test -- tests/sim/previous-programs.test.mjs` → exit 0; 37 of 37 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs` → exit 0; 16 of 16 pass.
- `npm test -- tests/sim/saved-game-suppression.test.mjs` → exit 0; 5 of 5 pass.
- `npm test -- tests/view/account-screen.test.mjs` → exit 0; 133 of 133 pass (discard of a save of the version before the current one, at the page).
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, "6 errors": `tests/sim/gear-combat-wear.test.mjs:215,399`, `tests/sim/gear-wear.test.mjs:250,320`, `tests/sim/pressure.test.mjs:224` (D-380), `tests/sim/skills.test.mjs:899` (D-374), `foundations/invariants.md:968` (`action-duration-minimum`). None is in this slice's files; the handoff names 6 errors at the base as not this slice's. The quotations of D-206, D-213, D-443, D-469 and D-471 the slice adds are not among them.
- `npx prettier --check` on the five changed source and test files → exit 0.
- Manual: the hostile-input probe above (`node <probe>.mjs` importing `dist/browser/sim/*.js` and the fixture header of `tests/sim/saved-game-pieces.test.mjs:1-165`) → exit 0, results as in the table.
- Manual: function-size probe, ESLint `max-lines-per-function` with the options of `tests/quality/eslint-size-rules.mjs:61,72` over the four changed test files → at 200 nothing reported; positive control at 150 reports `previous-programs.test.mjs:136` (200 lines) and `saved-game.test.mjs:5958` (194 lines).
- Not run: the whole suite (the handoff forbids it on this computer; the cycle's own run). `python -B .the-way/instruction-files/check_instructions.py`: not in this slice's checks, and the slice touches no instruction file. The walk of the running product in a browser: not done, see above.

## Reaches beyond the dispatch

- `foundations/decisions.md:8898` (D-443's Verification, by search for "version 16"): to judge the restored case of the three verbs against the decision the second turn cites.
- `foundations/decisions.md:854-858` (D-425, by search): the size rule, for M4.
- `guidelines/testing.md:84-158` ("Where the expected value comes from", "Test inputs and expected values", "Changing an existing test", "Behaviour, not implementation") and the changed lines 176-177: the slice changes tests and their expectations; `AGENTS.md` asks for `guidelines/testing.md` before reviewing tests. Not read whole.
- `src/browser/sim/saved-game.ts:720-760` (`PIECE_NUMBER_BOUNDS`): to judge "a number outside its bounds".
- `tests/sim/saved-game.test.mjs:30-60` (`withCatalogItems`), `:3480-3500`, `:3980-4030`, `:4578-4595`, `:5230-5260`, `:2586-2613`: to see which crafted cases replace a backpack or a chest and might refuse for the new key instead of their named reason, and for M1 and M2.
- `tests/sim/saved-game-pieces.test.mjs:1-171`: the fixture the new cases use.
- `tests/sim/hatchet.test.mjs` (test names and imports only): the toporek's draws, for the first line of Declined to judge.
- `tests/view/account-screen.test.mjs:1887-1899`: to find the page-level test of the discard of another version.
- `tests/quality/eslint-size-rules.mjs:1-72`: the options of the size rule, for the probe.

## Working copies

- `.runs/review-6/` held `probe.mjs` (hostile-input probe), `size.mjs` and `size150.mjs` (size probes). Removed with `rm -rf` on its full path; no worktree was made. None of the probes shows a blocking finding, so no copy is kept in `reports/`; M4's evidence is reproducible with the command and options given above.
- `npm test` rebuilt `dist/`, the product's own output, which git ignores; the worktree's `git status --short` is empty after the review.

## Unread material

- `tests/sim/saved-game.test.mjs:1730-2010` and `:2505-2545` were read as `:1730-1889`, `:2020-2049` and the diff of the range, which covers `:1839-2024` and `:2560-2584`; `:1890-2019` (the body of `HEADQUARTERS_V16`, unchanged by the range except its name) and `:2505-2559` (the cases of versions 12 and 13, unchanged) were not read line by line.
- `foundations/decisions.md` D-469 was not opened; its quotation in the new tests is checked by the foundation check.
- Everything else the dispatch names was read whole or at its given range.

## Searches not found or unclear

- none
