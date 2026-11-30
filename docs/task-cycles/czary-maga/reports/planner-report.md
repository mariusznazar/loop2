# Planner report — task `czary-maga`

- Status: **returned** — an open design choice stands (method `plan-task`, section 2), so no plan was written.
- Plan: none (`.runs/task-cycles/czary-maga/plan.md` not written).
- Size report: none (`.runs/task-cycles/czary-maga/plan-size.md` not written; `slice_size.py` not run, since there is no plan to measure).
- Base read: worktree `the task's worktree`, branch `task/czary-maga`, commit `6ee55e7e`; pinned the-way `45802dc2`.

## 1. The open design choice

### 1.1 The frame of the temperature cell while Otulina lasts and nothing burns on the tile (blocking)

**What the player sees.** A mage casts „Otul” away from any fire on a cold map (Las — głębiej, 7 °C). For the next 60 minutes its body gains 0,1 °C a minute and the map takes 0,06 °C a minute, so the temperature rises. The body row's note says „otulina {n} min” (row 6). Nothing in the task or the foundation says what colour the frame of the temperature cell has during that time.

**Where it shows.**
- D-337, third paragraph (`foundations/decisions.md:11399-11403`): „The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, also once the temperature stands at 37.0 °C, bluish while nothing warms the character and its map is colder than its body, and the plain frame of the button on a map that does not cool it”. Under Otulina, with no fire, none of the three holds. Nothing burns, so the frame is not amber. Something warms the character (To do 3: „Ciepło Otuliny to ogrzewanie”), so it is not bluish. The map cools the body, so the frame is not plain either.
- The styleguide's Roles table ties both coloured frames to these words. `warming-frame` is „Coś grzeje postać: bursztynowa ramka … dopóki na polu postaci coś się pali” (`guidelines/styleguide-browser-view.md:47`). `chill-zone` is „ramka przycisku komórki temperatury, dopóki nic postaci nie grzeje, a jej mapa jest zimniejsza od jej ciała” (`:44`). The rule „Each role in its meaning” makes a changed meaning of a role a changed decision (D-39/D-40), approved before the code.
- Code: `temperatureFrame` in `src/browser/view/body-row.ts:169-173` returns "warming" only for `warmthAt` (a fire or a lit stick). Otherwise it computes a body minute with warmth 0, so under Otulina it would keep returning "cooling", the bluish frame. An executor who leaves it like that makes D-337's „nothing warms the character” untrue. An executor who changes it settles a decision no row gives.
- Row 6 of *Settlements to record* changes D-337 for the note alone, and no other row or *To do* item names the frame.

**Ways open, each with its cost:**
- **a) Amber while Otulina lasts, as at a fire.** D-337's sentence becomes „amber while something burns on the character's tile or Otulina lasts …”. The meaning of `warming-frame` widens to cover Otulina, which is a change of D-39 and of the Roles rows for `warming-frame` and `chill-zone`. The code changes in one function of `body-row.ts`, plus its test.
  - Gain: the frame says what is true, that something warms the mage.
  - Cost: one decision and two styleguide rows more. The frame is amber on a cold map far from any fire, and only the note tells the player why.
- **b) Bluish, as now.** D-337's sentence becomes „bluish while nothing burns on the character's tile and its map is colder than its body”, and the `chill-zone` row changes the same way. No code changes.
  - Gain: the least work.
  - Cost: the frame says „cools” while the temperature rises under Otulina, the very misreading D-337's rationale wanted the frame to prevent.
- **c) Plain while Otulina lasts.** D-337's sentence and the `chill-zone` row change. One branch is added to `temperatureFrame`.
  - Cost: the frame says nothing acts on the character, while Otulina does.
- If nothing is settled: the executor of the body-row slice either guesses or leaves D-337 untrue, and the review of the whole change finds it only after the code is written.

**Recommendation: a).** D-337 says the frame tells what acts on the character, and under Otulina warmth acts on it. It costs one sentence of D-337, D-39's meaning of `warming-frame` and two Roles rows, all written before the code. Whoever decides should also say whether the amber frame stands under Otulina at 37,0 °C too, as it does at a fire. I recommend yes, the same rule.

### 1.2 Nature energy spent by combat spells in the minute of the turns (smaller; decide together)

**What happens in the game.** „Iskra”, „Podmuch” and „Zawierucha” cost energy (10, 20 and 30). They are cast in combat turns, which resolve together in M+5 (D-141). The mage's energy therefore drops in the minute of the turns.

