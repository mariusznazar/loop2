# Slice 18 — executor report

## Status

Done. Both checks written, seen to fail on a break, and pass. The walk found no fault. One thing for the orchestrator to judge is under "Observations", point 1.

## Commits and files

- `2a8acf257` "test: :white_check_mark: hold that one seed plays alike in the judging, the earning loop and the manual run, carcass or none" (branch `task/tusze-i-mieso`, not pushed). Base `f4fd687bf`.
  - `tests/sim/carcass-runs.test.mjs` +244 / -0 (new)
  - `tests/balance/agreement.test.mjs` +87 / -1
  - `foundations/decisions.md` +3 / -3: D-439, *Verification*. A `decision: D-439` line now stands on the new test, so the field no longer says that no test checks that the twelve runs read the list „Wynieś”. The carcass halves of the complies and violates examples went with it. The part about the gear the twelve runs start with stays unchecked.

## What the tests hold

- `carcass-runs`, first test: a program with a carcass on „Wynieś” and a rule „Opraw” takes one course from a seed in the manual map run, the earning loop and the judging, over 12 seeds. It asserts first that a carcass is dressed and that the carcass changes the course on some seed.
- `carcass-runs`, second test: a program with no carcass on the list gives the numbers of the base `d12a995ba`, written into the test. A comparison script run on base and on head printed the same output.
- `agreement`: `invariant: instrument-game-agreement`, a cook on „Las — wataha” with wolf carcasses of 5 places, the second one lost, ends each seed in the instrument as in the game. `readyGame` and `agrees` gained an `archetype` option.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| free memory before build (17.3 GB) and before the browser (10.7 GB) | — | above the limits |
| `npm run build` | 0 | ok |
| `npm test -- tests/sim/carcass-runs.test.mjs` | 0 | 2 pass |
| same, break: only the list passed to the judging's new map run emptied | 0 | 2 pass: this break changes nothing, `stepMinute` reads the list |
| same, break: `stepMinute(run, map, program, [])` in the judging | 1 | first test failed (death minutes differ), second passed; source restored |
| `npm test -- tests/balance/agreement.test.mjs`, first run | 1 | 21 pass, 1 fail: the new test's precondition (a second carcass lost) did not hold with `satietyBelow(60)`; changed to 40 |
| same | 0 | 22 pass |
| same, break: `stepMinute(run, map, reduced, [])` in `balance/engine.mjs` | 1 | the new test failed (21 / 1); source restored; rerun 0 |
| `npx eslint` on both test files; prettier | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (run again after the walk) |

Own-work check: the commit holds only the three files above; `git status` is clean. `.the-way` HEAD matched the gitlink. No full gate and no `tests/quality` run, as the handoff says.

## The walk

Local game from `npm run local`, `https://127.0.0.1:57182`, Windows, Chromium through Playwright CLI, one session at a time, closed at the end. Computer layout at 1280x720; the movement in a scene drawn by the graphics card (ANGLE, RTX 3070 Ti, D3D11); phone layout at 360x740 with touch. A made-up account (example.test). States composed with the simulation's functions and sent by the save request.

| Case | Computer | Phone |
| --- | --- | --- |
| chest counter counts 5 places per carcass (33/60); tiles of the four things | pass | pass |
| details: carcasses (5 places, „łup po pokonanym ataku”, list „Wynieś”), meat (two „Skąd” lines), dried meat | pass | wolf carcass only |
| chronicle: carcass taken („Bierze łup: …, tusza wilka”) | pass | not walked |
| chronicle: lost („za mało miejsca w plecaku: tusza wilka”) | pass | pass |
| chronicle: off the list, silent | pass | not walked |
| backpack counter with a carcass (10/15), lost case 11/15 | pass | counter seen with no carcass in it |
| note at a carcass target (D-306): „brak w plecaku — reguła poczeka” | pass | pass |
| „Opraw” reasons: „brakuje 1 × tusza wilka”, „robi to kucharz” (mage), „nie znasz jeszcze celu” (cook, no carcass known) | pass | „brakuje” pass, others not walked |
| the mark and its explanation | pass | pass |
| the mark goes after a change of the list | see Observations 1 | not walked |
| the rule row, its reason and mark at the fixed row height (PR 326) | — | pass: reason cut with „…” („brakuje 1 × tusza …”), as the decision on the phone row says; the layout measure lists nothing |
| entrance warning „mapa wpuszcza najwyżej 10 miejsc” („wasteland”) | pass | pass |
| „Las — rozstaje”, „Las — młodnik”, „Zbocze — hala” name carcasses, meat, dried meat among what does not go in | pass | not walked |
| movement of the cook: bends with the knife, no carcass drawn; cleaver icon in the caption | pass (12 stills) | not walked |
| tree „Oprawianie” on Postać (from level 1 and 2, „teraz → po kupnie”) | pass | pass |
| tree in Wiedza (costs 1,1,1 and 1,2) | pass | not walked |
| wolf card in Wiedza, „Łup” lists „1 tusza wilka” | pass | pass |
| camp card „W obozie · robi: mięso” and „robi: suszone mięso” | pass | pass |
| camp report names meat, dried meat, „Oprawianie +3”, „brakuje: tusza wilka” | pass | pass |
| camp editor: „Opraw” in „Żywność” after „Ugotuj w garnku”, 20 min, description names the chest | pass | not walked |

