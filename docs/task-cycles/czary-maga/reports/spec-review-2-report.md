PASS

# Review of the revised spec — task `czary-maga`

- Reviewed: `.runs/task-cycles/czary-maga/spec.md` (revision) against `.runs/task-cycles/czary-maga/spec-reviewed.md`, the spec I reviewed before. I compared the two with `diff`.
- Method: `.the-way/task-cycle/spec/review.md`, its section for a revised spec. Pinned the-way `45802dc2`; worktree `the task's worktree`, base `6ee55e7e`.
- Also read: `reports/spec-findings.md` and `reports/designer-revision-report.md`, both whole. The orchestrator's three answers, as the coordinator's message states them.

## Earlier findings

### 1. D-71 not listed — resolved

D-71 is the foundation decision on the order of a game minute. The revision changes it everywhere the finding pointed:

- *Constraints* now quotes D-71's order of a minute.
- D2 changes D-71's standstill of nature energy in combat, and it drops the rationale's „the game having no combat spell today”.
- D3 records in D-71 that Otulina stands still in combat, and that the creature's blows count against „Druga skóra” in the last combat minute.
- The new D5 places Otulina in the minute outside combat:
  - its warmth comes in the body's step;
  - one of its minutes passes in that same step;
  - an „Otul” that lands in minute t warms from minute t+1.
- D4's {n} is now tied to D5.
- *Foundation entries* lists D-71 with all of this.

I checked the orchestrator's readings against D-71 and the code. They hold:

- **Warming from t+1.** In `minuteBeforePick` (`src/browser/sim/run.ts:652-663`), the body's step (`bodyMinute`) and the return of energy run first. The ending action lands only after them, through `finishUse` (`:755`). So an effect that „Otul” lands in minute t is first read by the body's step of minute t+1. That is D-71's „a campfire and a stick lit in a minute warming from the next”.
- **60 warm minutes, as a campfire gives.** A campfire lit in minute t warms in minutes t+1 through t+60:
  - in each of those minutes the body's step reads it as burning;
  - `worldMinute` then takes one burning minute off, after the body's step.

  D5's count matches: one of Otulina's minutes spent in each body step, the note reading „otulina 60 min” right after landing, and Otulina ending when {n} would reach 0. That gives the same 60 warm minutes. It agrees with D-71's rationale: „a campfire's minutes of burning are as many warm minutes”.
- **Death in the minute of the landing.** The death branch of `minuteBeforePick` (`:664-681`) returns before the ending action lands. So an „Otul” ending in a minute of death takes no hold, as D5 says. D5 also spends Otulina's minute in the body's step, so the warmth and the minute stay together in a minute of death too.
- **Combat.** In the attack minute M the body's step runs as in any minute, so Otulina warms and passes there, and the attack comes later, in `finishMinute`. In M+1 through M+5, `minuteBeforePick` skips the body while `activeCombat` is set (`:644-650`), M+5 included. `finishMinute` resolves the turns afterwards (`:837-857`). That matches D3 and the D-71 entry: Otulina stands still, and the „Druga skóra” blows count in the last combat minute.

### 2. D-337's rationale says the order of the notes is loop's — resolved

The D-337 entry in *Foundation entries* now changes the rationale too:

- The game now has the note loop had for its wrap.
- It stands where row 6 puts it, in place of „bez ognia {n} min”.
- It does not stand where loop put it, between „marznie” and „przy ogniu”.

D4's order is unchanged, as the orchestrator answered.

### The three remarks

All three now stand under „Notes for the foundation step”: the glossary term „combat turn”, D-140's *Rejected* on „Rozbłysk”, and the „about 27 rows” of D-199 and D-416. I checked D-140's longer quote against `foundations/decisions.md:7039-7041`, and it is exact. The line „entries left as they are” now says only that the glossary gets no term „spell” (row 26). It no longer contradicts the note on „combat turn”.

## What the revision broke besides

Nothing. The new or changed text in D2, D3, D4, D5, *Goals*, *Open choice*, *Constraints* and the D-71 and D-337 entries gives the same minutes and steps throughout. Nothing contradicts the task's rows or *To do* items, D-71, D-141 or the code. Nothing outside the diff changed.

## Reaches beyond the dispatch

None beyond the first review. The places in `run.ts` and D-71 were read there. This time I read `run.ts:640-700` and `:827-857` again to check the readings above.

## Working copies

None made. `.runs/spec-review/` was not created.

**Unread material:**
- `src/browser/sim/run.ts`: read in part, as in the first review (lines 415–440 and 630–910). `worldMinute` was not read. I took its place after the body's step from the order of the code at `:652-685` and from D-71, not from its body.
- Everything else named here was read whole: `spec.md`, the diff against `spec-reviewed.md`, `reports/spec-findings.md`, `reports/designer-revision-report.md` and D-71 (`foundations/decisions.md:5797-5808`, read in the first review).

**Searches not found or unclear:**
- Whether row 6 meant loop's order of the notes: still unclear from the task. The spec keeps the literal reading, as the orchestrator answered, and the D-337 rationale now says so.