**Where it shows.** D-141 (`foundations/decisions.md:7045`): „During M+1 through M+5 the needs, automatic health recovery and nature energy stand still … the turns change health in M+5”. Its rationale says „the game has no spell of combat today, so energy in combat would serve nothing”. Row 4 settles that energy leaves „gdy czar się dokona”, so the turns would take it in M+5. D-141 names health as the one thing the turns change in M+5, and lists nature energy among the things that stand still. The task lists D-141 only among the decisions it touches („Otulina stoi w walce razem z ciałem”), and no row changes its sentence. A combat spell also makes the energy part of what one encounter gives back to the map run. Its turns read it as earlier turns left it, so a mage with 15 energy casts one Iskra and not two. This follows from D-23 and row 4.

**Ways open:**
- **a) Add a sentence of D-141**, listed as a foundation entry from row 4 and *To do* 2: the turns take the energy of the spells they cast in M+5, as they change health. The wording follows from settled matter.
  - Cost: one sentence more.
- **b) Read D-141's „stand still” as only the energy's own return**, which pauses in combat, and add no entry.
  - Cost: none now, but D-141's sentence and rationale stay at odds with the code, and a reviewer may find it.

**Recommendation: a).**

### 1.3 Entries the next plan needs beyond the rows (no choice, but listed so nothing is missed)

- **Six environment facts**, one per new icon title, as the icon `auto-repair` has `game-icons-auto-repair-title` (`foundations/environment_facts.md:277-281`). The icons are `heat-haze`, `spark-spirit`, `wind-slap`, `whirlwind`, `radar-sweep` and `glowing-hands`. The invariant `icon-credits` gets the six identifiers added to its *Rests on* (`foundations/invariants.md:331-341`).
  - Writing the facts needs a read of each game-icons.net page. These follow the established pattern of D-27 and `icon-credits`, so I see no choice in them. They are still entries no row names.
- **A sentence of D-451** from *To do* 18 and row 13: „Odnów — {rzecz}” renews the piece the main hand holds.
- **Sentences of D-199 and D-416** from *To do* 8 and 15: the list of branches with no number, and the counts of trees and branches in the rationales.
  - D-379's sentence reads „ten character skills” at this base, not „nine” as the task quotes. Tasks 9 and 10 changed it. After this task there are fifteen skills, and the count of branches goes from 21 to 30.

## 2. Material for the plan once the choice is answered

None of this is a plan. It is what I read, so the next planner does not read it again.

### 2.1 Where the change lands in the code (verified at the base)

- **Data.**
  - `src/browser/sim/data/skills.ts`: five trees, their branches and new kinds of `BranchEffect`.
    - The trees are energy cost, Otulina minutes, Druga skóra, Iskra damage, Rozbłysk, Wyczuj radius and count, and renew blows.
    - Zawierucha is a branch of `kind: "action"`, as „Ucisk” and „Naprawa” are.
  - `src/browser/sim/data/actions.ts`: six actions with `natureEnergy`, `icon` and `iconTitle`, `revealedBy`, a sixth group in `ACTION_GROUPS` and the combat ones with `combat`.
    - „Odnów” takes `itemTargets: { property: "repair" }`, the same property „Napraw” uses (`src/browser/sim/data/items.ts:95-98`, `:199`).
    - „Wyczuj” takes a resource, as `walkTo` and `gather` do (`src/browser/sim/types.ts:61-84`).
  - `src/browser/sim/data/archetypes.ts:21-32`: the predispositions (row 20).
  - All revealing events exist already: chilled, explored, crafted club, attacked wolf, treeDiscovered (D-128).
- **Engine.**
  - `combat.ts`, `resolveCombat`, holds the turn order, damage, the end and the record (`:119-264`). It needs Rozbłysk, lost turns, the flight ending, Iskra damage, Druga skóra blows and the energy of combat spells.
  - `run.ts:896` holds the attack cooldown, `run.minute - run.attackCooldownStart > attacker.cooldownMinutes`. It needs the half cooldown after Podmuch.
  - `program.ts:462`, `actionRefusal`, gives the refusal reasons and their order.
  - `body.ts` gives Otulina's warmth, capped at 37,0 °C (D-59).
  - `hex.ts` gives the radius by `hexDistance` and the tie order of `nearestTile`.
  - `wear.ts`, `gear.ts` and `pieces.ts` handle the renewing of the piece in the hand.
  - `types.ts` needs the following: Otulina (minutes or blows) on the map run; a new `CombatOutcome` for the flight; a creature's lost turn in `CombatCreatureAction`; the new verbs in `CombatVerbKind`; and the energy in `CombatResult`.
- **Saved game.**
  - `SAVED_GAME_VERSION = 14` (`src/browser/sim/saved-game.ts:108`) goes to 15. New actions are new keys of `minutesByAction`, and the guideline says that alone raises the version. The other new state raises it too.
  - `previous-programs.ts` reads versions up to the imported constant. It needs no code change, but its version cases and the trust-boundary table of `guidelines/testing.md:176-177` gain the version-14 refusal case, as tasks 9 and 10 did.
  - Both files are trust boundaries, so the slice gets a review of its own.