The layout measure in phone layout lists nothing on the run screen, Siedziba, the tree and the map page. Under an open card or a tutorial window it lists the covered controls, which is what covering does.

The browser console held 0 messages in each of the three saved dumps. The server log held one `account-mail.send` failure, which the skill of playing the game names as expected (no mail leaves).

### Screenshots

Public repository `mariusznazar/screenshots`, branch `loop2/tusze-i-mieso`, commit `86da21d6200221fc9bc07a1b348718d5dcefb3e7`. Each link is `https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/<name>.png?raw=true`.

| Link | Shows |
| --- | --- |
| [carcass-mark-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/carcass-mark-phone.png?raw=true) | rule „Opraw” with its cut reason, the mark and its explanation |
| [carcass-lost-chronicle-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/carcass-lost-chronicle-phone.png?raw=true) | chronicle line of the lost carcass |
| [cook-dressing-scene](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/cook-dressing-scene.png?raw=true) | the cook dressing, caption with the cleaver icon |
| [meat-details](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/meat-details.png?raw=true) | details of meat with two „Skąd” lines |
| [dressing-tree](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/dressing-tree.png?raw=true) | tree „Oprawianie” on Postać |
| [camp-report-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/camp-report-phone.png?raw=true) | report from the camp |
| [camp-card-drying-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/camp-card-drying-phone.png?raw=true) | card „robi: suszone mięso” |
| [entry-cut-warning-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/entry-cut-warning-phone.png?raw=true) | warning that the trip plan goes in cut |
| [dressing-greyed-mage](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/dressing-greyed-mage.png?raw=true) | „Opraw” greyed, „robi to kucharz” |
| [wolf-card-phone](https://github.com/mariusznazar/screenshots/blob/86da21d6200221fc9bc07a1b348718d5dcefb3e7/loop2/tusze-i-mieso/wolf-card-phone.png?raw=true) | wolf card, „Łup” with the carcass |

### Observations

1. **The mark and „goes at once”.** In a running manual map run I added „tusza wilka” to „Wynieś” of the saved program on Programy; the mark stayed, because the run carries its own copy of the program and the run screen has no editor of the lists. After switching the character to another program and back with „Przełącz postać na ten program”, the rule showed no mark (read right after the switch, before the 15 s wait of a mark, so that reading alone does not prove it; the unit test in `tests/sim/fault-marks.test.mjs` holds the removal through `setProgram`). This matches D-1315 („the program that the map run carries out”) and the explanation („od następnego przejścia”). The task's sentence „po dopisaniu tuszy znika od razu” can be reached by a player only by that switch. Owner, if it is to change: the slice of the mark (D-1315). I did not check „Restart”.
2. The mark appears after about 15 s of play, not on the first frame: the wait of D-305.
3. Outside this task: at 360 px the row of tabs of Wiedza is wider than its frame and scrolls sideways (516 > 352). I did not compare it with the base.

## What I did not check

The cells marked "not walked" above; a bear carcass taken or dressed in a run; „Zostaw co najmniej” on a carcass in the camp; an earning loop with a carcass in the browser; the movement as a video. No full gate.

## Choices

- The test of one seed overrides `BALANCE.judgingSeeds` with the seeds of real moments, restored in `finally`. Rejected: searching for moments whose seed is one of the twelve fixed ones; it costs a long search and breaks with any change of the seed mix.
- The expected numbers of the list-free program are literals from the base. Rejected: comparing two runs of the head, which would not see a change both share. Cost: a later change of balance has to update them.

## Reaches beyond the dispatch

An account on the local test server; screenshots pushed to the public screenshots repository on its task branch (the branch already held `icons-cleaver.png`).

## Working copies

All under `.runs/` of the worktree, all removed: `.runs/executor-18/` (scripts and logs), `.runs/executor-18/base/` (git worktree of `d12a995ba`, compiled only, `.the-way` not populated in it since no check ran there; removed with `git worktree remove --force`, then `git worktree prune`), `.runs/screenshots/` (clone), `.playwright-cli/`. Kept: `.runs/checks/exec18-chronicle.txt` and `exec18-console-{1,2,3}.txt`. The local game is stopped.

**Other places that state what changed:** searched `foundations/` for other statements that no test reads „Wynieś” with a carcass; none beyond D-439.

**Unread material:** `cycle.md` and the other handoffs and reports of the record directory (not mine to read).

**Searches not found or unclear:** none.
