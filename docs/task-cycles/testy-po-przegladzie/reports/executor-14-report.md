# Report: executor-14

**Status:** done with concerns

Concern: the criterion I applied moves more screen tests to the integration test than the plan names (see Choices 2 and 3). The borderline ones are `fight-movements`, `weapon-hand`, `scene-fight-places` and `scene-pictures`.

## Slice 14 — each test file belongs to one recipe

- Base: 29f8cbe07
- Head: 776a52327

Commits:

- f11bdc059 `docs: :memo: give each test file one recipe, unit or integration, in the testing guidelines`
- 30fa26254 `docs: :memo: count the tests that read source files as integration tests` (addition A)
- 776a52327 `docs: :memo: say which part of the rule for a new mechanic the import-cycle test checks` (addition B)

Files changed: `guidelines/testing.md` (+4 -4), `guidelines/coding-simulation-module.md` (+2 -0). Nothing pushed.

### What changed

- Recipe unit test, *Files*: the three directories without the files the integration test's *Files* names. The long second list of exclusions is gone, so no file can stand in both.
- Recipe unit test, *Purpose*: the one sentence „Wczytanie stylów gry nie robi testu integracyjnego; robi to odczyt albo zapis danych testu, uruchomienie procesu albo sprawdzanie samych plików repozytorium, jak w `tests/sim/rules.test.mjs`.”
- Recipe integration test, *Files*: the files below added, each with what it reads.
- Recipe integration test, *Doubles*: the reason of D-422 is now „sprawdzenie wywołania działa tak samo na Linuksie i na Windowsie, dwóch systemach, na których biegną testy, a urwania odpowiedzi nie widać na Windowsie”; the mention of the gate on Windows is gone.
- (B), under „Gdzie dochodzi nowa mechanika”: „Test niezmiennika simulation-import-cycles sprawdza z tej reguły tylko zakaz kółek importu, a nie to, gdzie dochodzi mechanika.” No other sentence touched.

### Each file and its recipe

Test files that import `node:fs`, `node:child_process` or `node:worker_threads`:

| File | What it reads or starts | Recipe |
|---|---|---|
| tests/balance/campaign.test.mjs | child process | integration (as before) |
| tests/balance/cli.test.mjs | overlays of `balance/overlays/`, writes its own in a temporary directory | integration (moved) |
| tests/balance/fingerprint.test.mjs | copy of the tree, child process | integration (as before) |
| tests/balance/lines.test.mjs | saved records in a temporary directory | integration (as before) |
| tests/balance/measured-archetype.test.mjs | writes an overlay | integration (as before) |
| tests/balance/saved-progression.test.mjs | child process, saved records | integration (as before) |
| tests/balance/threads.test.mjs | child process, worker threads | integration (as before) |
| tests/sim/carried-fields-versions.test.mjs | looks for test files on disk | integration (as before) |
| tests/sim/carried-save.test.mjs | `saved-game-version-24.json` | integration (moved) |
| tests/sim/content-identifiers.test.mjs | source files | integration (A) |
| tests/sim/import-cycles.test.mjs | source files of the simulation, tsconfig | integration (A) |
| tests/sim/map-run-repeatability.test.mjs | child process | integration (as before) |
| tests/sim/rules.test.mjs | source files | integration (A) |
| tests/sim/simulation-inputs.test.mjs | only the directory listing of the built simulation, to import every module; calls functions in memory | unit (stays) |
| tests/sim/simulation-randomness.test.mjs | source files and built files | integration (A) |
| tests/view/character-parts.test.mjs | tokens.css, character-portrait.css | unit |
| tests/view/condition-window.test.mjs | tokens.css | unit |
| tests/view/forest-variants.test.mjs | listing and pixels of the forest pictures and their variants | integration (moved) |
| tests/view/gone-part-lines.test.mjs | program-panel.css | unit |
| tests/view/icon-credits.test.mjs | listing of `assets/icons/`, checks each file is credited | integration (moved) |
| tests/view/icons.test.mjs | icon files, sprite listing and README | integration (moved) |
| tests/view/item-details.test.mjs | tokens.css, item-details.css | unit |
| tests/view/memory-limit.test.mjs | child processes, test files | integration (as before) |
| tests/view/over-screen.test.mjs | tokens.css | unit |
| tests/view/own-save-server.test.mjs | HTTP server, SQLite, temporary files | integration (no longer in both) |
| tests/view/page-document.test.mjs | child process | integration (as before) |
| tests/view/page-icon.test.mjs | the built page `dist/public/index.html` | integration (moved) |
| tests/view/region-strip-layer.test.mjs | tokens.css | unit |
| tests/view/region-strips.test.mjs | tokens.css and the PNG headers of the region pictures, whose size it checks | integration (moved) |
| tests/view/resurrection-plaque.test.mjs | resurrection-plaque.css | unit |
| tests/view/run-header-look.test.mjs | tokens.css | unit |
| tests/view/scene-figure.test.mjs | sprite listing and pixels | integration (moved) |
| tests/view/scene-frost-contrast.test.mjs | tokens.css | unit |
| tests/view/scene-look.test.mjs | tokens.css | unit |
| tests/view/scene-picture.test.mjs | sprite files: existence, pixels | integration (moved) |
| tests/view/scene-pictures.test.mjs | sprite listing, which is its expected set of held things | integration (moved) |
| tests/view/terrain-drawing-numbers.test.mjs | built files of the view, searched as text | integration (moved) |