- **View.**
  - `body-row.ts` holds the note (`temperatureNoteText`, `:68-79`) and the frame (§1.1).
  - `combat-line.ts` holds the words of *To do* 5.
  - `character-skills.ts`, `branchText`, and the Wiedza lines are driven by `preview` in the data.
  - `scene.tsx`, `scene-picture.ts` and `run-screen.css` hold Otulina's lasting effect, the mage's place for the three spells (D-318), and Podmuch's end shown as a creature that departs, which D-316's words cover.
  - The icons go in `assets/icons/` (a trust boundary). The credits section reads the data's `iconTitle`.
- **Tests that hold the lists.**
  - `tests/sim/reference-programs.mjs` (876 lines) gets two programs at the end of its list.
  - `tests/sim/saved-game.test.mjs` holds the version document.

### 2.2 The rule of size (D-425: function 200, file 800 lines of code)

I measured it with a probe of the rule's own script at lowered limits, in a worktree of the base. The output is kept in `.runs/task-cycles/czary-maga/reports/planner-size-probe.txt`.

**Nothing at the base is over a threshold, so no move-first slice is required.** These have little room left:

| File or function | Lines of code |
|---|---|
| file `src/browser/sim/game.ts` | 776 |
| file `src/browser/sim/run.ts` | 768 |
| file `src/browser/sim/programs.ts` | 685 |
| file `src/browser/sim/program.ts` | 590 |
| function `Scene` (`src/browser/view/scene.tsx:634`) | 184 |
| function `RulePanelView` (`src/browser/view/rule-panel.tsx:626`) | 184 |
| function `resolveCombat` (`src/browser/sim/combat.ts:119`) | 138 |
| function `minuteBeforePick` (`run.ts:641`) | 135 |
| function `landUse` (`run.ts:292`) | 129 |
| function `plainMapRun` (`saved-game.ts:1197`) | 121 |
| function `CharacterView` (`character-screen.tsx:79`) | 116 |

A plan should put the new engine code in a module of its own, for the spells, rather than in `run.ts` or `game.ts`. It should also add to `Scene` and `resolveCombat` only through helpers. Otherwise it should start with a move.

### 2.3 Facts only later work shows

- ***To do* 16.** The tutorial hints of task 22 are not in the game's data at this base. I searched `src/` for the words of the hint and for „podpowied”, „samoucz”, „tutorial” and „hint”, and searched the git log too. The item drops unless the branch's base moves onto a `main` that holds the hints. A late slice should check again and report.
- ***To do* 14.** The measurement needs the finished code and both reference programs. The progression mode reads `BRANCHES` and `SKILLS` from the built data (`balance/progression.mjs:27`, `:69`; `balance/engine.mjs:65-71`). I expect the instrument to need no change, but only a run shows it.
- ***To do* 17.** This needs the built game. It is a slice of its own after the code, run by `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/ui_check.md`.

### 2.4 The styleguide's order-of-work example

The example (`guidelines/styleguide-browser-view.md:2200-2207`) runs from environment, to values, to one screen, to its states. A plan can follow it:
1. The icon files and their credits.
2. The tokens, if Otulina's effect is a CSS layer with colours of its own.
3. The engine and the data.
4. The screens, each with its states.

## 3. Guidelines found missing or uncertain

