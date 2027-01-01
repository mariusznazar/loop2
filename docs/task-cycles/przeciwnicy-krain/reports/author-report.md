# Author report: przeciwnicy krain

**Status:** done with concerns

Concerns:
1. The branch conflicts with the newest `origin/main` (PR #338) in both copies of `loop2-play/SKILL.md`; I did not merge main.
2. Acceptance criterion 1 is held by a committed test of the attack draw of every map, not of the whole map run. The whole run was compared once against the base (408 runs, equal). A test pinning whole-run results was rejected: every later balance change of a map would break it.

## Commits

- `865726354` feat: :sparkles: attack a journey with the opponents of its land
- `a1289b0ec` fix: :bug: draw a map run's attack from the map the minute is given
- `fefebd3df` docs: :memo: bring the second copy of loop2-play in line

Pushed to `origin/task/przeciwnicy-krain`. CI on `fefebd3df`: run 53132210715, success in all jobs.

## Files changed (base 4cd1e2ac5)

- `.agents/skills/loop2-play/SKILL.md` +13 -0
- `.claude/skills/loop2-play/SKILL.md` +13 -0
- `foundations/decisions.md` +75 -13
- `guidelines/coding-saved-game.md` +6 -1
- `guidelines/coding-simulation-module.md` +1 -0
- `guidelines/testing.md` +3 -2
- `src/browser/journey-page.css` +14 -0
- `src/browser/sim/attack-cooldown.ts` +94 -12
- `src/browser/sim/combat-spells.ts` +0 -10
- `src/browser/sim/combat.ts` +29 -11
- `src/browser/sim/data/lands.ts` +74 -1
- `src/browser/sim/judging.ts` +2 -2
- `src/browser/sim/opponent.ts` +35 -0
- `src/browser/sim/run.ts` +23 -26
- `src/browser/sim/saved-game.ts` +37 -14
- `src/browser/sim/types.ts` +5 -0
- `src/browser/view/combat-line.ts` +3 -3
- `src/browser/view/fight-strength.ts` +13 -9
- `src/browser/view/journey-page.tsx` +18 -6
- `src/browser/view/journey-words.ts` +23 -2
- `src/browser/view/knowledge-card-facts.ts` +17 -7
- `src/browser/view/opponent-row.tsx` +2 -2
- `tests/sim/carried-document-52.mjs` +4293 -0
- `tests/sim/carried-fields-52.test.mjs` +8 -0
- `tests/sim/carried-fields-versions.test.mjs` +7 -0
- `tests/sim/carried-versions.test.mjs` +9 -7
- `tests/sim/journey-attacks.test.mjs` +344 -0
- `tests/sim/journey-fixture.mjs` +12 -0
- `tests/sim/journey-run.test.mjs` +7 -4
- `tests/sim/journey-tiles-run.test.mjs` +0 -9
- `tests/sim/saved-game-dish.test.mjs` +1 -1
- `tests/sim/saved-game-documents.mjs` +12 -0
- `tests/sim/saved-game-fight.test.mjs` +1 -1
- `tests/sim/saved-game-fixture.mjs` +3 -3
- `tests/sim/saved-game-journey.test.mjs` +81 -2
- `tests/sim/saved-game-pieces.test.mjs` +1 -1
- `tests/sim/saved-game-spells.test.mjs` +3 -3
- `tests/sim/saved-game.test.mjs` +7 -3
- `tests/view/combat-line.test.mjs` +11 -0
- `tests/view/fight-strength.test.mjs` +10 -0
- `tests/view/journey-page.test.mjs` +49 -1
- `tests/view/knowledge-card-facts.test.mjs` +28 -2
- `tests/view/knowledge-card.test.mjs` +5 -1
- `tests/view/knowledge-view.test.mjs` +3 -1
- `tests/view/opponent-row.test.mjs` +19 -0

## Save version and the missing versions

- The handoff says the base holds 49; the base `4cd1e2ac5` and `origin/main` hold 52.
- `SAVED_GAME_VERSION` is 55.
- Version 52 has its frozen document `tests/sim/carried-document-52.mjs` (taken from the base) and `carried-fields-52.test.mjs`.
- Versions 53 and 54 have no document on this branch: `VERSIONS_WITH_NO_DOCUMENT = [53, 54]` in `carried-fields-versions.test.mjs`. When main brings 53 with its document and field test, 53 leaves that list.
- A journey that goes on in an older save ends as a safe return (existing carrying).
- Trust boundary: the load refuses `tilesToCamp` that is missing in a journey fight, is no whole number from 0, differs from the character's tile for a fight going on, exceeds `farthest` for the last fight, or stands in a map run.

## Checks

Failing first:
- `node --test tests/sim/journey-attacks.test.mjs` before the implementation: exit 1, 11 of 12 failed.
- `node --test tests/sim/saved-game-journey.test.mjs` before the load checks: exit 1, 4 failed.
- The five new view tests against the base build: exit 1, 6 failed, all on assertions.
- Load checks broken one at a time, only their test run: each exit 1.
- The camp-minute test and the every-map draw test were written after the code; they passed on first run and have no failing run.

Runs on the change:
- `npm run build`: exit 0 (one type error in `journey-words.ts` was found and fixed).
- Saved-game and carried tests (`tests/sim/saved-game*.test.mjs tests/sim/carried-*.test.mjs`): 691 of 692, 1 failed (a pace assertion of the carried test, fixed); `carried-versions.test.mjs` then exit 0.
- Related sim and view batch: 1676 of 1683, 7 failed (expectations the change makes outdated, updated); those files then exit 0, 157 of 157.
- All test files that mention `attackers` or `attackRandom` (50 files) after the CI fix: exit 0, 924 of 924.
- `eslint` on changed files: exit 1 (8 unused names), fixed, then exit 0. `prettier --check` on changed code: exit 0.
- `tests/quality` size and guideline-table tests: exit 0.
- `tests/agent_workflow/test_loop2_play_skill.py`: exit 0 after the second copy was synced.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings. `tracked_private_paths_check.py tracked-file-private-paths`: 0 listed.
- All maps, every run hashed minute by minute, base build against the change, two shards side by side: 408 runs, identical (rerun after the CI fix). Probe: `reports/author-compare-maps.mjs <dist/browser> <shard> <shards>`.

CI:
- Run 53127282030 (`865726354`): failure, 6 tests. The draw read the map's attackers from the data table by id, not from the map `stepMinute` was given. Fixed in `a1289b0ec`.
- Run 53130303998 (`a1289b0ec`): failure, 1 test, the two copies of `loop2-play` differed. Fixed in `fefebd3df`.
- Run 53132210715 (`fefebd3df`): success.

Not run locally: the whole suite, by the handoff's rule; CI ran it.

Commands over 15 minutes: the saved-game and carried batch, 25 min (1504 s) with `--test-concurrency=2`; more processes would shorten it, but the machine rule sets 2. No measurement left to the orchestrator.

## Own-work check

| Requirement | Check | Shown |
|---|---|---|
| 1 opponents in data, one place | `journey-attacks` data test, data-only opponent test | holds |
| 2 attack on a journey | quiet, sum of chances, flight, camp minute, discovery tests | holds |
| 3 growth, halves up, kept for the fight | `opponentOf` tests, save tests | bear 25: paw 11, counter 23 |
| 4 condition | D-1511 test | holds |
| 5 true numbers, one place | view tests, walk | holds |
| 6 journey page | `journey-page.test`, walk | holds |
| 7 Wiedza „Skąd” | `knowledge-card-facts.test`, walk | holds |
| 8 save | `saved-game-journey`, carried tests | holds |
| 9 skill | both copies | holds |
| maps unchanged | draw test, 408-run comparison | holds |

## Walk through the running product

The change alters what the player sees. Local game (`npm run local`, https://127.0.0.1:51815), Windows 11, headless Chromium of `playwright-cli`, desktop 1280x720 and phone 360x740 with touch. States composed with the simulation's functions and sent by the page's own save request. Browser closed, start stopped.

| Case | By what | Verdict |
|---|---|---|
| journey page lines and sentence | desktop, phone | pass; no horizontal overflow |
| wolf card „Skąd” | desktop, phone | pass |
| fight won (fox, 6 tiles, 34 health, turns 28/22/16/10/4/0) | desktop, phone | pass: figures, health bar, chronicle |
| death against a bear 30 tiles out (106 health, paw 11, crush 38, counter 24) | desktop, phone | pass: turns, bar, end window |
| rule „Zdrowie przeciwnika co najmniej 30” against a wolf 20 tiles out (34) | desktop | pass: the rule is „potem” |
| reload in the middle of a fight | desktop, phone | pass: 100 health, stamina 0, character 63 before and after; chronicle 106/106 on desktop |
| reduced motion, fight won | phone layout with `prefers-reduced-motion: reduce` | pass: same numbers; the scene still shows both figures |
| side observation | | see below |

Side observations, none fixed (none is this change's doing as far as I saw; causes not verified):
- A hint window such as „Postać marznie” covers much of the scene on desktop, including the character's figure, while the fight goes on.
- Several „Nowa postać” windows stack up on the first load of a composed state (likely an artefact of composing).
- During a fight the rules read „Wykonano 0×”; the counts appear once the fight resolves.
- The only console errors were two 401 answers of `/api/account` before sign-in.

Not checked: reduced motion on desktop; a fight at pace 2×; a flight by „Podmuch” and a discovery of a creature in the browser (tests only); a fight reached by playing rather than composing; the condition „Czas do możliwej napaści” on a journey in the browser (tests only); the scene's motion frame by frame (screenshots only).

### Screenshots

Repository `mariusznazar/screenshots`, branch `loop2/przeciwnicy-krain`, commit `eb958a72a9e1fab4b99b332f9ce8cf8273c1e6d0`. Each link is `https://github.com/mariusznazar/screenshots/blob/eb958a72a9e1fab4b99b332f9ce8cf8273c1e6d0/loop2/przeciwnicy-krain/<name>.png?raw=true` with these names:

- `desktop-fight-won`, `desktop-fight-bear`, `desktop-death-window`, `desktop-reloaded-mid-fight`, `desktop-rule-sign`, `desktop-journey-page`
- `phone-fight-won`, `phone-death-window`, `phone-reloaded-mid-fight`, `phone-chronicle`, `phone-creature-card`, `phone-journey-page` (a full-page shot, so the fixed bottom bar stands in its middle)

## Foundation entries

| Entry | Mark | English | Polish |
|---|---|---|---|
| D-1161 | projected | A land also holds its journey opponents; adding one is a change of data alone. | Kraina trzyma też przeciwników podróży; nowego dokłada się samą zmianą danych. |
| D-1162 | projected | Journey opponents grow with distance without end and keep their numbers for a fight. | Przeciwnicy podróży rosną z odległością bez końca i trzymają liczby przez całą walkę. |
| D-142 | row 4, and the cycle's | An attack on a journey follows the land and distance of the tile; after a flight the quiet halves below the shortest too. | Napaść w podróży idzie za krainą i odległością kafelka; po ucieczce spokój dzieli się na pół także poniżej najkrótszego. |
| D-1510 (new) | row 1 | Chances of several opponents add; at most one attacks, in proportion. | Szanse kilku przeciwników się dodają; napada najwyżej jeden, proporcjonalnie. |
| D-1511 (new) | the cycle's (carries row 3) | The condition reads only the opponents of the character's tile, the soonest of them. | Warunek czyta tylko przeciwników kafelka postaci, tego najwcześniejszego. |
| D-1512 (new) | the cycle's (part of row 5) | A fight's record on a journey gives the health of the distance where it began. | Zapis walki w podróży podaje zdrowie z odległości, na której się zaczęła. |
| D-1513 (new) | the cycle's (carries row 6) | A creature's card names after the maps the journey lands it attacks in. | Karta stworzenia wymienia po mapach krainy podróży, w których napada. |
| D-1264 | row 5 | The fight row on a journey shows the numbers of the start distance and no words of it. | Pasek walki w podróży pokazuje liczby z odległości początku, bez napisu o niej. |
| D-1470 | row 2 | The journey page says who attacks in each land and that farther is stronger and more often. | Strona podróży mówi, kto napada w każdej krainie i że dalej jest silniej i częściej. |

- Rows 3, 5 (part) and 6 went to new entries because D-376, D-147 and D-416 passed 600 words with the sentence; those three are unchanged. D-1511 narrows D-376 (its „It goes on holding from then until an encounter” now holds for maps), D-1512 narrows D-147, D-1513 derives from D-416.
- D-142: its title now reads „When can a creature attack a map run or a journey?”.
- D-22: one clause of the rationale now says „of a map”; no mark.
- D-1162 narrows D-1240 (its health numbers are those at the camp); D-1240 is unchanged.
- No pair of examples was added.

## Reaches beyond the dispatch

none

## Working copies

All stood in the worktree and are removed: `.runs/author/` (scripts, composed states, base build, red copies, logs), `.runs/author-npm-ci.log`, `.playwright-cli/`, `.runs/screenshots/`, `.runs/ci2.log`. Kept: `reports/author-compare-maps.mjs`. The local start's database under `.runs/local-start/` is the product's own.

## Other places that state what changed

Searched the tree (without `.the-way`, `node_modules`, `dist`, `.runs`) for „never on a journey”, „nobody attacks”, „no one attacks”, „nikt nie napada”, `attackCooldownPassed`, journey with attack, version 52.
- Changed: D-22 rationale; the three guidelines files; both copies of `loop2-play`; the test comments and names the change made false.
- Removed: the test „on a journey „Czas do możliwej napaści” is that of a map without attacks” in `journey-tiles-run.test.mjs`; the D-1511 test replaces it.
- Named only, outside the repository: the row for `src/browser/sim/combat.ts` and the fight view files in the table „Znane powtórzenia” of the author's private notes is due and now met by `src/browser/sim/opponent.ts`; I did not edit the notes.
- The first search missed that `loop2-play` has a second copy under `.agents/`; CI caught it.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part (most of it; a passage about the mage's look, around lines 1090-1150, only partly).
- Decisions: opened only those the change alters, D-22, D-376, D-147, D-416 and D-1240's passages named in the task; the rest from the index.
- `elements/decisions/skill/read.md` and `projected.md`: not read.

## Searches not found or unclear

- The handoff gives the base's save version as 49; the base holds 52.

## Choices made

- The tile of the camp (distance 0) can be attacked on a journey when the character did not just enter it: the literal reading of „od 0”. If wrong, a one-line filter.
- Maps keep their whole attacker list in the draw; the base took the first only. No map has two, so no run differs.
- `journey-run.test.mjs`: three tests of journey mechanics now run with nobody attacking (`nobodyAttacks` in the fixture) instead of getting new expected values; cost: they no longer cross attacks.
- `saved-game-journey.test.mjs`: a death precondition changed from „hunger” to „combat”.
- `carried-versions.test.mjs`: the pace of journeys is compared with the document's own instead of the literal 1, since version 52's document holds 2.
- Knowledge card tests: „Skąd” expectations gained the lands.
- No invariant test changed.

## Problems observed

- I ran the saved-game batch once with default test concurrency, against the 2-process rule; stopped it and reran with 2.
- `prettier --check` fails on `foundations/decisions.md` and `loop2-play/SKILL.md` on the base too; left as is.
