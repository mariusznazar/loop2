# Executor report — slice 16 (the entering of Wiedza sets the counts and saves)

**Status:** done with concerns

**Concern:** the counts the screen is given at its entering are kept in the closure of `createKnowledgeScreen`, not in a React `useState` of its component as the plan's Goal says (D-407 names the component's state). Reason: the slice draws nothing from them, so a `useState` would be an unused variable. Cost if wrong: Slice 18, which draws the plaques, moves the value into the component, a small change inside `knowledge-screen.tsx`.

**Commit:** `ed900c12` — `feat: :sparkles: set the counts of Wiedza at each entering and save them` (branch `task/wiedza`, slice base `480bc656`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/knowledge-entry.ts` | ~17 | ~8 |
| `src/browser/view/knowledge-screen.tsx` | ~11 | 0 |
| `tests/view/knowledge-entering.test.mjs` (new) | 182 | 0 |

Total: 210 insertions, 8 deletions (`git show --stat ed900c12`).

What changed:
- `knowledge-entry.ts`: the store is `Pick<StateStore, "get" | "act">` (was `"get"`). At each build (= each entering, since the entry is `while-shown` with a constant key) the entry reads `store.get().knowledgeSeen`, then calls `store.act((take) => take({ state: enterKnowledge(store.get()), events: [] }))`, then builds the screen with those counts. The instance also carries `seen` (the counts the screen was given), used only by the tests.
- `knowledge-screen.tsx`: `KnowledgeScreenOptions` gets an optional `seen?: KnowledgeSeen`, defaulting to `props.state.knowledgeSeen` so the existing callers (`knowledge-screen.test.mjs`, `knowledge-trees.test.mjs`) need no change. The returned `KnowledgeScreen` gets a `seen` field. Nothing is drawn from it.
- `tests/view/knowledge-entering.test.mjs`: five tests on jsdom with the real store and a stand-in client that counts saves. Their `decision:` lines quote D-531 (paragraph 2, first sentence; four tests) and D-04 (the entering sentence; one test), copied from `foundations/decisions.md` by their exact words.

## Checks

- `npm test -- tests/view/knowledge-entering.test.mjs` — written first, run before the code: exit 1. Failures for the expected reasons: "an entering sets each count … saves the change once" (expected `{trees:0,actions:0,conditions:1,items:1,creatures:0}`, got all zeros); "the screen is given the counts …" and "a drawing again …" and "a thing gained during a visit …" failed on their preconditions (the entering set nothing). The no-growth test "an entering that finds no list grown …" passed on the base before the code, because the base entry does nothing there; it guards the no-copy behaviour the code must keep. Its first run also showed a React "not wrapped in act" error, fixed in the test by wrapping `build`, `dispose` and the redraws in `inAct`.
- `npm test -- tests/view/knowledge-entering.test.mjs` — after the code: exit 0, 5 pass, 0 fail.
- `npm test -- tests/view/knowledge-screen.test.mjs` — exit 0, 7 pass.
- `npm test -- tests/view/screen-registry.test.mjs` — exit 0, 15 pass.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 1, 6 errors, all "the quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs:68,110` and `tests/view/knowledge-screen.test.mjs:153,176,177,268`. These are the expected six. None from the new test file.
- `npx eslint` on the three changed files — exit 0. `npx prettier --check` on the three — passes.
- The full gate `npm test` with no file was not run (held back by the human's instruction).

Check of the invariant-style mutation: in the head-mutation sense, an entry that did not call `store.act` fails the first test; an entry that returned a copy of the state with no growth fails the no-growth test (its `store.get() === before` assertion); an entry that gave the screen the post-entering counts fails the "counts the screen is given" test once the entering sets them. No invariant test is involved.

## Walkthrough

The change alters no screen a player sees: the screen draws the same, and the only new effect is a save when a count grows, which the player does not see. Per the slice's own text ("Nothing a player sees changes; the walk … is left to Slice 18"), I did not walk the running product. `walkthrough.md` was not read.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/SKILL.md` whole and `slice.md` whole (method, as the handoff names).
- Read `guidelines/coding-browser-module.md` only in its "Rules" section (lines 102–230), not whole; see Unread material.
- No reach into other slices' files.

## Working copies

None made as worktrees or clones. My test-run logs under `.runs/executor-16/` were removed after the checks; the directory no longer exists.

## Other places that state what changed

Searched: `git grep` in the worktree (excluding `.the-way` and `foundations`) for `knowledgeSeen`, `enterKnowledge`, `createKnowledgeEntry`, `createKnowledgeScreen`, and for the sentences of the old entry doc ("only reads the game state", "holds no act and no"). Found:
- `src/browser/view/game-view.ts:288` — `createKnowledgeEntry({ store })`, a caller of the widened entry; its `store` is a full `StateStore`, so it still type-checks. Not changed.
- `src/browser/view/knowledge-screen.tsx` module comment (lines 12–17) lists the boundary's members (`update`, `focus`, `dispose`); it does not mention the new `seen` field. Named, not changed: it names calls, and `seen` is a field read once.
- `tests/view/knowledge-screen.test.mjs` and `tests/view/knowledge-trees.test.mjs` call `createKnowledgeScreen({ props: { state } })` without `seen`; the default keeps them valid. Not changed.
- `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `foundations/` — not searched for this slice's wording, since the change alters no rule or count there. Named, not checked.

Defects left uncorrected: none found.

## Unread material

- `guidelines/styleguide-browser-view.md` — named in the handoff's Read; not read (1 747 lines). I used only the rule quoted in the task passage at `.runs/task-cycles/wiedza/task.md:144`.
- `guidelines/testing.md` — named; not read.
- `guidelines/coding.md` — named; not read.
- `guidelines/coding-browser-module.md` — named; read only lines 102–230 ("Rules"), not whole.
- `src/browser/AGENTS.md` — read whole (9 lines; it points to the styleguide, not read).
- `foundations/decisions.md` D-207 (lines 3964–4051 at base; found at line 3949 now) — named; not read.
- `foundations/decisions.md` D-407 (lines 4835–4851 at base; heading now at line 4820) — named; not read.
- `foundations/decisions.md` D-04 — read its binding paragraphs (lines 59–75) and the copy in the plan; not the rationale.
- `foundations/decisions.md` D-531 — read whole (lines 5004–5030).
- `foundations/invariants.md` `understanding-order` — not named in my Read; not read.
- `.runs/task-cycles/wiedza/task.md` — read only the ranges 30–41, 140–147 and 185–199 (the passages named in the handoff and the Context and Decisions-in-play lines it gives); not the whole file.
- `.runs/task-cycles/wiedza/plan.md` — read the header, the Foundation-entries table (lines 7–22) and the Slice 16 section (182 onward); not the rest.
- `src/browser/view/state-store.ts:119-200` — read whole file (244 lines); `src/browser/view/screen-registry.ts:65-121` read; `src/browser/view/character-entry.ts` read whole; `src/browser/sim/knowledge-seen.ts` read whole.
- `.the-way/elements/common/foundation_check.py` and `.the-way/task-cycle/change/walkthrough.md` — walkthrough not read (no visible change, per the slice's text).

## Searches not found or unclear

- The handoff's "row 2 and D-04": read as the plan's Foundation-entries table rows 2 and 3 (row 1 is D-416, row 2 is the new D-531, row 3 is D-04). Consistent with the plan's Goal "rows 2 and 3". Not a real gap.
- The plan's Goal says the screen keeps the counts "in the state of its own component" (D-407); I did not implement that, see Status (concern above). Needs the orchestrator's acknowledgment.
- The plan's Verification-style wording "the counts the screen is given" had no observable hook in the component; I exposed `seen` on the screen and the entry instance for the test. Needs acknowledgment, since it is a test-visible field on product objects.

## Own-work check (section 3)

- Requirement most likely unmet: "an entering that sets a count saves it once, and one that grows nothing sends no save" (plan Goal, D-531 paragraph 2). Check: the test "an entering sets each count to the length of its list and saves the change once" (asserts the counts and `sent.length === 1`) and "an entering that finds no list grown …" (asserts `store.get() === before` and `sent.length === 0`). Showed: the first failed before the code and passes after; the second passes before and after.
- Requirement: the screen gets the counts read before the entering. Check: "the screen is given the counts the game held before the entering …" — passes after the code (`instance.seen` deep-equals the pre-entering zeros while the store holds `items: 1`). Failed on its precondition before the code.
- Requirement: a drawing again sets nothing. Check: "a drawing again sets nothing and sends no save" — passes after the code; failed on its precondition before.
- Requirement: a thing gained during a visit stands beyond the counts at the next entering. Check: "a thing gained during a visit stands beyond the counts at the next entering" — passes after the code (second entering's `seen.items === 1`, store `items === 2`, three saves in total); failed before on the gain's save count.
- Requirement: nothing a player sees changes. Checked by reading the diff: no drawing code changed; `drawResult`, `drawReading` and the screen's JSX are unchanged.
- Each of the five `decision:` quotations is accepted by `foundation_check.py` (none of its errors names `tests/view/knowledge-entering.test.mjs`).

## Problems as observed

- None beyond the concerns above. The React "not wrapped in act" errors were a test-harness issue (dispose and redraws outside `inAct`), fixed in the test.
