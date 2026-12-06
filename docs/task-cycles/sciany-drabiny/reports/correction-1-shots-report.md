# Report — screenshots of the completion texts (correction 1, remark 5; task cycle `sciany-drabiny`)

Worktree the task's worktree, branch task/sciany-drabiny, head a8e0f6223af6393bc61ac093a51373496b00d234. No tracked file was changed (`git status --short` empty at the end, in the worktree). No product code written.

## Result

All four states were composed without playing and without new code; four screenshots were taken and pushed in one commit, `b58f0af161fd68eb39a395193a9330a705e5ffd1`, on `loop2/sciany-drabiny` of `github.com/mariusznazar/screenshots` (the other screenshots of the cycle on that branch were kept; commit author address read: the private one, as D-419/the git rules accept). The files were read back at that commit with `gh api` (all four listed).

## What the screen is

The completion text of a map is shown in two places: the **title of the end window** („Koniec przejścia” + `completionText`, `endTitle` in `src/browser/view/end-window-lines.ts:60-64`, green) and as a line of the chronicle (`chronicle-entries.ts:410`, built from the event `mapRunCompleted`). A loaded save carries no events (skill, "What this start cannot check"), so the chronicle line is not reachable by composing; the end window is. After the reload the page opens on the screen of the run at `#/postac/1/przejscie` (the nav link „Wróć do przejścia · <map> · minuta N” leads to it), which shows the end window of the solved run. The shots are of that window at 1280 x 720.

## Per map

