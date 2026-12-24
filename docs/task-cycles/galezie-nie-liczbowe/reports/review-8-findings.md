# Findings of the review of Slice 8 (the reviewer's words; blocking only)

### Important (blocking)

**I1. The paragraph of a fight does not name the thrown weapon.**

- **Place:** `src/browser/view/combat-line.ts`, `characterTurnWords` (about lines 180-186). The instrumental is added only where `character.action.kind === "strike"`. The slice does not change this file.
- **What is wrong:** a throw reads „Mag rzuca: niedźwiedź 46/70”. It has to read „Mag rzuca kamiennym nożem: niedźwiedź 46/70”, and the same for „tłukiem”, „nożem z kła” and „włócznią”.
- **What requires it:** D-147 (`foundations/decisions.md:8023`): „A throw of „Rzuć” names its weapon by the same instrumental from the same data”. Its *Verification* lists „Mag rzuca bronią: niedźwiedź 46/70” under *violates*, and the printed line says even less. Task point 14 (`task.md:275`), which the slice's *Read* carries, asks the same and says a test checks each of the four weapons. No such test exists in `tests/sim/throw.test.mjs` or elsewhere in the range.
- **Why it matters:** the player cannot read from the chronicle what was lost. This matters most with two kinds of weapon in the backpack and a hand that already held one, where no refill element names it.
- **Evidence:** `reports/review-8-probe.mjs`, run on a build of 291379f0, printed: `... Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca: niedźwiedź 46/70 · ...`. The executor reports the same as concern 1.
- **Note for the orchestrator:** the slice's *Change* list leaves `combat-line.ts` out. I did not read the plan, so I do not know whether a later slice holds this paragraph. At this head the requirement is unmet, and nothing in the dispatch names a slice that will meet it.
- Contradiction: yes — D-147

