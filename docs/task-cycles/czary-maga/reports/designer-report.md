# Designer report — spec of the task `czary-maga`

- Status: **done**
- Spec: `.runs/task-cycles/czary-maga/spec.md`
- Method: `.the-way/task-cycle/spec/SKILL.md` and `.the-way/task-cycle/spec/design.md`, variant the
  designer writing the spec, both read whole; pinned the-way `45802dc2`; worktree
  `the task's worktree`, base `6ee55e7e`.

## 1. Questions sent and their answers

None. Each choice is answered by an approved source (the task's rows and *To do* items, D-337, D-39,
D-141, D-82) or by loop's material that D-39 already takes as the source of the amber; no assumption
that changes the design stands without a source. No reserved choice: the design needs no language,
framework, library, store of data, way of logging in or place to run.

## 2. The choices settled and the ways weighed

### 2.1 The frame of the temperature cell under Otulina (handoff choice 1) — spec D1

Settled: amber (`warming-frame`) while something burns on the character's tile **or Otulina lasts**,
also at 37,0 °C, also while chilled, also on a map that does not cool, with „Druga skóra” while
blows are left; bluish only while no fire, no Otulina and the map colder; plain otherwise.

Evidence beyond the planner's report:

- Loop at `feat/archetypes`, commit `cdc7c0d`, `src/components/probe/RunWorld.tsx`: the temperature
  bar's tone is `freezing ? 'alarm' : atFire || body.wrap ? 'warm' : 'calm'`, so loop shows the warm
  bar under the wrap exactly as at a fire, full temperature included. D-39's rationale takes the
  frame's amber from loop's warm bar.
- The meaning of `warming-frame` in D-39 and in the Roles row is „something warms the character”;
  Otulina warms the character (*To do* 3), so the meaning stays and only the list of when it stands
  grows. Hence no new role, token or contrast pair.
- The planner counted two Roles rows to change. Only `warming-frame` changes: the `chill-zone` row
  and D-39's `chill-zone` clause say „dopóki nic postaci nie grzeje” / „while nothing warms the
  character”, which Otulina already makes false, so they stay true and unchanged.

Ways rejected and why they lost: bluish (frame says „cools” while the number rises; `chill-zone`'s
meaning would become false); plain (says nothing acts); an own colour or role (most entries: D-39/D-40,
token, D-42, `design-token-contrast` and its test, kitchen-sink; loop has none; the note already tells
Otulina from fire); amber only below 37,0 °C (a rule unlike the fire's and unlike loop); a frame by the
net way (rejected by D-337).

The code it extends, `temperatureFrame`, came in commit `3107f6f7`; the change adds a condition and
rebuilds nothing, so the method's rule on quoting the reason of rebuilt code does not apply.

### 2.2 Nature energy of combat spells in M+5 (handoff choice 2) — spec D2

Settled: a sentence of D-141 — the turns take in M+5 the nature energy of the spells they carry out,
each turn reading the energy the turns before it left; the energy's own return still stands still in
M+1–M+5; the rationale's „the game has no spell of combat today” gives way. Rejected: no entry (D-141's
sentence, *Verification* and rationale stay false, and D-82 makes tests expect them); energy at the
attack minute or minute by minute (against row 4 and the one resolution); energy after the encounter
(turns would spend energy not yet paid).

### 2.3 Third choice found — spec D3

No entry holds *To do* 3's „nie ubywa jej minut” (Otulina's minutes stand still in combat): D-141's
needs standing still exclude the warmth, not the passing of the minutes. Settled into the same D-141
change, together with the creature's blows of the turns counting against „Druga skóra” in M+5.
Rejected: placing it in D-58 beside row 5 (splits the list of what stands still in combat from its
test).

### 2.4 Readings picked under check 4 — spec D4

- The note's order: row 6's literal „zamiast „bez ognia {n} min”” — after „przy ogniu” and „nie
  stygnie”. Loop puts the wrap's note before „przy ogniu” (`RunWorld.tsx`, same commit), and D-337's
  rationale says loop had the wrap's note there; I kept the task's words, which Mariusz accepted.
  **This is the reading most worth the orchestrator's glance**: if the intent was loop's order, it is
  one case moved in `needNotes` and a sentence of D-337.