How the state was made (same for all four): the balance instrument's own progression machinery (`balance/progression.mjs`: `programStock`, `seedRunsOf`) gave the character the map's best reference program is measured with on seeds 1-100 (its ranks, its gear, its stock in the chest from the manual runs of the maps before it, all complete); `compose.mjs` built the game with `makeState` (balance engine), `send` (the game's own start), `advanceMinutes` to the end, `settleCompletion`, `withSaveTime`, `savedGame`, and checked it with `loadSavedGame` ("state", accepted). The seed was the one the game's `send` gave at real time 1 ms (202132762) and it solved on the first try for each of the four; the balance engine's `runOnce` on the same seed agreed (same outcome, same minute). The document was sent with `PUT /api/saved-game` as the skill says (200 each), the page reloaded, the end window opened.

| Map | Program (best of the map, `correction-1-d-summary-500.md`) | Share solved on seeds 1-100 in this measurement | Seed / minute of the run shown | Screen | Text read in the title |
| --- | --- | --- | --- | --- | --- |
| Las — wyręb | `forestClearcutMaker` | 86 % | 202132762 / 780 | end window, `#/postac/1/przejscie` | „Las — wyręb rozwiązany” |
| Pustkowie — legowisko | `wastelandDenGust` | 97 % | 202132762 / 240 | same | „Pustkowie — legowisko rozwiązane” |
| Zbocze — grań | `slopeRidgeTunic` | 60 % | 202132762 / 567 | same | „Zbocze — grań rozwiązane” |
| Las — matecznik | `forestLairClub` | 42 % | 202132762 / 600 | same | „Las — matecznik rozwiązany” |

Each screenshot was looked at before the push: it shows only the title, the longest streak line („najdłuższa passa N/N”), the deposit line, the last fight, the rules that did not fire, the bar of time and the buttons; the character is „Mag”, the account `shots@example.test` (made-up) is not on any screen; no address, password or token. One oddity that is no fault of the shot: „odsłonięto 3 z 25 kafelków” (wyręb) and similar lines are low because a composed run holds no reveal history (the skill's "late states reached by composing"); in the shots of grań and matecznik the lower part of the window is cut by the viewport (the window scrolls inside), and the matecznik shot shows the orange line „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 0 sztuk.” in the footer — a hint of the game's own about the trip plan, not part of the completion text; I did not check why it shows for this state.

Embed lines:

![Las — wyręb: the end window of a solved run, its title „Las — wyręb rozwiązany”](https://github.com/mariusznazar/screenshots/blob/b58f0af161fd68eb39a395193a9330a705e5ffd1/loop2/sciany-drabiny/done-wyreb.png?raw=true)

![Pustkowie — legowisko: the end window of a solved run, its title „Pustkowie — legowisko rozwiązane”](https://github.com/mariusznazar/screenshots/blob/b58f0af161fd68eb39a395193a9330a705e5ffd1/loop2/sciany-drabiny/done-legowisko.png?raw=true)

![Zbocze — grań: the end window of a solved run, its title „Zbocze — grań rozwiązane”](https://github.com/mariusznazar/screenshots/blob/b58f0af161fd68eb39a395193a9330a705e5ffd1/loop2/sciany-drabiny/done-ridge.png?raw=true)

![Las — matecznik: the end window of a solved run, its title „Las — matecznik rozwiązany”](https://github.com/mariusznazar/screenshots/blob/b58f0af161fd68eb39a395193a9330a705e5ffd1/loop2/sciany-drabiny/done-matecznik.png?raw=true)

## Unread material

- `src/browser/view/chronicle-entries.ts` beyond lines 390-420 and the rest of `end-window-lines.ts` beyond lines 30-110: read only for where the completion text is shown.
- The text of `balance/progression.mjs` outside `measureProgression`, `stockFor`, `programStock`, `seedRunsOf`, `measureProgram` (lines 255-400, 797-1010).
- The skill `loop2-balance` beyond its first 150 lines; the reports of the earlier walks (`executor-21-walk-compose.mjs` read in full, the other two named in the handoff not read).
- `.the-way/task-cycle/change/ui_check.md` (the handoff pointed at the loop2-play skill, which I read whole).

## Searches not found or unclear

- Why the footer of the matecznik end window says „mapa wpuszcza najwyżej 0 sztuk” was not searched (not part of the remark); the cause is unknown to me.
- Whether a chronicle line of the completion could be shown: not reachable by a composed save (a loaded save carries no events), so not attempted.
- The first background launch of the lab (before the file was modified) started an unmodified copy of it that I stopped by its process number (33376); its half-written output was overwritten by the second, complete run. Nothing from the first was used.

## Working copies and commands

Stood and were removed (by full literal paths, `rm -rf`, exit 0, `ls -a .runs` shows none of them): .runs/shots/ (lab, compose, send script, states, inputs, logs, the four PNGs), .runs/screenshots/ (the clone), .playwright-cli/. The browser was closed (`playwright-cli close`), the game stopped (`npm run local:stop`: "Local starts stopped: 1"). Remaining: .runs/local-start/38496-52545-c21726455fff2b8f/ — the start's own database, which the skill says stays until the next start (a file the product's own tools made).

Kept beside this report (`reports/`): `correction-1-shots-lab.mjs` (the lab of part B with a capture added; run from a directory two levels under the worktree root, as `.runs/shots/` was), `correction-1-shots-compose.mjs` (run from the root as `node <path> <inputs.json>`), `correction-1-shots-send.sh`, `correction-1-shots-lab-out.txt` (the instrument's tables for the four maps on seeds 1-100 and the picked programs with their solved seeds), `correction-1-shots-compose.log`.

Commands, in order, with exit codes (all from the worktree root):

- `npm run build` — 0.
- `node .runs/shots/lab.mjs --maps forestClearcut,wastelandDen,slopeRidge,forestLair --seeds 1-100 --jobs 18 --out .runs/shots/lab-out.txt` — 0, 255 s.
- `node .runs/shots/compose.mjs .runs/shots/lab-out.txt.<map>.inputs.json` for the four maps — 0 each (the first try, from another directory, failed with ERR_MODULE_NOT_FOUND, exit 1, since the script reads `dist/` from the current directory).
- `npm run local` (background) — line `Local game: https://127.0.0.1:52545`; `playwright-cli open`, account made through the card, four times `sh .runs/shots/send.sh <map>` (`200 {"revision":1..4}`), `playwright-cli reload`, `eval "location.hash = '#/postac/1/przejscie'"`, `playwright-cli screenshot` — all 0.
- `gh repo clone`, `git switch loop2/sciany-drabiny`, `git add` by path x4, `git commit`, `git push -u origin loop2/sciany-drabiny` (51875ff..b58f0af), `git rev-parse HEAD` = b58f0af161fd68eb39a395193a9330a705e5ffd1, `gh api .../contents/loop2/sciany-drabiny?ref=<commit>` — all 0.
- The full gate was not run, as the handoff says.
