# Slice 13 — report

**Status:** done with concerns

Concern: `src/browser/sim/saved-game.ts` stands outside the slice's *Change* and I added two lines there (see *Adaptations*). Until Slice 15, a saved game that holds the stop `energy` is refused on load, as before this slice for an unknown kind.

## Commit and files

`0745779b` feat: :sparkles: stop the work at the camp for lack of nature energy at a making (base b6532f1b)

| File | + | - |
| --- | --- | --- |
| src/browser/sim/camp-landing.ts | 1 | 1 |
| src/browser/sim/camp-minutes.ts | 1 | 0 |
| src/browser/sim/camp-pick.ts | 24 | 8 |
| src/browser/sim/saved-game.ts | 2 | 0 |
| src/browser/sim/types.ts | 2 | 0 |
| src/browser/view/camp-lines.ts | 2 | 0 |
| src/browser/view/camp-report.ts | 4 | 3 |
| tests/sim/camp-energy.test.mjs (new) | 157 | 0 |
| tests/view/camp-lines.test.mjs | 1 | 0 |
| tests/view/camp-report.test.mjs | 3 | 2 |

What it does: new stop `{ kind: "energy" }`; `materialsRefusal(store, character, camp, action)` checks the recipe's nature energy, so both the start and the end of the making read it (the finding of Slice 9's review); rank after `fire` and before `leave`, in the pick and in the report's order; `campPickReads` holds a making's energy price; words „brak energii natury”.

The change of the two view test files: the new stop is a requirement of the slice; the order case of `camp-report.test.mjs` got the stop added and its name says „energy”.

## Checks

- `npm test -- tests/sim/camp-energy.test.mjs` before the code (through heavy.py): exit 1, 5 fail, 1 pass, all five on assertions. The one that passed holds the taking of pieces and energy at the end, which the base already did.
- After the code, each `npm test -- <file>` through heavy.py:
  - exit 0: camp-energy (6), camp-minutes (22), camp-pick (22), camp-return (8), camp-lines (4), camp-report (10); beyond the slice's *Checks*: camp-landing (17), camp-lantern (8), camp-together (14).
  - `tests/sim/saved-game-camp.test.mjs` (beyond the *Checks*, run because saved-game.ts changed): exit 1, 11 pass, 5 fail. On the base b6532f1b: exit 1, 11 pass, 5 fail, the same test names in the lines read. Not this slice's; the plan leaves it to Slices 15-16.
- `npm run typecheck`: exit 0 (also exit 0 on the base before the change).
- `npx eslint` on the changed files: exit 0. `npx prettier --check`: clean.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- Not run: the other saved-game tests, `tests/quality` (the size rule among them), the full gate (CI), StrykerJS (the reviewer's).

## Own-work check

Requirement most likely unmet: "the work goes on by itself once the energy has come back" together with "nothing is made, nothing is taken and no practice comes" at the end. Checks: the minute-by-minute case (stop in minute 19, lantern begun in minute 20, from 30 energy) and the end-of-action case at 39 energy; both failed before the code and pass after. The walk below confirms the first in the running game.

## Walk in the browser

Windows 11, Playwright CLI Chromium, `npm run local` at https://127.0.0.1:52029; composed states (mage, camp program „Wytwórz — Latarenka”, 6 sticks, 2 fibres, burning campfire) sent by the ordinary save request.

| Case | By what | Verdict |
| --- | --- | --- |
| Card of a mage with too little energy reads „W obozie · praca stoi: brak energii natury” | Siedziba, 1280 x 720 and 360 px wide, text read and screenshot looked at | passed; the line wraps inside its card at both widths |
| The work goes on once the energy is back | state with 35 energy, saved 15 minutes ago | passed: card „W obozie · robi: latarenki”, report line „W obozie: praca stała 9 min: brak energii natury” |
| Side observation | | nothing wrong; 0 console messages in the last read |

What I did not check: the report of an absence after a reload of a saved stop `energy` (item 5; needs Slice 15's reading, left to Slice 23 by the plan); a touch session and the phone measure script (360 px was a resize only; no layout or style changed); Firefox, Edge. The report line in the second case came from the catch-up computed on load, not from a stop read from a save. Screenshots were not kept or shown.

## Adaptations

- `saved-game.ts`: `CAMP_STOPS` is a mapped type over `CampStop["kind"]`, so the new kind does not compile (and the tests do not build) without an entry, and the plan's *Change* omits the file while its *Checks* hold `npm run typecheck`. I added `energy: () => refuse()` with a one-line comment: it keeps the reader's behaviour (an unknown kind was refused too) and leaves the reading to Slice 15, which replaces the entry and the comment. Rejected: reading the kind now, which takes Slice 15's work and changes what a trust boundary admits without the version raise. Cost if wrong: two lines. I read `guidelines/coding-saved-game.md` whole for it.
- `materialsRefusal` takes `(store, character, camp, action)`, the shape of `lightingRefusal`, and reads the price by `natureEnergyCost`; rejected: passing the bare energy number beside a second export of `makingEnergy`.

## Reach beyond the dispatch

`guidelines/coding-saved-game.md` (above); `src/browser/sim/saved-game.ts` around `CAMP_STOPS`; `program.ts` `natureEnergyCost`, `landing.ts` `finishUse`, `loop.ts` `passTogether`; `tests/sim/camp-lantern.test.mjs` and `camp-minutes.test.mjs` as the shape of the new test.

## Working copies

All under `.runs/executor-13/` of the task worktree (logs, edit and compose scripts, states, screenshots, a worktree `base/` of b6532f1b with a `node_modules` junction). The junction was removed first, then the worktree (`git worktree remove --force`, `prune`), then the whole directory. The local start was stopped and the browser closed; `.runs/local-start/` and `.playwright-cli/` are the tools' own ignored files.

## Other places that state what changed

Searched: `CampStop`, „brakuje:”, „skrzynka pełna”, `materialsRefusal|makingRefusal|campPickReads`, the orders "fire, …", "hunger, fire", "kinds of stop". Changed: camp-pick.ts, camp-minutes.ts, camp-lines.ts, camp-report.ts, saved-game.ts (outside *Change*), camp-report.test.mjs. Only named, outside *Change*: `tests/sim/camp-pick.test.mjs:452`, a test name listing the order without energy (still true of the five it lists). D-1004 already states the new stop. No repeat of code taken over.

**Unread material:** none of the named material. The styleguide was read whole. Of `.claude/skills/loop2-play/SKILL.md` the named ranges.

**Searches not found or unclear:** the plan's *Change* for Slice 13 lacks `src/browser/sim/saved-game.ts`, which its own `npm run typecheck` needs once the stop kind exists.
