# Report of the return step — scena-kafelek

**Status:** done

**Commit:** 6fb865df `docs: :memo: say in D-1012 where the shadow of a prop turns as the code does` (branch `task/scena-kafelek`, on fe9ec1de). Not pushed. It changes comments, a decision and a quotation in a test; no behaviour of the code.

## What was compared, and what was corrected

Compared with the code: D-316 and D-1012; the decisions the task names (D-314, D-317, D-318, D-322, D-364, D-365, D-366, D-555, D-622, D-720); what a search of the foundation for `prop` found besides them (D-349, D-367, D-415, D-835); the part map's `browser-view`; the comments, test names, skills and guidelines the searches below found.

| Place | Did not match | Now |
|---|---|---|
| `foundations/decisions.md`, D-1012 | "the shadow of the prop comes and goes at half of it" reads as half of the 300 ms; in a change that turns round the code follows the visible half | "comes and goes where the prop is half visible" |
| `src/browser/view/stage-things.ts`, a comment | the same | "turns where it is half visible" |
| `src/browser/view/scene-host.ts`, a comment | stated as a fact that the browser slows the clock of a hidden tab, which no environment fact holds | says only that the first reading after a hidden tab may bring time that passed there |
| `tests/view/scene-prop-changes.test.mjs` | quotes the sentence of D-1012 | the quotation follows it; no assertion changed |

**For the human to see:** row 2 says "cień rekwizytu przełącza się w połowie przejścia". For a change that runs through, the half of the change and the half of the visibility are the same instant. They differ only where a change turns round, a case the row does not name; there the decision now says what the code does.

Nothing else was found that no longer matches. The part map needs no change: `scene-props.ts` falls under `src/browser/view/**`. The *Rationale* of D-316 names the place of „Przywołaj” where no prop may stand, as question 4 answers.

Searches: `prop`/`props` in the binding sentences of all decisions, and in the invariants, the glossary and the environment facts (no hit in these three); `D-316` and `D-1012` in the foundation; "always stand", "props of the map", "every prop" and the like in src, tests, scripts, the skills, guidelines and README; `rekwizyt` in src, guidelines, README and the skills.

## Foundation entries

- **D-1012, corrected — `the cycle's`** (it holds rows 2 and 3; written in 7fd82ab5). English: the shadow of a prop comes and goes where the prop is half visible; the rest of the entry is unchanged. Polish: cień rekwizytu pojawia się i znika tam, gdzie rekwizyt jest widoczny w połowie; reszta wpisu bez zmiany.
- **D-316 — `row 1`:** not changed in this step.
- **Where each settlement went:** row 1 to D-316, rows 2 and 3 to D-1012, since D-316 with all three passed the limit of 600 words.
- No environment fact, glossary term, invariant or part of the map was written: the change rests on no outside source once the comment above is softened, and `prop` is used as the decisions already use it.
- No pair of examples was added or removed. D-316 keeps its pair, which is older than this change and of which no part became held by a test of it.

## Parts and their checks:

Tests are in `tests/view/`.

| Part | Held by |
|---|---|
| D-316: a prop only on a revealed tile with at least one piece | `scene-prop-changes`: "the scene shows the props of what the character's tile holds…", "the props are those of the tile the character has come to…"; `scene-props`: the test of each map |
| D-316: one gathered out vanishes and comes back with the first piece | `scene-prop-changes`: "a prop gathered out vanishes over 300 ms, and comes back…", "at 1×/16× the prop of the last piece stands full until the gathering ends…" |
| D-316, reworded: the campfire only on the character's tile | `scene-picture`: "no campfire on the character's tile…"; `scene-timeline`: "the fire stands between the props and the character…" |
| D-316, reworded: burning with a fire that moves, or extinguished, the same picture, grey and still | `scene-timeline`: "a burning fire changes its frame every 160 ms…", "an extinguished fire is the full flame's picture, grey and still…" |
| D-316, reworded: the value `grayscale(1) brightness(0.55)` | unchecked, named so in *Verification* before this change |
| D-1012: from transparent to full and back over 300 ms | `scene-prop-changes`: "a prop appears evenly…", "a prop gathered out vanishes…"; `scene-marks`: "a prop on its way is drawn at its opacity…" |
| D-1012: at every pace | `scene-prop-changes`: "a prop comes over the same time at 16× as at 1×" (these two paces) |
| D-1012: neither darker nor lighter on the way | unchecked on the drawn canvas, named so in *Verification*; `scene-marks` holds only that the grey is off |
| D-1012: a change during another starts from what is visible | `scene-prop-changes`: "a change that comes during another…" |
| D-1012: the player's pause holds it | `scene-prop-changes`: "the player's pause keeps a change…"; `scene-host`: "the player's pause holds a prop on its way…" |
| D-1012: the shadow where the prop is half visible | `scene-marks`: "a prop on its way is drawn at its opacity in its own colours, and throws a shadow from the half of it" |
| D-1012: a prop on both tiles unchanged | `scene-prop-changes`: "a prop that lies on both tiles stands unchanged…" |
| D-1012: the campfire and the furnace at once | `scene-prop-changes`: "the campfire and the furnace come and go at once…" |
| D-1012: at once at the start and after „Restart” | `scene-prop-changes`: "the props stand at once at a first draw and after „Restart”…" |
| D-1012: at once after a load | the same test, by its first draw: a loaded game meets a scene with no memory. No test of the props passes through a real save |
| D-1012: at once on the return to the screen, the tab, a scrolled scene | `scene-host`: "the props of a scene … stand at once as the game state says on the return" (four cases), "the first reading after a return to the tab…" |
| D-1012: at once under reduced motion | `scene-prop-changes`: "under reduced motion the props stand at once…" |
| D-1012: at once at a discovery, a death, a solving | `scene-prop-changes`: "the props stand at once as the game state says where time stops at …" (three cases) |

## Checks

All on the tree that became 6fb865df, before the commit unless said otherwise.

| Command | Result |
|---|---|
| `node scripts/build.mjs` (14.8 GB of memory free) | exit 0 |
| `node --test --test-concurrency=2` on `scene-prop-changes`, `scene-host`, `scene-marks` | 91 passed, 0 failed |
| `npx prettier --check` on the three changed code and test files | clean |
| `npx eslint` on the two source files; after the commit on the test file | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py`, after the commit | exit 0 |

**Not run in this step:** the full gate `npm test`, by the human's rule for this computer (CI runs it); the typecheck, `tests/quality`, the invariants and the other tests, since only comments, a decision and a quotation changed; the browser, since nothing drawn changed.

## Working copies

`.runs/author/` in the task's worktree held one script of the text replacements; removed. Nothing remains.

The number D-1012 may still meet one of another session's at the merge.
