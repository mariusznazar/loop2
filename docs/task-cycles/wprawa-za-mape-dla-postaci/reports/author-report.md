# Report of the one author — wprawa-za-mape-dla-postaci

**Status:** done. The code, tests, foundation step, guidelines and skill are committed. One item needs
the human in the request: D-347 carries the projected `TODO` in *Based on* (below).

## Commits (base `432adf8d`)

| Commit | What |
|---|---|
| `2b96252a` | test: simulation tests and fixtures, save version 20 |
| `98ef60c6` | feat: the maps each character completed (simulation, save version 20) |
| `2d9640b9` | test: screen Mapy and screen of a map run |
| `03f05700` | feat: the card line, „Puść w pętlę”, the sentence of a run |
| `c06322ba` | feat: balance instrument, with its test |
| `ffcb7d1b` | test: drivers that start an earning loop, `stryker.config.json` |
| `f27ffafd` | docs: foundation step, test quotations |
| `32096b97` | docs: styleguide and testing guideline |
| `83c76cf0` | docs: skill `loop2-play`, both copies |
| `a95bc638` | docs: one CSS comment |

## Choices of how the maps are carried

- `Character.solvedMaps: MapId[]` — the maps the character completed itself; empty at creation, kept
  through every death. Way rejected: a record by character number in `GameState`. Cost if wrong: a
  later change of shape raises the save version again.
- The manual map run carries two marks. `solvedMapRun` keeps its meaning (the account had solved
  the map at the start; it decides the return of a use of the resurrection, D-190), and the new
  `characterSolvedMapRun` decides practice and the sentence. Way rejected: giving `solvedMapRun` the
  character meaning and adding an account field. Cost if wrong: a rename is another version raise.
- `SAVED_GAME_VERSION` 19 to 20. The load refuses a character map that is not among the solved maps,
  a character mark without the account mark, a mark that disagrees with the character's list, and
  an earning loop on a map its character has not completed. `previous-programs.ts` needed no change.
- `startLoop` checks the character's list alone; the account's list holds every map in it.
- The completion change is written inline in `advanceMinutes`. A helper function took `game.ts` to
  802 lines, over the 800 of D-425; inline it is at 796, so no move commit was needed. The next
  change of `game.ts` is likely to need one.
- Balance instrument: `makeState` gives its one character every map the state holds as solved. Way
  rejected: a second parameter that no caller would set differently.

## Files changed (`git diff --numstat 432adf8d`; 65 files, +1212 −392)

| + / − | File |
|---|---|
| 86/9 each | `.claude/skills/loop2-play/SKILL.md`, `.agents/skills/loop2-play/SKILL.md` |
| 144/114, 2/2 | `foundations/decisions.md`, `foundations/invariants.md` |
| 6/2, 2/2 | `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` |
| 16/9, 6/9, 37/11, 2/2, 17/4 | `src/browser/sim/` `game.ts`, `loop.ts`, `saved-game.ts`, `trip.ts`, `types.ts` |
| 3/2, 1/1 | `src/browser/maps-screen.css`, `run-screen.css` |
| 1/1, 11/5, 16/3, 4/2 | `src/browser/view/` `character-skills.ts`, `maps-screen.tsx`, `trip-lines.ts`, `world-area.tsx` |
| 4/1, 34/1, 1/0 | `balance/engine.mjs`, `tests/balance/engine.test.mjs`, `stryker.config.json` |
| 7/0, 3/1, 2/1 | `tests/invariants/` `program_fixture.py`, `test_character_team.py`, `test_program_closed_lists.py` |
| 181/0, 172/34, 28/16, 21/20, 18/0, 16/4, 11/1, 11/4, 11/7, 11/11 | `tests/sim/` `character-maps.test.mjs` (new), `saved-game.test.mjs`, `trip.test.mjs`, `loop.test.mjs`, `understanding-fixture.mjs`, `previous-programs.test.mjs`, `team.test.mjs`, `judging-record.test.mjs`, `saved-game-pieces.test.mjs`, `catch-up.test.mjs` |
| 1–8 lines each | `tests/sim/` `clothing`, `completion`, `data`, `death`, `gear-acts`, `gear-pieces`, `gear-transfer`, `hatchet-gathering`, `judging`, `loop-record`, `loot`, `pieces-transfer`, `run-record`, `saved-game-spells`, `saved-game-suppression`, `skills`, `suppression`, `time`, `weapon-wear-runs` (`.test.mjs`) |
| 66/10, 31/6, 21/9, 12/7 | `tests/view/` `maps-screen`, `trip`, `account-screen`, `world-area` (`.test.mjs`) |
| 1–9 lines each | `tests/view/` `away-report`, `character-gear`, `character-skills`, `clock`, `end-window-game`, `hint-moments`, `hints-maps-screen`, `state-store`, `uncaught-failure` (`.test.mjs`) |

