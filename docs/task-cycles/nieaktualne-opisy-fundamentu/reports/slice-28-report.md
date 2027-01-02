# Slice 28 report: the skills of the scene's art and of the deployment

**Status:** done

## Files changed and commits

Commit `2397fb215` (on `task/nieaktualne-opisy-fundamentu`, base `fb90eec46`):

| File | Added | Removed |
|---|---|---|
| `.claude/skills/loop2-scene-art/SKILL.md` | 2 | 1 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 2 | 1 |
| `.claude/skills/loop2-deploy/references/setup_and_secrets.md` | 3 | 1 |
| `.agents/skills/loop2-deploy/references/setup_and_secrets.md` | 3 | 1 |

Both copies of each file are byte identical (`cmp` run after the copy).

## What changed

1. **`loop2-scene-art`, the label of a variant.** Section "Variants of a drawing", the `<label>` bullet now says that
   the label `obecny` is refused: it is the page's own cell for the picture the game has now, and the script refuses
   a variant that takes it. The script side is `scripts/drawing-variants.mjs` (`readVariant`, the `presentLabel` check),
   and the value is `PRESENT_LABEL = "obecny"` in `src/browser/drawings/clip-rows.ts`.
2. **`loop2-deploy`, `references/setup_and_secrets.md`, the limits a tester minds.** The list now includes
   5 requests for an account message per client address in an hour (D-223), with a password-reset link request and
   „Wyślij ponownie” counted together, as D-223 states them.
3. **Sentence on the colour of a frame (`loop2-scene-art` SKILL.md, the paragraph on `contrast.mjs`, "a frame ... lossy
   (JPEG) and with its colour at half resolution").** Checked on real frames, see below. It is true, so the sentence is
   unchanged.

## How the frame was read (the check of item 3)

- Game started with `npm run local` (build, then `scripts/local-start.mjs`); the start's line gave
  `Local game: https://127.0.0.1:58027`. The machine's free memory was about 18 GB and free disk about 169 GB.
- Browser: `playwright-cli` 0.1.22 with the GPU config that `loop2-play` gives (`--use-angle=d3d11`, `--enable-gpu`,
  `--ignore-gpu-blocklist`), opened on the game. No other headless browser of Playwright was running at the start.
- Proof that the card draws: the renderer read from the scene canvas was
  `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, with `still` false.
- Made a made-up account `agent28@example.test` through the login card, created the character „Agent”, passed the
  tutorial with „Pomiń”, opened „Czeka Skraj lasu”, sent the character with „Wejdź jako Agent →”, paused at „Minuta 0 (pauza)”
  and pressed „Wznów”. The line then read „Minuta 3”, so the map run was going.
- Frames: `playwright-cli --raw run-code --filename .claude/skills/loop2-play/frames.js | node .claude/skills/loop2-play/save-frames.mjs`,
  exit 0, 286 frames in about 3 s.
- Sampling: a probe read the JPEG start-of-frame marker of every frame (`reports/slice-28-probe-jpeg-sof.mjs`, output in
  `reports/slice-28-probe-output.txt`). Result for all 286 frames: marker `c0` (baseline, so lossy), 800 × 450 px,
  component 1 (Y) sampled 2×2, components 2 and 3 (Cb, Cr) sampled 1×1. That is 4:2:0 subsampling: the colour is at
  half the frame's resolution in each direction (400 × 225 px of colour for an 800 × 450 px frame). The window was
  1280 × 720 px, so the frame is the screen scaled down to 800 px, as the sentence says.
- Console at the end: one line, the expected `401 (Unauthorized)` for `/api/account` before sign-in. No `uncaught`,
  `scene-not-drawn` or other line of the game.
- Cleanup: `playwright-cli close`, `npm run local:stop` ("Local starts stopped: 1"). The `.playwright-cli/` directory of
  the session (frames, screenshots, console file, snapshots) was deleted; the probe script and its output were kept in
  `reports/`. The scratch directory `.runs/slice-28/` (the game log, test logs and a copy of the probe) was deleted
  after the commit.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` (`LOOP2_INVARIANT_PROCESSES=2`) | 0 | Ran 7 tests, OK |
| `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` (`LOOP2_INVARIANT_PROCESSES=2`) | 0 | Ran 5 tests, OK |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` (`LOOP2_INVARIANT_PROCESSES=2`) | 0 | Ran 1 test, OK |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 146 info |

No test file was changed, so no test was written first and no invariant test was seen failing. Nothing was
run in `tests/quality/*`, no gate, no directory of tests.

Not run: the foundation check `python -B .the-way/elements/common/foundation_check.py`, because the slice has
no `Checks` line for it and it reads the foundation and the part map, which this slice does not change.
Left for the cycle's full run.

## Own-work check (section 3 of the method)

- Requirement most likely unmet: the label sentence says `obecny` is refused, but the script might refuse it with a
  different message or not at all. Check: read `readVariant` in `scripts/drawing-variants.mjs` (lines 172–182):
  `if (label === presentLabel)` gives an error `the label ${presentLabel} is the present drawing's own`, and
  `presentLabel` comes from `PRESENT_LABEL = "obecny"`. The sentence matches it.
- Requirement most likely unmet: the limit list must match D-223's wording and count (five, per client address, in an
  hour, link and „Wyślij ponownie” together). Check: the text read back against `foundations/decisions.md:3855`. It matches.

## Other places that state what changed

- Searched the tracked files (without `.the-way`) for `new accounts per client`, `per client address`, `client address in an hour`,
  `Wyślij ponownie`, `failed logins`, `limits are` and `obecny`. The deploy limit list occurs only in the two copies of
  `setup_and_secrets.md`, changed. `.claude/skills/loop2-deploy/SKILL.md:49` and `:568` speak of limits of another kind
  (an agreement on MCP use, the limit of failed logins of a blocked account) and do not list the request limits.
  The label `obecny` occurs in `assets/sprite-variants/README.md:17`, which already says the same; not changed.
  `foundations/decisions.md` D-223 and D-601 are not changed.
- Named, not changed: none.
- Repeated code merged: none; this slice takes no code over.

## Choices

- For the limit list I added the D-223 item and kept the existing „5 new accounts per client address in an hour”
  clause as it stood. I did not check that clause against a decision, since the slice does not name one for it.
  Cost if wrong: a reader may take the two hourly limits for one.
- For the label sentence I wrote the refusal as what the script does and did not quote the error text.

## Unread material

- `foundations/decisions.md:3853-3866` (D-223) and `:6216-6233` (D-601): read whole, as ranges given.
- `.claude/skills/loop2-play/SKILL.md`: read whole.
- The two test files: read whole.
- `guidelines/coding.md`, `guidelines/testing.md`: not read; no product code or test was changed.
- The plan and the task: not opened, per the handoff; the passages were taken from the handoff.

## Searches not found or unclear

- none

## Working copies

- `.runs/slice-28/` (in the worktree): the game's log, test logs and a copy of the probe: deleted.
- `.playwright-cli/` (in the worktree): the browser session's files: deleted.
- No git worktree was made for this slice.
- The game start was ended with `npm run local:stop`; the browser was closed.
