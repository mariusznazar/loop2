PASS 83898ff890016bb1ddf77fbfc508d8f2e72bf5d8

# Review — the return step, task trzy-bledy-ekranow

Range `0ce8230e229cef729cb94ed50d9ab32ac2691317..83898ff890016bb1ddf77fbfc508d8f2e72bf5d8`, two commits:
`47a62463` (new `tests/view/page-icon.test.mjs`) and `83898ff8` (D-327 *Verification*, the twin
copies of the skill `loop2-play`). `git rev-parse HEAD` gave the head of the dispatch. `.the-way`
stands on `1c4e3df4`, the commit the gitlink records.

Blocking: 0. Minor: 3. Out of scope: 0.

## Findings

### Critical

none

### Important

none

### Minor

1. **The icon test pins the way of the fix, not the requirement.** `tests/view/page-icon.test.mjs:20-26`.
   The requirement the test stands for (task, *To do* 5, and its own header comment) is that opening
   the page leaves no failed request for an icon in the console. The test asserts exactly one
   `<link rel="… icon …">` and that its address starts with `data:`. A correct later change that keeps
   the requirement — a real icon file the build writes to `dist/public/` and the page names, or two
   icon links of different sizes — fails the test. The rule "Behaviour, not implementation" of
   `guidelines/testing.md` asks the reviewer whether a correct change of the implementation could
   break an assertion; here it could. Today's behaviour is right and the test does catch the defect
   it was written for (probe below: a page with no icon and one naming `/favicon.ico` fail), so this
   blocks nothing. A sturdier form: every icon address the page names is either a `data:` address or
   a file present under `dist/public/`, and at least one is named.

