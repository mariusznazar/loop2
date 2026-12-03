# Designer report — spec of mapy-maga

Status: done (revision 1, against `reports/spec-findings.md`)

Spec: `.runs/task-cycles/mapy-maga/spec.md` (the spec as reviewed stands beside the findings as
`spec-reviewed.md`; I edited `spec.md` only)

## Revision 1 — each finding and what changed

1. **The bandages on Martwa strefa** — accepted. Checked in the code: no map lays a bandage
   (`src/browser/sim/data/items.ts:133-134`), no reference program brings one out, and `forestBandages`
   makes none (`settlingGroups` with `bandages: true` adds only `FIGHT_WITH_BANDAGES` and `DRESSING`,
   `tests/sim/reference-programs.mjs:188-200`, `:265-309`); a bandage is made from two moss by
   „Opatrywanie małych ran”, a predisposition of the archetype (`items.ts:201-211`,
   `skills.ts:76-84`, `archetypes.ts:30`). New decision 3: the new program of Martwa strefa makes its
   bandages in the run from the map's moss, as `ravineClub` makes its rope from fibre, and its list
   „Zabierz” names no bandage, only stone and sticks and berries within Zbocze's best program's take
   (8, 7). Rejected there: bandages on the list (no run brings one, so the row holds none and the stock
   stays incomplete); a bandage in the feeders' bring lists or crafted by the stock function. Goals,
   Constraints, Units and *Left to the maker* follow.
2. **The end state of a fed attempt** — accepted. Decision 1 now has two phases and always ends after
   the second: runs of C (with fills) until the chest holds C's own items, the items of the list C's map
   lays that the nearest attempt lacked; then a closing fill by the feeder of every other item of the
   list. The spec states what that end state gives (complete for the club programs; an incomplete list
   judged by pieces; no own item where C never solves, the chain attempt keeping its place on a tie).
   Rejected and added: ending after the last run of C (the reviewer's 2 against 13 pieces), and a fill
   target widened to the measured program's needs (C's runs would no longer be measured as in its own
   check).
3. **Naming in the tables** — accepted. The Constraints line now quotes D-428 as it reads (no condition,
   action or rule; labels, never identifiers) and names separately the instrument's own rule of naming
   no skill, branch or item (`balance/progression.mjs:654-660`) and the skill's sentence. New decision 4:
   the instrument's printed tables stay with labels only; the exception of *To do* 5 binds the tables the
   cycle writes into the request's description, where each comparison row names the spell, club or
   bandage it holds or lacks. Rejected: the instrument printing the thing's name.

## What the task requires, and what I assume

- *To do* 9: the comparison of a wall composes the stock so that the row with the thing carries it;
  the jar's table of task 9 is measured again; no number of a map is tuned for the comparison (*To do* 6).
- *To do* 5 and D-468: both rows by the same stock function as the check, from the same widened
  candidates, with the wall's character and seeds; the check stays with the chain; the row without
  the thing is the best program without the thing.
- Assumed (not a question, as it does not change the design): `MAX_STOCK_RUNS` is an instrument bound,
  not a number of a map, and is kept unchanged; the fed attempt uses it for both of its bounds.

## Questions sent and their answers (batch 1)

1. Is a reason recorded for taking a program's whole stock from one map? — Answer (orchestrator): none
   recorded; the slice report at `0bbc86ac`
   (`docs/task-cycles/zapas-i-wskrzeszenie/reports/slice-04-executor-report.md`, item 3) only describes
   the shape; treat it as the first simple form, keep it wherever one map completes the list. I read
   that item with `git show` and quote it in the spec's *Constraints*: "Cost if wrong: a different way
   of picking the stocking map or program changes only the count of manual runs in the sentence, not
   the shares." and "`stockFor`'s choice of stocking program is not set by the task".
2. Should this spec also settle which programs the row without the thing leaves out (programs other
   than the thing program that hold the club, the bandages or Otul)? — Answer (orchestrator): yes; the
   row without the thing is the best program without the thing; on Martwa strefa a program with the
   club or the bandages holds the thing, and programs with spells stay candidates of that row; the
   caller naming those programs is the smallest way.

No answer opened a new question.

## Ways weighed

Decision 1 (stock): chosen — today's one-map attempts first; only where none completes the list and a
candidate's map lays a missing item, a fed attempt in one chest, filled before each of the candidate's
runs by manual runs of the map that supplied that candidate in its own measurement, one level deep,
bounded by `MAX_STOCK_RUNS`; it replaces today's result only where strictly better. Rejected: the status
quo (no stone; fails *To do* 9); the measured stock given once (built, measured and reverted in task 9);
the measured stock given anew before each run (cheapest, but a chest given, not gathered, which D-468
rejects, and the run count would hide the work); item-wise composition from empty-chest attempts (still
no stone); feeding every candidate always (moves the check of maps in the game for no gain); a separate
stock function for the comparison (D-468 changes, two functions drift).