- **Roles `warming-frame` and `chill-zone`** (`guidelines/styleguide-browser-view.md:44`, `:47`): they tie the frame to „coś się pali” and „nic postaci nie grzeje”, and leave a lasting warmth with no fire uncovered (§1.1).
- **The scene's layer order** (`:1542-1544`): it has no place for a lasting effect around the mage. Whether Otulina's effect goes under or over the tint, and under the badge over the head, is left to the slice. The styleguide then needs a row, written with `the-way-maintain-styleguide`.
- **The rule of size** (`guidelines/coding.md:289-310`) speaks only of code already over a threshold. It says nothing of a change that would push code near a threshold over it, so the margins in §2.2 rest on review alone.
- **`guidelines/testing.md`, trust-boundary table** (`:176-177`): every raise of the saved game's version has added a named refusal case there. The table needs that line again, which is maintenance, not a gap.
- **`guidelines/coding-saved-game.md:116-131`** lists what the load checks against the data. The new state (Otulina's minutes or blows, the flight outcome, the energy in a combat result) gives it more lines to add.

## 4. Reaches beyond the handoff

- **`foundations/environment_facts.md`**, searched for `auto-repair`: to learn how an icon's title stands in the foundation (§1.3).
- **`foundations/decisions.md`**, D-63, D-59, D-60, D-141 and D-147, opened whole although the index lists them in full: their sentences bear on the energy moment, Otulina's cap and its standing still in combat, and the record's words. D-425 was opened whole as well, as the handoff asks for the rule of size.
- **`balance/*.mjs`**, searched for `BRANCHES`, `natureEnergy` and `ARCHETYPES`: to see whether the instrument hard-codes skills (§2.3).
- **The author's rules** `a note in the author's private vault` and `git.md`: read before scripting and before `git worktree add`, as the session's instructions require.

## 5. Working copies

- **The worktree** `.runs/planner/wt` was a detached worktree of `6ee55e7e`. Its `node_modules` was a junction to `the main checkout of the repository/node_modules`, and it held the probe `tests/quality/size-probe.mjs`.
  - I removed the junction alone with `rmdir`, and the main checkout's `node_modules\eslint` is still present.
  - Then I ran `git worktree remove --force` and `git worktree prune`. The list no longer shows it.
- **The probe outputs and the list of decision ranges** `.runs/planner/size-probe.txt`, `.runs/planner/size-probe.err` and `.runs/planner/heads.txt` were deleted. `.runs/planner/` is empty.
- **Kept:** `.runs/task-cycles/czary-maga/reports/planner-size-probe.txt`, the command and the sizes it measured.

## 6. Unread material

- **Task:** read whole (all 265 lines).
- **Part map, glossary and index** (`foundations/part_map.md`, `foundations/glossary.md`, `.runs/orchestrator/index-plan.md`): read whole.
- **Guidelines:** read whole: `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `styleguide-browser-view.md` and `testing.md`. `guidelines/coding-balance-instrument.md` was not read: no slice was planned, and the handoff names it only where a slice changes `balance/`.
- **Decisions:** all 29 the handoff names were read whole, as were D-63, D-59, D-60, D-141, D-147 and D-425.
- **Invariants:**
  - Read whole: the eight the handoff names (`program-closed-lists`, `content-identifiers`, `instrument-game-agreement`, `save-version`, `simulation-randomness`, `first-map-balance`, `new-account-first-pass`, `exploring-reveal`). Also read whole: the blocks at `foundations/invariants.md:165-404`, `:958-1066` and `:1228-1476`, among them `nature-energy-range`, `icon-credits`, `icon-file-content`, `rule-state-from-pick`, `function-and-file-size`, `program-rule-pick` and `first-exploration-discovery`.
  - Read by name and *Part* alone, not whole: the other invariants whose *Part* names simulation, browser-view or every (`:1-164`, `:405-957`, `:1067-1227`).
- **Code:**
  - Read whole: `src/browser/sim/data/skills.ts`, `actions.ts`, `archetypes.ts`, `items.ts`, `revelations.ts`, and `src/browser/sim/combat.ts`.
  - Read in part: `src/browser/sim/types.ts:40-439` and `src/browser/view/body-row.ts:55-179`.
  - Searched only: `program.ts`, `run.ts`, `saved-game.ts`, `previous-programs.ts`, `data/maps.ts` and `view/credits.ts`.
  - Not read: `body.ts`, `hex.ts`, `game.ts`, the screens Postać and Wiedza, `rule-panel.tsx`, `combat-line.ts`, the scene files, `assets/icons/` and `tests/sim/reference-programs.mjs`. I stopped once the open choice stood, as section 2 of the method returns before the plan.
- **Skills** `.claude/skills/loop2-scene-art/SKILL.md`, `loop2-balance/SKILL.md` and `loop2-play/SKILL.md`, and `.the-way/task-cycle/change/ui_check.md`: not read. The handoff names them for the slices that use them.
- **`.the-way/task-cycle/plan/too_large.md`**: not read, as the handoff says.

## 7. Searches not found or unclear

- **Tutorial hints of task 22:** not found at the base (§2.3).
- **The temperature cell's frame under Otulina:** unclear in D-337, the styleguide's Roles and the task (§1.1).
- **The energy of combat spells in M+5:** unclear against D-141 (§1.2).
- **Two quotes in the task are older than the base:**
  - *To do* 15 quotes D-379's „nine character skills”; the base reads „ten”.
  - The task's quote of D-290 lacks „Napraw”; at the base D-290 holds „Wytwarzanie — „Wytwórz”, „Napraw””.
  - Not a problem, but the entry writer must start from the base's wording.

## 8. Questions for the orchestrator

1. **The frame of the temperature cell while Otulina lasts away from fire:**
   - a) amber, as at a fire (D-337 and D-39 change, plus two Roles rows);
   - b) bluish, as now (D-337 is reworded to „nothing burns”);
   - c) plain.

   Proposed: a), with amber at 37,0 °C too, as at a fire. Evidence and costs are in §1.1.
2. **D-141 and the energy spent by combat spells in the minute of the turns:**
   - a) a sentence of D-141 as a foundation entry from row 4;
   - b) no entry.

   Proposed: a). Evidence is in §1.2.

Once answered, a new plan can take §1.3 and §2 as its starting material.
