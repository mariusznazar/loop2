FAIL 0487d48f5955ba5924ba04a4102eab2df03c67b8

# Review of the return step (`d2d1184b..0487d48f`)

One blocking finding, three Minor, none out of scope. Every part that the step removed from a
*Verification* pair is held by a test; the blocking finding is an example the step wrote anew.

## Important

### 1. The new example of D-548 calls the required behaviour a breach

- **Place:** `foundations/decisions.md:4619-4621`, *Verification* of D-548.
- **What is wrong:** the step wrote „complies: a carried game getting no archetype that the data add
  with an event of its own, **whatever it holds**”. The binding text of D-548 says the opposite for one
  case: „It adds as well the archetype of every carried character”. The craftsman is an archetype with an
  event of its own (`src/browser/sim/data/archetypes.ts`, `revealedBy: { kind: "met", archetype:
  "craftsman" }`), and a carried game that holds a craftsman and lacks it in its Understanding does get it
  (`src/browser/sim/carried-save.ts`, `understood`, `archetypes.add(archetypeId)`).
- **Why it matters:** an agent that compares a change with this pair finds the correct code in breach, or
  removes the behaviour as the example reads. The older line „violates: … given to a carried game” has the
  same gap, but the step's „whatever it holds” states it as a rule with no exception.
- **Evidence:** the test „the archetype of a character and the tree of a skill it practised enter the
  Understanding, not yet seen” (`tests/sim/carried-save.test.mjs`) puts a craftsman into a carried game,
  expects „craftsman” in the Understanding, quotes that sentence of D-548, and passes at the head commit.
- **Fix:** name the exception in both lines, for example: complies — „a carried game with no character of
  an archetype that the data add with an event of its own getting no such archetype”; violates — „such an
  archetype given to a carried game that holds neither it nor a character of it”.

Contradiction: yes — D-548

## Minor

### 2. Traces of the edits in the text of the entries

`foundations/decisions.md:7866` (D-144), `:8521` (D-199) and `:8914` (D-581) hold two spaces where an
example was cut out. In D-199 the reflow broke the quoted „do ” across two lines, so the quotation now
ends at a line break. No meaning changes.

### 3. D-199 names five spell trees where seven stand

`foundations/decisions.md:8500`: „each of the five spell trees standing as a row at level 1…”. It is true
of what those tests hold, as the author says, but two more spell trees stand since this change, and
neither the clause nor the pair says that their rows are not in it. „the five spell trees other than
those of „Żar” and „Szron”” would say it.

### 4. The `decision:` lines are uneven

- In `tests/sim/effect-branches.test.mjs` the case of the ranks of „Mocniejszy żar” and „Dłuższy żar”
  quotes „…each with no target”, while its assertions hold the damage and the turns raised by ranks. The
  sentence of D-582 on the bought ranks, or that of D-581, is the one it holds.
- The case of two ranks of „Dłuższy szron” in the same file, and „„Zawierucha” cast again during its
  stunning…” in `tests/sim/effect-spells.test.mjs`, are named by the new clauses of D-581 and D-582 and
  have no such line, though the report says lines were added where one was missing.

## The removed parts of the pairs, each against its test

| Entry | Removed from the pair | Held by |
|---|---|---|
| D-121 | „Żar”, „Szron” at the bear, not at the wolf | `combat-discovery` (exact list at the bear), `encounters` (exact list at the first wolf), `spells-data`, `data`. Probe |
| D-140 | burning in a lost turn and before the action; slowing 1st and 3rd; a shared turn | `combat-effects`. Probes |
| D-143 | the bear before any wolf; the wolf after it; the fox | `combat-discovery`, exact lists |
| D-144 | the weaker reduction; „Iskra” 12 with three ranks | `weakening` (damage 2 and one practice exclude replacing, adding and losing the source), `effect-branches`. Probe |
| D-147 | the turns and ends of effects; the weapon of a blow | `combat-line-spells`, `combat-line` (five weapons and the kick). Probe |
| D-150 | the practice of both spells | `effect-spells` (two casts, practice 2), `spells-data`, `data` |
| D-199 | the price alone of „Podsycenie” and „Kruchy lód” | `spell-trees` |
| D-290 | the places of „Żar” and „Szron” | `spells-pick`, exact list of the group |
| D-309 | „trwa walka” before the lack of energy | `effect-spells`, last case. Probe |
| D-495 | the thresholds of both trees | `skills`, each threshold and the one before it |
| D-496 | the tiers of both trees | `tiers`: the tier of each branch, and the refusal below a tier by the one common purchase. Probe |
| D-497 | „Tańszy szron” | `effect-branches`: 25, 15, and „Żar” unchanged at 15 |
| D-548 | an attack of any creature | `completed-understanding`, `carried-combat-set`. Probe |
| D-580 | the turns from the data; an action that is no spell | `combat-effects`: „Odskocz” with a slowing; other numbers of turns laid on „Iskra”. Probe |
| D-581 | ranks, „Podsycenie”, „Kruchy lód”, the kick | `effect-branches`; the effects in the data in `spells-data`. Probes |
| D-582 | a spell cast again; „Zawierucha” cast again | `effect-spells`. Probe |

*Settlements to record*: the table of the author agrees with the entries. Row 2 names D-144 in the task and
stands in D-582, which the report says; D-144 keeps no statement against it. No changed invariant test.

## Declined to judge

- The entries' binding sentences written before this range: reviewed earlier, and not changed here.
- Examples in the pairs of D-121 and D-290 on „Skrzesaj”, „Naostrz” and „Załataj” that the lead-in
  sentence does not name: they stood so before this range and concern another change.

## Checks

| Check | Result |
|---|---|
| 16 test files named by the clauses, `node --test --test-concurrency=3`, at the head commit | exit 0 |
| 11 breaks of the built code, one at a time, on the same 16 files | each exit 1, failing the test the clause means |
| `node --test --test-name-pattern="the archetype of a character" tests/sim/carried-save.test.mjs` | exit 0, 1 passed |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `git diff --check d2d1184b..0487d48f` | exit 0 |
| Search for other places by „first wolf attack”, counts of spell trees, „spells of combat” (without `.the-way`, `tests`) | nothing stale beyond finding 3 |

The breaks and their output: `review-return-probe.py` and `review-return-probe-output.txt` beside this
report. The probe ran in a directory holding a copy of `dist`, `tests` and `package.json`; the `dist` was
the one standing in the reviewed worktree, not built anew by me.

Not run: the full gate and `progression` (the handoff forbids them). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/combat.ts`, `combat-spells.ts`, `carried-save.ts`, `completed-understanding.ts`,
  `data/archetypes.ts`, in part: to judge the examples against the code.
- D-128 (*Verification* and sentences): row 12 of the settlements.
- The template of decisions, section *Verification*: the form of the clause.

## Working copy

`.runs/worktrees/skutki-w-walce-i-czary-wpisy/.runs/review-return/`: removed.

## Unread material

- `task.md`: read *Need* and *Settlements to record* only.
- `guidelines/testing.md`: read its opening and its *Decision* lines only.
- *Rationale* and *Rejected* of the entries: read only where the diff shows them.

## Searches not found or unclear

none