## Foundation entries

D-489 is placed at the end of the section „Character skills and nature energy”, D-490 at the end of
„Earning loop and time away”.

| Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|
| D-489 (new) | the cycle's | A map opens for the account at its first completion, each character is paid practice for its own first completion of each map, and the card says at each character whether it still would. | Mapy otwiera konto, a wprawę płaci pierwsze rozwiązanie mapy przez każdą postać osobno, i karta mapy mówi przy postaci, czy ją jeszcze dostanie. |
| D-490 (new) | the cycle's | A character runs an earning loop only on a map it completed itself. | Postać puszcza pętlę zarobkową tylko na mapie, którą sama rozwiązała. |
| D-347 | projected | The agent saves the whole console and chronicle under `.runs/checks/` right after an error, before a reload, and at the end of a check, and only then deletes Playwright MCP's console files. | Agent zapisuje całą konsolę i kronikę do `.runs/checks/` zaraz po błędzie, przed odświeżeniem, i na końcu sprawdzenia, a dopiero potem kasuje pliki konsoli Playwright MCP. |
| `solved-map-manual-run` | projected | A manual run of a map its character had completed when it started adds no practice to any skill. | Ręczne przejście mapy, którą jego postać już rozwiązała, nie dodaje wprawy żadnej umiejętności. |
| D-215 | row 2 | The new sentence stands on a manual run of a map its character completed. | Na ręcznym przejściu mapy, którą jego postać już rozwiązała, stoi nowe zdanie. |
| D-329 | the cycle's (holds row 1 whole) | At each character, above „Wejdź”, a line says whether the run would pay practice, and „Puść w pętlę” stands only at a character that completed the map. | Przy każdej postaci nad „Wejdź” stoi linia o wprawie, a „Puść w pętlę” tylko przy postaci, która mapę rozwiązała. |
| D-189 | the cycle's | It keeps what pays loot and loop practice; who is paid practice at a manual completion moved to D-489. | Zostaje przy łupie i wprawie z pętli; to, komu płaci ręczne przejście, przeszło do D-489. |
| D-194 | the cycle's | A manual run pays at its character's first completion of the map. | Ręczne przejście płaci w minucie pierwszego rozwiązania mapy przez tę postać. |
| D-201 | the cycle's | The unpaid practice line stands on a run of a map the character completed. | Linia wprawy, która nie wejdzie, stoi na mapie już rozwiązanej przez postać. |
| D-214 | the cycle's | The state at the start decides both practice (the character's list) and the use returned (the account's), to the run's end and after a load. | Stan z chwili startu rozstrzyga i o wprawie (mapy postaci), i o zwrocie użycia (mapy konta), do końca przejścia i po wczytaniu. |
| D-239 | the cycle's | It keeps the loop's pace; where a loop may go moved to D-490. | Zostaje przy tempie pętli; gdzie wolno ją puścić, przeszło do D-490. |
| D-243 | the cycle's | „Puść w pętlę” stands beside „Wejdź” where D-490 allows. | „Puść w pętlę” stoi obok „Wejdź” tam, gdzie pozwala D-490. |
| D-439 | the cycle's | Only the wording of one rejected way follows D-490. | Tylko słowa jednej odrzuconej drogi idą za D-490. |

D-190, D-134, D-149, D-382, the glossary and the part map are unchanged.

What the request has to show:

- **D-347 `TODO`** in *Based on*, as projected: „Playwright CLI 0.1.22 writing every console line to
  `.playwright-cli/console-*.log` and Playwright MCP writing `.playwright-mcp/console-*.log` … no
  source in the tools' documentation”. *Rationale* and *Rejected* are the definition's, whole, in
  place of the old ones.
- **D-489**, parts its projected entry did not give: *Relations* `none`; *Verification* `invariants:
  solved-map-manual-run. tests: …`; and, moved from D-189, at the end of *Rationale* „Were every
  completion to pay, a fast-forwarded map run would give the same practice as hours of the earning
  loop, leaving the earning loop no reason to exist. Measured in the predecessor game, when every
  completion still paid: … (D-239, D-21).” and at the end of *Rejected* „a manual run of a map its
  character has completed that also pays practice — a fast-forwarded run would give the practice of
  hours of the earning loop”.
- **D-490**, parts added: *Relations* `derives from D-489`; *Verification* `tests: …`.
- **D-214** has a new heading („By which moment's state is a manual map run judged for what it pays
  and returns?”). Its binding sentences keep the account half, which the code still uses for the
  return of a use.
- **Invariant:** I marked it `projected`: its method is `test` as the task asks, and its projected
  `TODO` in *Derives from* became `D-489`.

## Invariant tests changed

- `solved-map-manual-run`: `tests/sim/trip.test.mjs` (two cases now assert the character mark;
  the case „a run of a map that only another character completed, during the run, still pays” lost
  its citation line, since it does not check the new sentence, and cites D-489);
  `tests/sim/saved-game.test.mjs` (the marked-run case rewritten to the new sentence);
  new cases in `tests/sim/character-maps.test.mjs` and `tests/balance/engine.test.mjs`.
- Other files citing an invariant changed only in fixtures (characters given the maps they
  completed), in expected save version, or in `decision:` quotations: `save-version`
  (`saved-game*.test.mjs`, `previous-programs`, `loop-record`), `previous-save-programs-reader`,
  `character-team` (`test_character_team.py`), `program-closed-lists`
  (`test_program_closed_lists.py`), and the invariants cited in `tests/sim/` `catch-up`,
  `completion`, `death`, `gear-transfer`, `judging`, `loop`, `skills`, `team`, `trip`,
  `weapon-wear-runs`, and in `tests/view/` `account-screen`, `clock`, `state-store`,
  `uncaught-failure`.
- One refusal case replaced in `tests/sim/loop.test.mjs`: „a map not solved, though it opens after
  a solved one” (`solvedMaps: []`) became „a map the account solved and the character has not
  completed”. The case on `forestDeep`, a map nobody solved, stays.
- Cause of every expected-value change: the task's *To do* 1–6 and the raised version (D-206).

## Checks

| Command | Exit |
|---|---|
| `node --test tests/sim/character-maps.test.mjs` before the simulation code (5 fail) / after | 1 / 0 |
| `node --test tests/view/maps-screen… world-area… trip.test.mjs` before the view code (4 in maps-screen, 2 in the others fail) / after | 1 / 0 |
| `node --test tests/balance/engine.test.mjs` before `makeState` / `tests/balance/*.test.mjs` after | 1 / 0 |
| Invariant seen failing: practice paid regardless and the character mark dropped at load, `node --test --test-name-pattern="solved\|completed\|completion\|marked\|manual"` over `character-maps`, `trip`, `saved-game`, `engine` (6 fail) / code restored | 1 / 0 |
| `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` on the last commit (4122 pass) | 0 |
| `npm run typecheck`; `npx eslint` and `npx prettier --check` on the changed files; `node tests/quality/eslint-size-rules.mjs` (0 reports) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (8 tests, Ruff and ShellCheck among them) | 0 |
| `python -B -m unittest discover -s tests/agent_workflow -p "test_*.py"` (89 tests) | 0 |
| `tests/invariants/`: the files that use `program_fixture.py` or a solved-map state, and `content_identifiers`, `cross_part_imports`, `browser_view_token_values`, both `balance_instrument_*`; `test_character_team.py` and `test_program_closed_lists.py` failed (3 each) before their drivers gave the character its map, then passed | 1 / 0 |
| `tests/quality/test_mutation_test_selection.py`, `test_node_test_selection.py` (the second through `discover`; as a module name it fails on its import) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 errors, 0 warnings) | 0 |

