# Findings of the review of the whole change (reviewer's words)

## Blocking findings: 1

### 1. Important. D-1352 and the skill say less than the instrument does (slice 14, commit `e76c7b295`; the skill's bullet: slice 16, commit `4b60021c4`)

- **Where:** `foundations/decisions.md:16385` (D-1352), `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, bullet "Meat", against `balance/stock.mjs:285` (`triedFor`).
- **The entry:** "A list that asks for no meat in either way is brought out as if this rule did not stand." Its "violates" example is "a carcass brought out for a list that asks for no meat". It speaks only of a stock run of a candidate.
- **The code:** in a fed attempt, `triedFor` also makes the runs of the candidate's supplier bring out carcasses when the candidate's own program takes meat or a dish of it, whatever the measured list asks.
- **Shown by:** `tests/balance/meat-stock.test.mjs`, "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes". Its measured list is one moss, and it expects two wolf carcasses. The test holds what the entry calls a violation.
- **Consequence:** an agent that compares the code with D-1352 finds a violation in right code and may remove the supplier's carcasses, or reads a later map's stock wrongly. The case is reachable: `wastelandWreck`, whose program takes pemmican, can be a candidate for later cook's maps.
- **Smallest fix:** keep the code. Add to D-1352, through the-way-record-decision, that the supplier of a fed attempt also brings out the carcasses of the meat its candidate's program takes, within the fill target, and narrow the last sentence and the "violates" example. Put the same sentence in the "Meat" bullet of both copies of the skill. Executor 16 had named this gap.

## Minor findings within the task (to fix)

2. **Only the wolf's carcass counts** (slice 14). D-1352 says "the carcasses it is dressed from"; the code counts by the carcass with the fewest pieces alone, the wolf's. A later cook's map with only bears would give no meat. No present map is affected.
3. **Layout of those fed** (slice 3). No permanent test holds that a layout's clear place is counted per group. It was checked once only.
4. **One check of the map data is loosely held.** At `src/browser/sim/data/map-checks.ts:63` the mutant `some` to `every` survives, as the test uses a list of one resource. A list of two resources, one of them right, would kill it.
5. **The version 52 save.** The whole-document test does not assert that the carried game gets no new dish and no new map. Only a probe of the executor did.
6. **Comment in a test.** `tests/sim/hut-and-wreck-maps.test.mjs:1` says "the last two maps of the cook", while „Las — wykrot” stands later in the data.