The helpers of `tests/view/` that the search also finds are no test files: drawings-modules.mjs, game-stylesheets.mjs, memory-limit.mjs, memory-limit-child.mjs, png-pixels.mjs.

Test files that read through a helper or a product function, without such an import:

| File | What it reads | Recipe |
|---|---|---|
| tests/balance/check-map.test.mjs, overlay.test.mjs | overlay files through `readOverlay` | integration (moved) |
| tests/view/creature-movements, fight-coverage, fight-effects, held-things, scene-landscape, scene-props, worn-coverage | pictures through png-pixels.mjs, checking what the files hold | integration (moved) |
| tests/view/fight-movements, weapon-hand (through figure-pixels.mjs), scene-fight-places | pixels of the game's pictures; the outcome depends on what the files hold | integration (moved, borderline) |
| tests/view/drawings-list, drawings-motion, drawings-page, drawings-unit | child process through drawings-modules.mjs | integration (as before) |
| screen tests that use game-stylesheets.mjs only | the game's styles | unit |

`tests/balance/quick-progression`, `map-watch` and `progression-archetype` were integration tests already (worker threads, fingerprint of the game's files). `tests/balance/gear.test.mjs` passes an overlay path only to `parseArgs`, which reads nothing: unit.

### Checks

- `rg -l "node:(fs|child_process|worker_threads)" tests/sim tests/view tests/balance` — exit 0; every test file is in the first table.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn, 152 info.
- Own extra check: the integration test's *Files* names 65 `.test.mjs` files, no duplicate, each exists; every test file that imports those modules or reads through png-pixels, figure-pixels, layout-rules, drawings-modules or `readOverlay` is either in that list or is one of the 10 style-only screen tests or `simulation-inputs`.
- No test run: only two guideline files changed, and `rg "testing\.md|coding-simulation-module" tests scripts` shows only comments. The full gate is CI's.

## Own-work check

Requirement most likely unmet: every test file stands in exactly one recipe, by what it reads, including files that read through helpers. Check: the duplicate, existence and unlisted-reader check above. It showed no duplicate, no missing file, and only the style-only readers and `simulation-inputs` outside the list. The unit recipe is now the complement of the integration list, so none can stand in both.

## Walk

No behaviour a user sees in the running product is altered: two guideline files.

## Choices

1. Unit *Files* refers to the integration list. Rejected: extending the two hand-kept lists, which had already drifted (`own-save-server` in both). Cost if wrong: one sentence to put back.
2. Criterion: loading styles alone keeps a test a unit test (task question 9); a test whose outcome depends on what another file of the repository holds, or on which files stand, is an integration test. Rejected: counting pictures used as input of a view rule (`fight-movements`, `weapon-hand`, `scene-fight-places`, `scene-pictures`) as part of the game, like styles. Cost if wrong: these four move back.
3. I classified also the files that read pictures through helpers, though point 16 orders the check for files that import the three modules. Rejected: leaving them, which would keep `scene-props` and like files as unit tests while their checks match those of `scene-picture`. Cost if wrong: remove their names from one list.
4. `simulation-inputs` stays a unit test: it lists the built modules only to import them, and no file's content or presence is what it checks. Cost if wrong: one name added.

## Adaptations and notes

- Addition (A) is its own commit. If it is left out, the unit recipe's sentence cites `tests/sim/rules.test.mjs` as an example of an integration test while the file would stand as a unit test, and the four files read source files, so point 16 alone already makes them integration tests. Leaving (A) out therefore needs that sentence looked at.
- A hook of this computer stopped my first `git commit` once (it shows the git rules on first use), so the next call committed the main change and (A) together. I reset with `git reset --mixed 29f8cbe07`, before any push, and made the three commits again. The hashes above are the final ones.

## Other places that state what changed

Searched: `(rules|own-save-server|carried-save|overlay|check-map|cli)\.test\.mjs` and `integration\s+test` over tracked files without `.the-way` and `foundations`; `biegnie bramka` in guidelines, tests, foundations and AGENTS.md; several of the file names in `foundations`. Found outside the changed passages: `guidelines/coding-balance-instrument.md:125`, `tests/invariants/test_balance_instrument_file_writes.py:27`, `tests/sim/source-text.mjs:2`, `guidelines/testing.md` section "Mutation testing" (about `rules.test.mjs` and the mutation tool). None states a recipe or level of a file, so none was changed.

## Reaches beyond the dispatch

- `guidelines/coding-simulation-module.md:1-163`, read after the edit, to have the file whole.
- Test files and helpers under `tests/view/`, `tests/sim/`, `tests/balance/` and `balance/cli.mjs`, read by search and ranges, to judge what each reads.

## Working copies

A temporary directory `.runs/executor-14/` held one list of file names for the check; it was removed.

## Unread material

`task.md` and `plan.md`: read only as the passages the handoff copies.

## Searches not found or unclear

none
