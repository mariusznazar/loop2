# Report — executor of Slice 25 (task cycle `sciany-drabiny`)

**Status:** done with concerns

One-line note: `drop` („Wyrzuć — {rzecz}”) joins the actions that take pieces out of the backpack in `src/browser/view/scene-picture.ts`, so a gathering that ends beside it starts no effect; the two named test files pass, but the walk is only partly done (the case that the slice exists for was not reached in the running game).

**Worktree:** `the task's worktree`, branch `task/sciany-drabiny`, base `c7b298943b838d87d276465c4bdb9275ef025981`. Worktree left clean (`git status --short` empty). No push.

## Commits

- `94726278` — `fix: :bug: the scene counts „Wyrzuć” among the actions that take pieces out of the backpack (slice 25, D-367, D-484)` — 1 file changed, 2 insertions, 1 deletion.

Files changed:
- `src/browser/view/scene-picture.ts` — `USES_BACKPACK` (line ~581) gains `"drop"`; its doc comment (line ~577–579) names „Wyrzuć”, D-484 next to D-458.

## What the change alters

Only the reading of a map run in which a gathering ends and no effect of it is drawn: a reading where „Wyrzuć — {rzecz}” ends in the same reading (the `sceneEffect` rule of D-367) now starts no effect of the gathering, as the other backpack-spending actions already did. The mage's place for „Wyrzuć” is unchanged: `goalOf` already gives it `STAYS` through the `default` branch (D-318).

## Checks

| Check | Command | Exit code | Result |
|---|---|---|---|
| Invariant's test seen failing (base, before the change) | `npm test -- tests/view/scene-picture.test.mjs` | 1 | Fails in `the end of „Wyrzuć” beside a gathering starts no effect of it…`: `drop beside a gathering` gives `{kind:'flight', href:'/icons/wood-stick.svg', …}`, expected `null` (ERR_ASSERTION, test at line 832). This is the Slice 24 test, already on the base. |
| Named check 1 (after the change) | `npm test -- tests/view/scene-picture.test.mjs` | 0 | Passes. |
| Named check 2 (after the change) | `npm test -- tests/view/scene.test.mjs` | 0 | Passes. |
| Reached by the change (imports `sceneEffect` from `dist/`) | `npm test -- tests/view/gear-words.test.mjs` | 0 | Passes. |

Not run, with reasons:
- Full gate (`npm test` with no file): forbidden by the handoff.
- Foundation check, typecheck: not named by the slice's *Checks*; the change touches no foundation file.
- `tests/invariants/test_loop2_container_sprites.py` mentions `scene-picture` only in a comment; not run, the change alters no sprite or file of the scene.

Timing: each focused run took about 2 s.

## Own-work check (section 3 of `change/SKILL.md`)

- **Requirement the work most likely misses:** „Wyrzuć” must be in the set of backpack-spending actions only, so that a gathering alone still shows its effect, and the mage must still stay for it (D-318). A wrong set, or a `drop` entry that also changes `goalOf`, would fail the other tests.
- **Check that would catch it:** the Slice 24 test in `scene-picture.test.mjs` (lines 827–840, drop beside gathering → `null`) and the test at lines 176–179 (goal of drop → `STAYS`), plus the existing gathering tests that must keep their effect.
- **What it showed:** on base the first failed as expected (see table); after the change, both `scene-picture` and `scene` files pass, so the gathering-alone effects and the stays goal are still held by the existing tests. The `gear-words` test passes too.
- **Mutation in the head:** removing `"drop"` again brings back the base failure above; adding `drop` to `goalOf` would break line 178 test. No test covers a case where a gathering ends with a backpack action other than `drop` — unchanged by this slice.

## Walk (`change/walkthrough.md`)

Judgement: the change alters what a user sees (the effect of a gathering), so the walk applies.

Done:
- The product starts: `npm run local` built the game and printed `Local game: https://127.0.0.1:52353`; `npm run local:stop` ended it ("Local starts stopped: 1").
- Playwright CLI 0.1.22 (`playwright-cli --version` ok) opened that address; the login card „Zaloguj się” rendered with the snapshot of the card (email, password, „Zaloguj się”, „Nie pamiętam hasła”, „Autorzy grafiki”).
- Console: two errors, both the ordinary ones of the skill: `401` on `/api/account` before sign-in and `404` on `/favicon.ico`. No `uncaught` line.
- Browser session closed.

Not checked (verdict: "do not know" for the case itself):
- Case: a gathering and „Wyrzuć — {rzecz}” end in one reading — the mage stays for „Wyrzuć”, and no gathering effect (flight or dust) appears in that reading. Not reached in the running game. Reason: such a reading arises only when the game's clock passes two ends in one reading (for example a tab left in the background, or a fast pace), and the rule has to be composed first: a saved state with „Wyrzuć” discovered and a full backpack, through the compose script in `.claude/skills/loop2-play/compose-state.mjs` (which builds no such state today). I did not build that state; it is a larger walk than this slice's changes justify in this session. The only layer that reached the case is the unit test (code reading, which fills no row of the plan). The orchestrator should decide whether to send this case back as a separate walk.
- The mage's stay for „Wyrzuć” in the browser: not checked for the same reason (needs the composed state).
- Side observation: none beyond the stale foundation sentence below.

