# Executor report — slice 15 of `czary-maga`: the record of an encounter names the spells

## Status

`done with concerns`

Concerns, in short (details below):
- `tests/view/discovery-band.test.mjs` had 5 failing cases on the base `64d0f13c` for the same cause as the chronicle cases. The orchestrator then added the file to this slice's *Change* (a plan/code mismatch resolved by the orchestrator, see *Plan/code mismatch*). Repaired in commit `c0dd2ea6`; the file passes now (10 pass).
- A composed fight that the simulation produced (a Zawierucha program, gale repeated, the character giving up a turn) is refused by `loadSavedGame` with reason `shape`. Not verified; the orchestrator has given its diagnosis to another agent, so I did not pursue it (see *Problems*).

## Commits

- `7fa2ad55` — `feat: :sparkles: the record of an encounter names the spells ...` (on `task/czary-maga`, on top of the base `64d0f13c`). Contains the record change, the new spell test and the chronicle repair.
- `c0dd2ea6` — `test: :white_check_mark: the band of the first chill names the Otul reveal ...` — the discovery-band repair, in its own commit.

## Plan/code mismatch resolved by the orchestrator

`tests/view/discovery-band.test.mjs` was not in this slice's *Change*. The orchestrator added it after my first report, because its five failing cases come from the same cause as the chronicle's three (the first chill's band text now holds the „Otul” reveal; row 15 of the task). Repair: the single constant `CHILL_TEXT` (line 27–28) now reads „Odkryto: Wędruj, Otul, drzewo umiejętności Rzucanie czaru Otulina. W regułach można teraz sprawdzić: Temperatura poniżej … °C.”, the same text as the chronicle repair. No assertion changed. Checks after the repair: `node scripts/test-node-file.mjs tests/view/discovery-band.test.mjs` — exit 0, 10 pass; `chronicle` exit 0 (33 pass); `combat-line-spells` exit 0 (8 pass); `combat-line` exit 0 (8 pass); `npm run typecheck` exit 0; `npx prettier --check` on the file exit 0.

## Files changed

| File | Change | Lines (+/−) |
|---|---|---|
| `src/browser/view/combat-line.ts` | turn words split into `creatureTurnWords`, `characterTurnWords`, `outcomeWords`; lost turn („Wilk zbiera się z ziemi”), flight end („Wilk odleciał — starcie przerwane.”), and the order of a turn by `result.characterFirst` | +78 / −42 |
| `tests/view/combat-line-spells.test.mjs` | new file, 8 cases (written first, failing on the base) | +269 / −0 |
| `tests/view/chronicle.test.mjs` | the first-chill band text (`CHILL_BAND`) and one literal in the copy case now read „Odkryto: Wędruj, Otul, drzewo umiejętności Rzucanie czaru Otulina.” — the cause is row 15 (D-121, D-143); no assertion changed | +2 / −2 |

Base `64d0f13c` → head `7fa2ad55`: 3 files, 349 insertions, 44 deletions.

## Checks (command — exit code)

Base runs were made before any change, on the base commit, in this worktree.

- `npm run build` — exit 0 (before and after).
- `node scripts/test-node-file.mjs tests/view/combat-line-spells.test.mjs`
  - written first, on the base: exit 1, 7 fail, 1 pass (the one that passes is the creature-first Iskra case the base already had). Failing names: „with the character first, the spell's line comes before…”, the two Podmuch cases, the two Zawierucha cases, the refill-and-break case, and „an encounter loaded from a saved game…”. Output: `executor-15-spells-base-run.txt` beside this report.
  - after: exit 0, 8 pass.
- `node scripts/test-node-file.mjs tests/view/combat-line.test.mjs` — base exit 0 (8 pass); after exit 0 (8 pass).
- `node scripts/test-node-file.mjs tests/view/chronicle.test.mjs`
  - base: exit 1, 3 fail (the three first-chill cases: „the first chill gives one entry…”, „…a copy that holds a rule „Eksploruj”…”, „the entry of a discovery keeps the group…”). Output: `executor-15-chronicle-base-run.txt`.
  - after: exit 0, 33 pass.
- `npm run typecheck` — exit 0 (`node scripts/build.mjs --check`).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Not in the slice's *Checks*, run as the own-work checks of the touched files:
  - `npx prettier --check` on the three files — exit 0 (after `prettier --write` on the new test file only).
  - `npx eslint` on the three files — exit 0.
  - Sibling view tests that import the paragraph code: `chronicle-game`, `gear-words`, `world-area`, `end-window-lines`, `chronicle-entries` — all exit 0.
  - `tests/view/discovery-band.test.mjs` — before the repair: exit 1, 5 fail, on the base and on my head (measured). After the repair (commit `c0dd2ea6`): exit 0, 10 pass. See *Plan/code mismatch*.
- Mutation check (own work): reversed the turn order in `combat-line.ts` (`!result.characterFirst`) → `combat-line-spells.test.mjs` exit 1, 7 fail, 1 pass. Restored from git (`git checkout --`), rebuilt → exit 0, 8 pass.
- Not run: `npm test` and any gate or full suite (forbidden by the handoff). `tests/quality/test_node_test_selection.py` not run; the new file sits in `tests/view/`, which the gate's glob already holds (the existing `combat-line.test.mjs` runs from there), so it enters the gate by the same rule — checked by reading, not by running.
- Size rule (D-425): `combat-line.ts` is 175 lines (limit 800 per file); each function is far below 200. Checked by reading; the ESLint size run was not executed.

## Own-work check (SKILL.md section 3)

- Requirement judged weakest: „the creature first only where the character is not first” read against the order the turn gives (D-147), in the case of a lost turn with the creature first. The running game (below) showed only the character-first Zawierucha, so the creature-first lost turn is covered by a unit case alone.
- Check: `tests/view/combat-line-spells.test.mjs` case „with the creature first, a turn it loses to „Zawierucha” reads its getting up before the spell of the same turn”, plus the mutation above.
- Result: passes on the change; fails on the base and under the reversed order (7 fail). The check is adequate for the words; it does not exercise the running engine in that order.

## Walkthrough (walkthrough.md; the change alters the record's words a user reads)

The change alters the words of the paragraph of an encounter, so the walk was made. Route: the game run locally (`npm run local`, a made-up account at `example.test`), composed states from the built simulation (`executor-15-walk-compose-fight.mjs` beside this report), sent through the page's save request, the page reloaded, the paragraph read with `eval` on the page text. Browser: Playwright CLI 0.1.22 at `https://127.0.0.1:61613`, desktop page area (the engine behind the CLI was not checked). Each state was reloaded from the server before reading, so each row is also a load from a saved game.

Cases (the plan, ordered by state):

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | Iskra alone, wolf acts first: „Wilk gryzie: −7 · Mag rzuca iskrę: wilk 18/24 · … · Wilk odskakuje · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.” | page text, chronicle paragraph | correct: spell words, creature first |
| 2 | Podmuch alone: „Wilk gryzie: −7 · Mag rzuca podmuch: wilk 24/24 · Wilk odleciał — starcie przerwane.” | page text | correct |
| 3 | Rozbłysk with Iskra (mage first): „Mag rzuca iskrę: wilk 18/24 · Wilk gryzie: −7 · Mag rzuca iskrę: wilk 12/24 · … · Wilk pokonany.” | page text | correct: the character first in each turn |
| 4 | Rozbłysk with Zawierucha then Kopnij: „Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag kopie: wilk 21/24 · Wilk zbiera się z ziemi · …” ending „Wilk pokonany.” | page text | correct: lost turns read „Wilk zbiera się z ziemi”, character first |
| 5 | Each of cases 1–4 after a save and a reload | page text after reload | correct, same words as before the save |
| 6 | The creature-first lost turn in the running game | not performed: no composed state with Zawierucha without Rozbłysk | unchecked: covered by the unit case only |
| 7 | The end-of-run window (D-368) showing the same paragraph | not performed: no run ended | unchecked: same function, not reached |
| 8 | Layout of the map run screen | screenshot (working copy, looked at, not kept or published) | the screen, the scene and the rule list draw as before; the paragraph stands below the fold, so the verdict rests on the page text (walkthrough §5) |
| 9 | side observation | — | see below |

- What I did not check: the phone layout, the end-of-run window, cases 6 and 7 above; the Zawierucha case with a program that repeats gale (only the Kopnij program).
- Side observation: in the Zawierucha run the program's gale rule fires three times in a row, each cast resetting the two lost turns (D-140 as written), so the record shows three spell lines. It matches the decision, so I did not act on it.
- Screenshot: looked at, not published or kept. The request does not show it to the human; the foundation's place is `github.com/mariusznazar/screenshots`, which I did not push to.

## Reaches beyond the handoff

- `.claude/skills/loop2-play/SKILL.md` (the way into the running game), `.runs/task-cycles/czary-maga/reports/executor-24-walk-compose-flare.mjs` (the composing script of slice 24, the base of mine).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (whole); `guidelines/styleguide-browser-view.md` (partly, see Unread).
- `foundations/decisions.md` D-140, D-146, D-147 (the three entries, whole, by the line ranges of the handoff).
- `a note in the author's private vault` and `git.md` (the hook asked for them before the Python heredoc and the commit).
- `tests/sim/saved-game-spells.test.mjs` lines 1–101 and 700–800 (the helpers for a Rozbłysk character and a saved document; not copied, read only).

## Working copies and their removal

- `.runs/executor-15/` (composing script, state documents, screenshot, logs, base copy) — removed by name with `rm -rf`. Before the removal, the composing script was copied to `reports/executor-15-walk-compose-fight.mjs`, and the check outputs to `reports/executor-15-*.txt`.
- The base copy `.runs/executor-15/base` of commit `64d0f13c` (for the discovery-band measure) — removed with `git worktree remove --force` and `git worktree prune`. See *Problems* for the `node_modules` link incident. `git worktree list` now shows only the worktree of this task.
- `.playwright-cli/` (browser session files, a state copy, the send script, the screenshot) — removed with `rm -rf`.
- `npm run local` — stopped (`npm run local:stop`, one start stopped). The browser session closed.
- Left by the product's own tools: `.runs/local-start/` (the start's database, which the skill says stays until the next start) and `dist/` (ignored build output). Not working copies of mine.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–66 (the Roles table and the rule „Each role in its meaning”) and 1998–2137 („The chronicle of a map run” and „The end-of-run window”). Not read: lines 67–1997 and 2138–2213 — design tokens, contrast, states, layouts, screens. Reason: they govern styling, and this change alters words only; the roles the paragraph uses (`text`, `danger`, `discovery`, `positive`) are unchanged.
- `.runs/task-cycles/czary-maga/task.md` lines 32 and 133–135: I took the passages from the handoff's verbatim copies, and did not open `task.md`.
- Everything else the handoff names I read whole: `slice.md`, `SKILL.md`, `ui_check.md`, `walkthrough.md`, `src/browser/AGENTS.md`, `src/browser/view/combat-line.ts`, `tests/view/chronicle.test.mjs`, `tests/view/combat-line.test.mjs`, D-140, D-146, D-147, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`.

## Searches not found or unclear

- Fixtures in `tests/view/combat-line.test.mjs` omit `characterFirst`, although the type says boolean. Read as absent = creature first (the same order as before). Unclear whether any caller ever sets it to something other than a boolean; the simulation always sets it.
- Searched the tests for the old words („odszedł”, „odskakuje”, „zbiera się”, „odleciał”): only `combat-line.test.mjs` matched; no other test asserts the paragraph's lost-turn or flight words.
- No composed state found for a creature-first Zawierucha in the running game (only the Rozbłysk ordering was composed with Zawierucha).

## Choices, with the way rejected and its cost if wrong

1. The order of a turn: character first where `characterFirst` is truthy; absent counts as creature first. Rejected: making the field required in the function signature (more churn for the test fixtures that omit it). Cost if wrong: none seen; the simulation always sets it.
2. The end of a flight reads „Wilk odleciał — starcie przerwane.”; the creature's own leaving keeps „odszedł”. Rejected: one wording for both outcomes (it would mislabel the flight, D-146). Cost if wrong: none known.
3. The loaded-from-save case uses Iskra with the lost turns, not Zawierucha: a Zawierucha character needs the „galeOpening” branch, and I could not make the loader accept a gale-cast document with a lost turn at the time (see *Problems*). Rejected: a hand-written gale result without the branch (refused as `shape`). Cost if wrong: the walk (case 4) covers the gale words in the running game, so the loaded-gale words rest on the walk alone.
4. The chronicle repair changes two strings (the band text and one literal) to the text the game produces, not an assertion. Rejected: a looser check (contains / regex), which would weaken the test (testing.md, „Changing an existing test”). Cost if wrong: if the band text changes again, these two literals break as the discovery band already does.
5. No size move: the file is 175 lines and below the 800 limit; no function is near 200.
6. The screenshot is not published. Rejected: pushing it to the public screenshots repository without the human's word. Cost if wrong: the request carries no image; the walk verdict rests on the page text, as walkthrough.md allows.
7. `discovery-band.test.mjs` left failing. Rejected: repairing it inside this slice (outside the slice's *Change*; testing.md and the handoff bar it). Cost: its five cases stay red until someone repairs them; the orchestrator must decide who does.

## Problems as observed

1. Resolved: `tests/view/discovery-band.test.mjs` — 5 cases failed on the base `64d0f13c` (measured) and on my head, for the cause the orchestrator named (the band text now holds the „Otul” reveal, row 15). Repaired in `c0dd2ea6`; passes now. Evidence of the failing runs: `executor-15-discovery-band-base-run.txt` and `executor-15-discovery-band-after-run.txt` beside this report.
2. A save the game itself wrote refused on load — observed, cause NOT verified. The composed „gale” scenario with a second rule of Iskra (instead of Kopnij) produced a result whose turn 5 has a creature strike and no character action while the character lived at 100 health (the character gave up its action because no feasible rule remained). `loadSavedGame` refused the document with reason `shape`. Reproduce: in `executor-15-walk-compose-fight.mjs` set the gale scenario's second rule to `spark` and run `node <script> gale <out.json>` after `npm run build`. Guess, not checked: the loader's checks on exchanges or the energy totals reject a turn that has a creature action and no character action while the character is alive. This may be a real defect, outside this slice's scope; it would show to a player as the „Zapis był uszkodzony” message.
3. The base copy removal went against the rule: I ran `git worktree remove --force` on the base copy while it still held its `node_modules` link to the main checkout. I had first tried `rmdir` on the link, which refused and removed nothing, and I did not then remove the link on its own before the worktree removal, as the rule requires. The removal took the base copy's directory, including the link. Afterwards the main `node_modules` was checked: 271 entries, `.bin` with 81 entries, `typescript` present — intact. Rule for the next stage: remove the link itself first (`rmdir` on the link), then the worktree.
4. Three calls were blocked and redone: the git commit (a rules hook asked for `git.md`), a Bash call with a Python heredoc (a rules hook asked for `scripts.md`), and a wildcard `rm` (a path guard). I read the named rule files and redid the calls, the `rm` by name.