Decision 2 (holders): chosen — the caller names the programs that hold the thing besides the thing
program; they stay in the check and leave only the pool of the row without the thing; refusals as for
`--thing-program`. Rejected: detection from a program's rules or take list (a program's content states
no holding of a thing; every new thing needs a new rule); a list of programs allowed into the row
without the thing (same effect, longer list); narrowing with `--programs` (changes the check and the
wall's character, against D-468).

## The four checks

Run again on the revision: no placeholder; no contradiction between decision 3 (a new program written
by the cycle) and the non-goal of changing no existing program; the scope now holds four decisions
(stock, holders, the bandages of the new program, naming), still one change, the plan may slice them;
fixed two-way readings added: C's own items, the end of a fed attempt after the closing fill, and which
tables name the thing. The first round's results below stand.

1. Placeholders, `TBD`, empty sections: none.
2. Contradictions: none found between sections, nor with the task or the foundation read. D-468 changes
   as the spec names (its accepted cost goes, its sentence on the row without the thing gains the
   named holders); the check of each map keeps its chain, as D-468 and *To do* 5 ask.
3. Scope: the spec settles two choices, the stock composition and the holders left out of the row
   without the thing. They are independent in code (the stock function; the comparison's pool and the
   flag), but both are needed before any comparison table of this task means anything, so they belong
   to one change; the plan may put them in separate slices.
4. Requirements readable two ways, fixed in the spec: "lays an item" is a resource of the map's data
   with a density above 0; the nearest attempt is the one today's rule picks; the fill target is cut to
   what the candidate's own measured stock held; a fed attempt wins only where strictly better; every
   run of a fed attempt is seeded by its place among all its runs.

## Another open design choice found (named, not settled)

- `neededBranches` (`balance/progression.mjs:63`) buys only branches whose effect is `kind: "action"`.
  The branch `cleanFlame` („Czysty płomień”, `src/browser/sim/data/skills.ts:249`, effect
  `{ kind: "cleanFlame" }`) is never bought, so `wastelandCleanFlame`, which *To do* 5 names as an
  example of the row without Otul on Pustkowie and whose comment says it lives on that branch, is
  measured without it (the slice report at `0bbc86ac` already noted it, at 0 % on the first maps). The
  row without the thing on Pustkowie may then come out weaker than a player's, which makes "Otul better"
  easier to reach. The task does not say whether the measurement buys such branches; the orchestrator
  may want to settle it before the Pustkowie comparison is read.

## Reaches beyond the dispatch

- `balance/engine.mjs` lines 1–240 — how a manual run takes from the chest; `makeState` and
  `setProgram` let one state switch program.
- `src/browser/sim/data/items.ts` lines 125–247 and `src/browser/sim/data/maps.ts` lines 395–472 —
  recipes of club, rope, bandage; resources of Zbocze and Las — jar.
- `src/browser/sim/data/skills.ts`, grep of `cleanFlame` and effect kinds — for the observation above.
- Grep of `bringPlan` in `src/browser/sim/` — a run deposits only at completion.
- Grep of take lists, `club`, `bandage`, `wrap` in `tests/sim/reference-programs.mjs` — which programs
  hold which thing, and that no chain map of the game lays an item a program's list misses.
- `git log -S` on `balance/progression.mjs`, `git show 0fde9df0`, the description of pull request #166
  (`gh pr view 166 --json body -q .body`) — the reason of the rebuilt code; then, at the orchestrator's
  pointer, `git show 0bbc86ac:docs/task-cycles/zapas-i-wskrzeszenie/reports/slice-04-executor-report.md`
  (searched for item 3, stock, one map).
- `balance/cli.mjs`, grep of `thing|--programs` — the flags and refusals of `progression`.
- Revision: `tests/sim/reference-programs.mjs` lines 180–319 (`FIGHT_WITH_BANDAGES`, `DRESSING`,
  `settlingGroups`), `src/browser/sim/data/skills.ts` lines 70–84 and
  `src/browser/sim/data/archetypes.ts` (grep of `tending|predispositions`) — whether `forestBandages`
  makes bandages and whether the archetype can make them (finding 1).

## Unread material

- `.runs/orchestrator/pr188.md`: read lines 40–119 and the lines a search for `stockOnMap`, „tłukiem”,
  kamień and stock found; not read whole.
- `tests/balance/progression.test.mjs`: read lines 1–140 and 480–720 and every test's name; lines
  140–480 not read.
- `tests/sim/reference-programs.mjs`: read lines 55–99, 180–319 and 630–935, every export's name and
  every take list; lines 99–180 and 319–630 (the other programs of Las and Las — głębiej) not read.
- `.runs/task-cycles/mapy-maga/reports/spec-findings.md`: read whole; the reviewer's own report and
  `spec-reviewed.md` not read (the dispatch named the findings file).
- The slice report at `0bbc86ac`: read only the lines a search for item 3, stock and one map found.
- Everything else the handoff names was read whole.

## Searches not found or unclear

- The reason for taking a program's whole stock from one map: not found in commit `0fde9df0` nor in the
  description of pull request #166; the slice report the orchestrator pointed to describes the shape
  and gives no reason beyond its "cost if wrong" line (quoted in the spec).

## Working copies

One copy in round 1: the description of pull request #166, written to
`.runs\designer\pr166.md`, removed before the first return. In round
2 the slice report was read with `git show` to standard output, with no copy. The revision made no
copy. `.runs/designer/` is empty; no worktree, clone or script was made.
