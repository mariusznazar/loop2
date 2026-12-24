# Designer report — krajobrazy-map

Status: done

Spec: `.runs/task-cycles/krajobrazy-map/spec.md`

## Questions sent and their answers

None sent. The review's findings and the orchestrator's answers to the reviewer (props of today keep their places; the other task merges first) were enough for the revision. Before the review, one addition came in from the orchestrator while the spec was being written (requester's side, the day's advisor, 2026-12-23): every layout leaves room for up to six resource props, none farther than line 122, with no tree or rock over that room; the props themselves are not added; the spec holds it as a rule and a check. The same source corrected it during the review to seven places, at most six taken at once, with no landscape rebuilt for them. It stands in decision 4 of the spec and in the new entry D-622.

## Revision after the review

One revision, for the three findings of `reports/spec-findings.md`; all three accepted.

1. **Seven places, and an exception.** The number seven stands in the goals, decision 4 rule 1, D-622 and the texts for the styleguide. Where a layout cannot keep the room, rule 1 alone yields: the layout is named in a list beside the check with the columns it takes and the places left, and the request names it. Rules 2 and 3 do not yield, so only a side wall can need the exception. Rule 2 now says for a wall, too, that it never stands in front of the fire, a prop or a figure; the fixed columns it held before were rule 1 said again.
2. **The drawings page.** The spec builds on the other task merged first. The list of drawings and its test change in the same part as the data, the list and the page stand among the units, and one sentence remains for the other order of merges. The spec now settles what the list shows for a kind with several maps: one row for each kind, a cell for each map, variants in the layout of the first map.
3. **Layers in the styleguide.** The bullet on the layers is named with the new order whole, and with it the bullets on the tint, Otulina, frost and the still picture, the Good and Bad examples, and two more places a search for the tint found: the times of motion and the sources of values.

The reviewer's note is taken too: the reach of shadows never ends nearer than line 122 (decision 6).

## Ways weighed

| Choice | Taken | Rejected, and why it lost |
|---|---|---|
| Fields of a map | Four words in the map's row; the type requires them and forbids the kind in a rung; checks in tests over the rows | Whole layouts in the row: `maps.ts` holds 658 of 800 lines (D-425). A layout found by the map's identifier alone: against the projected D-464. Checks while composing: stop maps in memory of the balance instrument |
| Shape of a layout | List of placed elements in parts: far strips, ground marks, standing things, walls, end of the ground, sources of plaques | A generator with a seed: needs the same checks and cannot be corrected by moving one tree. One picture for each map: no shadows or fog by distance, redrawn at equal scale. One list with a type field: allows pairs that make no sense |
| Size of far things and walls | One pixel of the picture is one scene pixel, at both scales | The rule of trees near the horizon: gives nearly nothing, or a wall at equal scale |
| What lies on the ground | Marks between a far and a near line of the frame | Places in the coordinates of the ground's pattern: leave the frame at equal scale |
| Room for props | Columns 16–319, lines 122–151, free of raised things, seven places, a listed exception | Room round the three present props: covered when more come. Four new places fixed now: settles a later task's choice. No exception: redraws a landscape for props not there yet |
| Light | Tokens for each time and each weather, joined by one function | Tokens for 56 pairs: over five hundred values. A filter on the finished picture: greys or blues as the pause and the cold layer do, and dims the fire |
| Warmth and gold | The finish step of today, which moves the hue and keeps the brightness | Multiplying by a warm tone, as the trial does: over a blue night gives grey |
| Weather | A function of scene time, fixed by the number of each grain | A store moved at each frame: depends on the number of frames. Heat as a shift of the finished picture: bends the characters |
| Specks | A light and a dark pixel together | A second pair of colours for dark places: wrong on snow at night |
| Pictures | A common set and one for each kind | All at once: against the acceptance criteria |
| Stage | Opened again when the map changes | Changing the landscape in an open stage: every part replaced for a change that comes only between map runs |
| Still pictures | One script for all twelve; handed on by file name | By the kind's key in view code: the key `forest` is a map's identifier, which `content-identifiers` forbids there |
| Drawings | The PNG is the only source | Letter grids kept beside: a second source that may drift |

No choice of `reserved_choices.md` arises: no new language, library, store or place to run.