- {n}: Otulina's whole minutes left / blows left; „ciosów” at every {n}, as row 6 writes it.
- The end screen shows the stopped minute's Otulina; „ginie z końcem przejścia” is read as no
  Otulina at the start of a map run.

## 3. The four checks

1. Placeholder, `TBD` or empty section: none; every section holds content. The `{n}`, `{rzecz}`,
   `{ma}`, `{trzeba}` are the game's own words from the task.
2. Contradiction: none found between sections, the task or the foundation. One guideline line first
   quoted text a file would hold; it was reworded to its meaning.
3. Scope: the task is one change by its own frame, but holds parts that could go apart — the engine
   and data of the spells; the body row, the rule panel, Postać and Wiedza; the scene's Otulina
   effect; the reference programs and the measurement (*To do* 13–14); the browser check of the
   club's path from crafting to repair (*To do* 17), which checks the work of tasks 9 and 10 more than
   this one's; and *To do* 16, which drops at this base (planner's report §2.3). The plan should slice
   it; the spec does not split the task.
4. Two-way requirements: picked and written in D4 (order, {n}, end screen) and in D1 (frame at
   37,0 °C, while chilled, on a map that does not cool).

## 4. Reaches beyond the handoff

- `foundations/decisions.md`, **D-58** read whole: row 5 changes it, and D3 weighed it as a place.
- `foundations/decisions.md`, grep for the counts „nine trees and eighteen branches” / „ten character
  skills”, lines 4887, 7607–7608, 7698: to name the counts D-199, D-416 and D-379 carry at the base.
- `src/browser/sim/data/skills.ts`, grep of the `name:` lines: to count trees (10) and branches (21)
  at the base, so 15 and 30 after.
- `src/browser/sim/data/maps.ts`, grep `ambientTemperature`: every map in the game cools the body (25
  and 7 °C), so the non-cooling case is one of tests only.
- `foundations/environment_facts.md`, grep `game-icons-…`: only `game-icons-auto-repair-title` exists
  of the pattern; none of the six new facts.
- `git log -S "function temperatureFrame"` on `src/browser/view/body-row.ts`: commit `3107f6f7`.
- `a path on the author's disk`, branch `feat/archetypes` (commit `cdc7c0d`), read-only through `git grep`
  for „otulin” in `src` and `git show` of `src/components/probe/RunWorld.tsx` lines 300–440: loop's
  tone of the temperature bar and order of the note under the wrap. No checkout was made.

## 5. Working copies

None made. `.runs/designer/` was not created. The old repository was read through `git grep` and
`git show`, with no worktree, clone or checkout.

## 6. Unread material

- Task: read whole (265 lines).
- Planner's report: read whole.
- Foundation entries the handoff names: D-337, D-39, D-40, D-141, D-23, D-59, D-60, D-63, D-175,
  D-177, D-380, D-310, D-451, invariants `nature-energy-range` and `icon-credits`, and
  `foundations/glossary.md` — each read whole.
- `guidelines/styleguide-browser-view.md`: read whole (2213 lines).
- Code: `src/browser/view/body-row.ts` whole; `src/browser/sim/body.ts` whole;
  `src/browser/sim/combat.ts` whole; `src/browser/sim/run.ts` in part — lines 400–479 (`finishUse`,
  `newMapRun`), 640–769 (`minuteBeforePick`) and 800–909 (`stepMinute`, `finishMinute`, the attack
  draw), found by a grep for `natureEnergy`, `resolveCombat`, `attackCooldownStart` and related
  names; the rest of `run.ts` not read, as the handoff names only these places.

## 7. Searches not found or unclear

- The note's order under Otulina: unclear between row 6's literal words and loop's order (D-337's
  rationale, loop's `RunWorld.tsx`); picked in D4.
- An entry for Otulina's minutes standing still in combat: not found; settled in D3.
- The task's quotes older than the base (D-379 „nine”, D-290 without „Napraw”, D-199/D-416 „nine trees
  and eighteen branches” still at the base): noted in the spec's *Foundation entries* so the
  foundation step starts from the base.