2. **D-327's *Verification* names a behaviour no binding sentence of D-327 states.**
   `foundations/decisions.md:11144` — "the focus going to that heading where the bar leaves while it
   holds the focus". The binding sentences of D-327 (`foundations/decisions.md:11133`) say where the
   bar stands, what its click does and that it moves nothing; they say nothing of the focus when the
   bar leaves. The behaviour comes from the styleguide rule "Focus does not fall to the page", which
   the test's own comment cites (`tests/view/maps-screen.test.mjs:805`), and the code does it, so the
   entry does not disagree with the code. A reader of D-327 still takes the clause as something D-327
   binds. Either the clause names its source ("as the styleguide rule „Focus does not fall to the
   page” asks") or it leaves D-327's *Verification*.

3. **The skill `loop2-play` narrates a change instead of saying what to do.**
   `.claude/skills/loop2-play/SKILL.md:283-284` and its twin `.agents/skills/loop2-play/SKILL.md:283-284`:
   "The page names an icon of its own, so a 404 for `/favicon.ico` is no longer ordinary." "No longer"
   describes the way from the earlier state; the reader of the skill needs only the present rule and
   what follows from it — that such a 404 is a failure to look into, as any other entry not named
   ordinary. Polish; the meaning is right.

## Reviewed against

- **Task** (`.runs/task-cycles/trzy-bledy-ekranow/task.md`, whole): *To do* 1 and 5 are the points the
  range reaches. The range adds no behaviour; it adds the test of the icon (point 5) and reshapes how
  D-327 is checked (point 1).
- **D-327, whole.** Every part the range took out of the pair of examples still has a check:
  - „Wejdź — wybierz postać” in the heading of the card → the test "the card of Skraj lasu holds its
    heading with „otwarta” and no button, …" (`tests/view/maps-screen.test.mjs:368`, `decision: D-327 "The heading holds no button."`).
  - the bar while a part of „Kto idzie” is in the window → the test at
    `tests/view/maps-screen.test.mjs:758` (stand-in of the browser's report), and the new *violates*
    example "at a page area 360 px wide a bar standing over a character of „Kto idzie” in the window"
    for what only a real browser's report decides.
  - the content standing where it stood / moving as the bar comes or goes → the same test asserts
    `position: fixed` and `bottom: 0px` from the game's stylesheet (`:791-792`), and the test at `:841`
    asserts the dock stays the last element of the screen whether the bar stands or not, with every
    other element unchanged.
  - the end of the screen lying under the bar → no binding sentence of D-327 says it (it stands under
    *Accepted with it* in the *Rationale*); the *Bad* example of the styleguide rule "The screen Mapy"
    (`guidelines/styleguide-browser-view.md:1003`) keeps it: „albo zakrywa koniec ekranu, którego żadne
    przewinięcie spod niego nie wyciąga”. So no part of a binding sentence lost its check (WAY-419).
  - The new wording of the clause `tests:` matches the three tests clause by clause (standing and
    gone by the report, click scrolling to the top with `block: "start"` and giving the focus, focus on
    leaving, fixed bar in a dock that stands either way). Finding 2 is the one clause with no binding
    sentence under it.
- **D-88, whole.** The clause `tests:` now says "while the browser reports", and the tests use a
  stand-in of `IntersectionObserver`; they prove the logic given a report, and D-327 keeps the pair of
  examples for what only a real browser's report decides. That is what D-88 asks; nothing presents a
  jsdom test as proof of a real event or layout.
- **`guidelines/coding.md`, whole**, and **`guidelines/testing.md`, whole.** The new test reads a built
  file as other files of `tests/view/` do (`icons.test.mjs`, `scene-picture.test.mjs`); it is selected
  by the gate (`tests/quality/test_node_test_selection.py` passes); its expected value comes from a
  failure counted as one (a 404 in the console at every opening), which needs no foundation entry by
  "Where the expected value comes from". The one rule it strains is "Behaviour, not implementation"
  (finding 1).
- **Trust boundary:** the range touches none. It changes no file under `src/`, `assets/`, `deploy/` or
  a workflow; the page's `<link rel="icon" href="data:," />` came before the range. No
  Content-Security-Policy in `src/` would refuse the `data:` address (search below).
- **The author's report:** its claims for this range hold — the two skill copies are byte-equal, the
  foundation check and the instruction check pass, the icon test fails with the icon taken out (the
  probe repeats it on crafted pages).

## Declined to judge

none

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/page-icon.test.mjs` | 0 | 1 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | fail 0 |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | fail 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 | OK, 8 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | OK, 1 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 121 info |
| `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | 0 | identical |
| Probe: a copy of `tests/view/page-icon.test.mjs` with `PAGE` read from `PROBE_PAGE`, run by `node --test` against six crafted pages | — | `rel="icon" href="data:,"` exit 0; no icon exit 1; `href="/favicon.ico"` exit 1; `rel="shortcut icon"` with `data:` exit 0; `rel="apple-touch-icon"` alone exit 1; two icon links exit 1 |

All ran from 01:20:21 to 01:20:44, none near 15 minutes. Not run: the full gate `npm test` with no
argument, which the handoff forbids; the cycle runs it before the request. No check of the bar in a
real browser was run: the range changes no code of the bar, only how D-327 names its checks.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md:998-1003` and `:1136-1147` (rule "The screen Mapy", its
  *Good*/*Bad* and the point on the bar) — to see whether "the end of the screen lying under the bar",
  taken out of D-327's pair, still has a check.
- `tests/view/maps-screen.test.mjs:365-400` and `:713-864`, `tests/view/hints-maps-screen.test.mjs`
  (search) — the tests D-327's clause `tests:` now names.
- `src/browser/maps-screen.css:609-633`, `src/browser/view/maps-choose-bar.tsx:82-91` — the dock and the
  fixed bar the tests assert.
- `src/browser/index.html:7-9` — the icon link the new test reads after the build.
- Searches in `src/` for `Content-Security-Policy|contentSecurityPolicy|helmet` — whether a policy
  could refuse the `data:` icon.
- `the author's private rules for writing scripts` — read before writing the probe, as the
  session's instructions require.

## Working copies

- `.runs/worktrees/trzy-bledy-ekranow\.runs\review-return\` held the logs of the
  focused checks and the probe (`probe/icon-probe.test.mjs` and six crafted pages). Removed before
  returning. No probe shows a blocking finding, so nothing is kept in `reports/`. The build the
  focused runs made in `dist/` is the product's own output and stays.

## Unread material

none

## Searches not found or unclear

- `Content-Security-Policy|contentSecurityPolicy|helmet` in `src/`: not found; control — the same
  tool found `Cache-Control` in `src/server/app.ts` and `src/server/account-routes.ts`, so the search
  reached the server code.
- `favicon|401` in `tests/agent_workflow/`: not found — no test holds the changed sentence of the skill
  `loop2-play`, which is ordinary for prose of a skill.