Walk artifacts: the browser's snapshot and console files under `.playwright-cli/` were removed after the check (the evidence is above). No screenshot was taken or pushed; `ui_check.md` does not apply because the screen did not change in any shown way.

## Other places that state what changed

Searched: `USES_BACKPACK`, „takes pieces out of the backpack”, „pieces out of the backpack”, „Wyrzuć” across the repository, excluding `.the-way/`, `node_modules/` and `.runs/`.

- `src/browser/view/scene-picture.ts:577–581` — changed (the doc comment and the set).
- `src/browser/view/scene-picture.ts:632` and `:652` (comments on `sceneEffect`) — generic wording "an action that takes pieces out of the backpack"; still true; unchanged.
- `foundations/decisions.md:13256` and `:13261` (D-367 text and Verification) — generic wording; still true; unchanged.
- `foundations/decisions.md:13009` (D-318 *Verification*): still reads „„Wyrzuć — {rzecz}”, which no test holds yet” — now stale, since the Slice 24 test holds it. **Named, not changed:** it is a foundation entry outside this slice's *Change*; the orchestrator decides (row 28 of Foundation entries says *Verification* gains the Slice 24 case — possibly owned by another slice or already pending).
- `tests/view/gear-words.test.mjs:4` (comment) — generic; unchanged.
- `src/browser/sim/data/actions.ts:166–169` and `src/browser/sim/data/items.ts:162` — describe „Wyrzuć” as the action that takes every item; they do not list the backpack-spending actions; unchanged.
- `guidelines/styleguide-browser-view.md` (whole file read) — states no list of backpack-spending actions; nothing to change.

## Plan clause not applied

The plan says: "where the function that places the mage lists by name the actions that lead nowhere, „Wyrzuć” joins them." `goalOf` in `src/browser/view/scene-picture.ts` (line ~178–202) does not list the stays-actions by name: it has `case` labels for the walking and gathering actions and a `default` that returns `STAYS`. So nothing joins by name; „Wyrzuć” already stays through the default, which the test at lines 176–179 holds. No edit made. The orchestrator should confirm that is the intent.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` — named by the method; read whole.
- Read `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md` (whole, in two parts) and `guidelines/styleguide-browser-view.md` (whole, in six parts) — named by the handoff's *Read*.
- Read `foundations/decisions.md:865–867` (D-425, size limit 800 lines per file, 200 per function): to check that `scene-picture.ts` (760 lines in total, fewer without comments and blank lines) stays under the limit after two added code lines. Not in the dispatch.
- Read `the author's rule files, git.md` — the user's rule for commits, requested by the hook before the commit; followed (English message, commit by path).
- Searched the whole of `foundations/decisions.md` and `src/browser/sim/data/` with grep (for „Wyrzuć” and the backpack words) — search hits only, no reading of entries beyond the named ranges.

## Unread material

- `foundations/decisions.md:12976–13033` (D-318) — read whole, 12976–13033.
- `foundations/decisions.md:13247–13266` (D-367) — read.
- `foundations/decisions.md:7097–7111` (D-484) — read.
- `foundations/part_map.md:3–33` (browser-view) — read.
- Foundation entries rows 12 and 28 of the plan: taken from the copy in the handoff; the foundation files themselves were not opened for them beyond the decision ranges above.
- The task document and the spec: not named by the handoff; not read. `cycle.md` and other record files: not read, as the handoff says.
- Plan rows *Settlements to record* row 7 — copied in the handoff; not read in the plan file.

## Searches not found or unclear

- Plan's "the function that places the mage lists by name the actions that lead nowhere" — no such list in `goalOf`; see "Plan clause not applied".
- D-318 *Verification* stale sentence („which no test holds yet”) — see "Other places"; outside this slice's *Change*.

## Working copies

- `.runs/executor-25/local-start.log` — the log of `npm run local`; removed.
- `.playwright-cli/` (the browser's snapshot and console files from the walk); removed.
- `.runs/executor-25/` — now removed (it was empty).
- Left in place, as the product's own outputs of `npm run local` and `npm test`: `dist/` (build output, ignored by git) and `.runs/local-start/` (the local start's database; the skill says it stays until the next start and is not a leftover).
- The harness wrote the output of the backgrounded `npm run local` command to its own task file under the system temporary directory; I did not choose that path and did not read it beyond its completion notice.

## Process notes

- The commit hook (`rules-on-demand`) asked to re-read `git.md`; I read it and repeated the same commit unchanged.
- The shell command with the walk's `sleep` was blocked by the harness; I did not retry it that way.