Not run: `npm test` whole (forbidden by the handoff); the other Python tests (server, deploy,
Docker); StrykerJS (the reviewer's); a full `progression` measurement (not needed); the Playwright
MCP route of the new skill section (D-420: it needs a session started in the worktree). No single
check was seen over 15 minutes; one loop over 18 invariant files passed the 10-minute foreground
limit and ended by itself after about 11 minutes.

I also traced once, in the built code, every earning-loop start refused for the character's list
while the account had the map: it showed `judging.test.mjs` starting loops that were silently
refused (its fixture is fixed); the two other hits are intended refusals.

## Own-work check

Requirement most likely unmet: *To do* 7, the instrument measuring differently with no error.
Check: `progression --maps slopeRidge,forestRavine --seeds 1-20` and `loop --map forest --program
forestBest --hours 8,24 --seeds 1-5` on the base commit and on the branch; `cmp` of both outputs
returned 0 (identical). This does not show on its own that the stock runs pay no practice: the
test in `tests/balance/engine.test.mjs` holds that.

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:53046`.
State composed with the game's functions: Ala completed Skraj lasu and Las, Ola nothing, Ola's
manual run on Skraj lasu a few game minutes before its completion at 16×.

| Case | By what | Verdict |
|---|---|---|
| Card of a completed map: Ala reads the „już rozwiązała” line and has „Puść w pętlę”; Ola reads the „dostanie wprawę” line and has none; both in `text-secondary` | DOM of `#/mapy/forestEdge`, `#/mapy/forest` | pass |
| Map nobody completed (Las — głębiej): the first line at both, no loop button | DOM | pass |
| Ola's run on a map Ala completed: no solved sentence, plain practice line | DOM of the run screen | pass |
| Ola completes: practice enters her skills, her card flips and gains „Puść w pętlę” | run, screen Postać, card | pass |
| After a reload the lines and buttons stay (*To do* 5) | reload, DOM | pass |
| Ola enters the same map again: the new sentence and the unpaid practice line | DOM | pass |
| Ala starts a loop on Las with „Puść w pętlę” | click, card | pass |
| Phone, 360 px: no sideways scroll, the new lines fit | phone config, DOM and screenshot | pass |
| The map stays „rozwiązana” and counted for the account (acceptance criterion) | card tag, catalog counter | pass |
| Side observation | console files: one expected 401 before sign-in, no `uncaught` line | pass |

Not checked in the browser: a death keeping the character's maps (*To do* 6) and the return of a use
once for each map for the account; tests hold both. No error outside the task's scope was found.
Observation for the human: the end-window line of D-216, „…przy pierwszym rozwiązaniu nowej mapy”,
means new to the account; it is unchanged, as D-190 is.

Screenshots (made-up characters, no address or token):

![Karta mapy Las: linia o wprawie przy obu postaciach](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/karta-lasu.png?raw=true)
![Karta mapy na telefonie](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/karta-lasu-telefon.png?raw=true)
![Przejście mapy już rozwiązanej przez postać](https://github.com/mariusznazar/screenshots/blob/af0d68e7f58215769169043b8356228ff387fe74/loop2/wprawa-za-mape-dla-postaci/przejscie-rozwiazanej.png?raw=true)

## Other places that state what changed

Searched with `rg` and `git grep` over `src`, `balance`, `foundations`, `guidelines`, `scripts`,
`deploy`, `.claude`, `.agents`, `README.md`, `AGENTS.md` for: solved map(s), first solving, once per
map, solves its map, pays practice, `solvedMaps`, `solvedMapRun`, „rozwiązan… map…”, „Mapa jest już
rozwiązana”, „wersji 19” and „od 1 do 19”.

- Changed: D-189, D-194, D-201, D-214, D-215, D-239, D-243, D-329, D-439; the invariant; the test
  quotations of the changed sentences; the styleguide rule „The screen Mapy”; the testing
  guideline's two trust-boundary rows (version 20, the new crafted cases); the play skill and its
  twin; comments in `character-skills.ts`, `trip.ts`, `run-screen.css`, `maps-screen.tsx`,
  `maps-screen.css`.
- Named, unchanged because still true: the skill `loop2-balance` („A manual run pays no practice”,
  „Runs of a fed attempt pay no practice”, the first solvings it measures); D-190, D-216 and the
  end-window text (the account's first completion); comments in the code and the catalog about the
  account's solved maps.

## Reach beyond the dispatch

- D-216 and D-439, read whole: the search showed them near the changed rule.
- The skills `record-decision` and `record-invariant` with their templates and the shared rules
  (the foundation step selects them); `ui_check.md` and `walkthrough.md` (the method names them);
  the glossary terms „completion” and „manual map run”.
- Code and tests of the balance instrument and every test the change broke.
- `.agents/skills/loop2-play/SKILL.md`, the twin of the skill the task changes.

## Working copies

- `.runs/author/base` (worktree of `432adf8d`, for the measurement) — removed with
  `git worktree remove --force`, then `git worktree prune`.
- `.runs/author/screenshots` (clone of the screenshots repository; the skill names
  `.runs/screenshots`, the handoff's directory was used) — removed.
- `.runs/author/` (scripts, composed state, logs) and `.playwright-cli/` — removed.
- Left on purpose: `.runs/checks/` (the saved console and chronicle, D-347). The game was stopped
  with `npm run local:stop` and both browser sessions closed.

## Unread material

Every guideline, skill, decision, invariant, fact and passage of the definition the handoff names
was read whole. Of the files changed, these were read in part, against the method's „whole”:
`src/browser/sim/types.ts`, `saved-game.ts`, `loop.ts`, `maps-screen.css`, `run-screen.css`,
`character-skills.ts` (the changed ranges), the invariant tests' Python drivers and most changed
test files.

## Searches not found or unclear

- Whether resolving a projected invariant's `TODO` in *Derives from* makes the entry `the cycle's`:
  the foundation step names only a link in *Relations*.