The reasons of the code that the choice rebuilds are quoted in the spec with commits 15e2c765, f5d7ef32, 810400e5 and 359f0454. Commit 01f4135e, "load the pictures of the scene as one set with one retry", gives no reason for one set in its description.

## The four checks

1. Placeholders: none; searched for `TBD`, `TODO` and `???`, and no section is empty.
2. Contradictions: two found and fixed. A strip under the horizon would have been hidden by the ground drawn over it, so a rising slope now sets the end of the ground. The interim in which maps show the forest contradicted the check of complete data, so the spec says when that check comes in. In the revision one more was found and fixed: a first wording of the exception let things stand in front of the room, against rule 2. After that none is known.
3. Scope: one change. The kinds need the same data, stage and checks. The three forest variants are the one part that could stand alone, but the task's answer to question 4 puts them here. The change is large and falls into the dependent parts the spec lists.
4. Read two ways, one picked and written: "the same layout" compares elements without their order and leaves the points of plaques out; the room for props is ground free of raised things, while flat marks may lie there and things may stand behind it, as trees do behind the bush today; the drawings page shows one row for each kind with a cell for each map; the first map of a kind is first in the order of the data; the brightness kept by warmth and gold is that of each pixel.

For the reviewer and the planner:

- The room for props is about the ground, not about what is seen behind a prop. If the later task wants open sky or snow behind its props, the rule must widen.
- The spec adds a test for falling snow at 7 °C or less. The task sends that rule to the styleguide only; the data make the test cheap.
- The contrast of the frost is computed to hold on any ground. The measured colours the task asks for stay in the test as well.
- No light, weather, frame rate or legibility was tried in a browser. Night on a phone is the least certain part.

## Reaches beyond the dispatch

- Code of the scene and its data in `src/browser/view/` and `src/browser/sim/data/`, with `app.ts`, `main.ts`, `run-screen.tsx`, `world-area.tsx` and `scene-view.tsx`: how the scene opens, what one picture and one light touch.
- `src/browser/drawings/drawings-list.ts`, the log and files of the branch `task/strona-przegladu-rysunkow` and, read only, that cycle's `spec.md` in its worktree: where the two tasks meet.
- `scripts/forest-scene.mjs`, `craftsman-sprites.mjs`, `build.mjs`, `static-files.mjs`, `README.md`: still picture, sources of drawings, what the build takes.
- `balance/overlay.mjs` and the tests of balance: whether maps in memory survive the new fields.
- Tests of the landscape, frost, look, pictures, host, icons, drawings list, content identifiers, map data and the build: what holds today and what changes.
- `tests/quality/eslint-size-rules.mjs` and D-425: the limit on a file, for the place of the layouts.
- The trial's `stage.ts` and part of `stage-particles.ts`, only read: a model of light by hour and of falling snow.
- Descriptions of the commits that made the code above: the reasons to quote.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: read in part. Read: "When to read", "No value in place of a design token", "Every value with its source", "The kitchen-sink page", "The screen of a map run", "The list of accounts", "Examples" and the heads of "Where in code". Of "Each role in its meaning", "Every background with its text" and the table of roles only the beginning. The rest, on controls, focus, layouts and other screens, not read.
- `guidelines/testing.md`: read in part. The part before the trust boundaries, the table of boundaries, and the sections on AI in tests, mutation testing, document imitation, files in the gate, recipes, things not tested and examples were read, the recipes with long lines cut. The end of the table of who may do what on the server, and the sections on flaky tests, not read.

**Searches not found or unclear:**

- The reason for one set of pictures of the scene: not given in the description of commit 01f4135e.

## Reaches of the revision

- `src/browser/drawings/drawings-list.ts` again and the list of files changed on `task/strona-przegladu-rysunkow`: what reads the entries the data reshape.
- `src/browser/view/stage-light.ts`: how the reach of shadows is counted.
- A search of the styleguide and of the skill `loop2-scene-art` for the tint: which texts name it. The section "The screen of a map run" was read again whole.
- `reports/spec-reviewer-report.md`: opened to its first two and a half findings, the same text as the findings file.

## Working copies

One directory of helper scripts and extracts, `.runs/designer`, in the task's worktree. Removed before the first return; made again at the same path for the revision and removed before this one. No worktree, clone or browser was used, and no test was run.
