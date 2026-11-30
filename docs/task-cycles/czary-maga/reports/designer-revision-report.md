# Designer revision report — spec of the task `czary-maga`

- Status: **done**
- Spec revised in place: `.runs/task-cycles/czary-maga/spec.md`; the spec as reviewed:
  `.runs/task-cycles/czary-maga/spec-reviewed.md`.
- Read for the revision: `reports/spec-findings.md` and `reports/spec-review-report.md`, both whole;
  the orchestrator's three answers; D-71 (`foundations/decisions.md:5797-5808`) whole.

## 1. Findings and how each is resolved

### Finding 1 — D-71 restates what D2 and D3 change and is not listed

Resolved, with the orchestrator's answer 1 taken as given; reading D-71 and `minuteBeforePick` /
`finishMinute` gave no better-founded reading, only support for it.

- *Constraints* gains D-71: its order of a minute outside combat, „a campfire's minutes of burning are
  as many warm minutes”, its *Verification* „a campfire and a stick lit in a minute warming from the
  next”, its standstill of body and energy in combat, and its rationale's „no combat spell today”.
- D2 now changes D-71 together with D-141 (energy taken by the turns of the last combat minute; the
  rationale's clause goes); its title and cost say so.
- D3 now writes Otulina's standstill in combat and the „Druga skóra” blows into D-71 too; the way
  rejected names both entries.
- New **D5**: outside combat the body warms in its step by what burns on its tile and by Otulina;
  one of Otulina's minutes passes in that same step; an „Otul” landing in minute t warms from t+1, as
  a campfire and a lit stick do. Rejected ways: warming in the landing minute (against the order
  D-71 gives every ordinary action) and the minute passing with the burning step (same {n} between
  minutes, but ties Otulina to the tile's burning and splits warmth from its minute at a death).
  Why this reading holds in the code: `minuteBeforePick` runs the body's step (`bodyMinute`) before
  the ending action lands (`finishUse`), so an action's effect can only act from the next minute.
- D4's {n} is tied to D5: the minutes left after the minute just ended, „otulina 60 min” right after
  „Otul” lands, Otulina ending when {n} would reach 0.
- *Foundation entries* gains **D-71** with the content the reviewer lists (D2, D3, D5).
- *Goals* and *Open choice* name D-71 and the fifth item.

### Finding 2 — D-337's rationale says the notes' order is loop's

Resolved per the orchestrator's answer 2: the D-337 entry in *Foundation entries* now also changes
its rationale — the game now has the wrap's note, and it stands where row 6 puts it, in place of
„bez ognia {n} min”, not where loop put it. D4 (row 6's literal reading) stays as it was.

### Remarks of the review (orchestrator's answer 3)

Added to *Foundation entries* as „Notes for the foundation step”:

- the glossary term „combat turn” and the early end by „Podmuch” after „Rozbłysk”, for the
  foundation step to weigh through `the-way-record-glossary-term`; the line „entries left as they
  are” now says only that the glossary gets no term „spell” (row 26), so it no longer contradicts
  this note;
- D-140's *Rejected* on loop's „Rozbłysk”, quoted whole from `foundations/decisions.md:7039-7041`
  (the reviewer's short quote was checked, and the spec quotes the full clause so its sense is not
  bent), to be reconciled with the changed D-140;
- D-199 and D-416's *Rejected* „about 27 rows at nine trees and eighteen branches”, which becomes
  about 45 rows at fifteen trees and thirty branches.

## 2. The four checks, again

1. No placeholder, `TBD` or empty section.
2. No contradiction found: D2, D3, D5 and the D-71 entry give the same minutes and steps; D4's {n}
   now rests on D5; the glossary line and its note agree.
3. Scope unchanged from the first report (§3 there): one change by the task's frame, with parts the
   plan should slice.
4. Two-way readings: the minute from which „Otul” warms and the step in which its minute passes are
   now written (D5), with {n} (D4).

## 3. Reaches beyond the dispatch

- `foundations/decisions.md`, **D-71**, read whole (`:5797-5808`): the finding names it.
- `foundations/decisions.md`, grep for „Rozbłysk” and read of `:7037-7041` (D-140's *Rejected*): to
  quote the remark's clause whole.

## 4. Working copies

None made; `.runs/designer/` was not created.

## 5. Unread material

- `reports/spec-findings.md`, `reports/spec-review-report.md`: read whole.
- D-71: read whole. D-140: only its *Rejected* clause on „Rozbłysk” (`:7037-7041`), not the whole
  entry; the spec relies on that clause alone.
- `spec-reviewed.md`: not read; it is my own spec as I wrote it, and I revised `spec.md` from my
  context of it.
- Everything else as in the first report (`reports/designer-report.md`, §6): `src/browser/sim/run.ts`
  read in part (lines 400–479, 640–769, 800–909).

## 6. Searches not found or unclear

- The minute from which Otulina warms and the step in which its minute passes: no source says it;
  settled by the orchestrator's smallest reversible reading, which D-71's order supports (D5).
- Whether row 6 meant loop's order of the notes: still unclear from the task; D4 keeps the literal
  reading, as the orchestrator answered.
