PASS

# Review of the spec — spotkanie-rzemieslnika

No finding. The spec settles both carried questions, drops or changes no requirement of the task, and leaves no guess whose wrong answer would change the build.

## What was checked, and how

- **Place of the inputs.** `copySpriteFiles` in `scripts/static-files.mjs` reads only `assets/sprites/`; `Dockerfile` copies only `assets/icons/`, `assets/fonts/` and `assets/sprites/`; `.dockerignore` lets in only those three. So `assets/sprite-sources/craftsman/` reaches neither the build nor the container. `git check-ignore` does not ignore the path.
- **`sprite-credits`.** The invariant speaks of pictures under `assets/sprites/`. The test in `tests/view/icons.test.mjs` takes from point 2 of the `README.md` list only names of the form `assets/sprites/<file>.png`, so naming the input directory there does not disturb it, provided the four finished files stand in the sentence about Pixel Crawler.
- **PNG code.** `readPicture` and `writePicture` exist in the skill's `image.mjs`; it and the files it imports use `node:` modules and one another alone, and run nothing on import. `writePicture` writes no chunk but `IHDR`, `IDAT` and `IEND`.
- **Part map.** The test of `cross-part-imports` allows the import once *Depends on* of `build-tools` names `agent-workflow`. The part map template lets a change write a dependency a settlement of the task names, and the task's second carried question names this one. The map already holds a mutual pair, `account-server` and `build-tools`.
- **Facts about the pack's sheets.** `sheet-frames.mjs measure` on the four sheets confirms the lowest rows the spec gives (standing 47, running 45–47, gathering 47 in frames 0–5, dying 47–54) and the frame counts. A probe of the alpha values found only 0 and 255 in all four sheets. The 12 outfit colours of the accepted trial's palette are all held by files now in `assets/sprites/`, so the colour check of decision 6 does not refuse the accepted trial.
- **Idle bounds.** Columns 16–47 and rows 30–63 agree with task point 8. The base figure, at most 15 × 30 pixels and placed on the mage's line, leaves four rows for the cap.
- **Kind `node-script`.** The command's refusal (code 2, a `usage:` line, nothing written) and its silent import meet both rules of task point 10. The spec also says that the copy the kind's test runs in must hold the skill's directory.
- **Licence.** The spec agrees with the fact `pixel-crawler-terms` and with `Terms.txt` of the pack. Neither says anything about passing the graphics on in a public repository; the spec names that as unknown and has the new decision say so.
- **Gate.** `tests/*.test.mjs` is a pattern of `scripts/test.py`, so `tests/craftsman-sprites.test.mjs` runs in the gate.

## Notes for the planner (not findings)

- `guidelines/testing.md` lists the integration tests by name, in the recipe "integration test" and in "Where in code", `tests/password-measurement.test.mjs` among them. The spec does not mention adding `tests/craftsman-sprites.test.mjs` there.
- The skill `loop2-scene-art` says that cuts go under `.runs/`, while the spec keeps the body strips, made with `cut`, in `assets/sprite-sources/craftsman/` and leaves the skill unchanged. The spec is the more specific of the two; the strips are kept inputs, not working files.
- The colour check of decision 6 is narrower than D-271: it takes colours held by pictures now in `assets/sprites/`, not every colour of the packs' palettes. The accepted trial passes. A different cap colour from elsewhere in a pack, which the task allows only to be shown beside the original, would fail it if it were ever committed.

## Reaches beyond the handoff

- `foundations/decisions.md`: D-29 (the spec rests on it), D-351 (allowed imports), D-76 (D-273 refers to it), D-94 (met in the testing guidelines), and the start of D-445 (the idle figure's window).
- `foundations/invariants.md`: `cross-part-imports`, `tracked-file-private-paths`, `tracked-file-private-names` — constraints the spec names.
- `foundations/environment_facts.md`: `pixel-crawler-terms` — the licence.
- `.the-way/elements/part-map/template.md` and `skill/decide_entry.md` — whether the new dependency and the missing trust boundary are allowed.
- `.the-way/task-cycle/remarks_check.py`, its opening — the form of this report.
- `tests/invariants/test_cross_part_imports.py` (most of it), `tests/view/icons.test.mjs` (the part on packs), `tests/password-measurement.test.mjs` (its end), `scripts/static-files.mjs`, `scripts/test.py` (its patterns), `package.json`, `tsconfig.*.json`, `.gitattributes`, `.dockerignore` — whether the spec's claims about the build and the tests hold.

## Working copies

One probe script stood in `.runs/spec-reviewer/`, under the task's worktree. It read the colours of `assets/sprites/` and the alpha values of the four sheets. The directory was removed. No worktree or clone was made, no tracked file was changed, and neither the gate nor a balance measurement was run.

**Unread material:**

- `README.md`: read the lines that name sprites, the pack or a licence, with point 2 of the list whole; not the rest.
- `.claude/skills/loop2-scene-art/`: `SKILL.md`, `image.mjs`, `png.mjs`, `cli.mjs` and `sheet-frames.mjs` read whole; the other scripts not read, as the choice does not depend on them. Of `jpeg.mjs`, which `image.mjs` imports, only the top-level lines were read.
- `.runs/spotkanie-rzemieslnika/`: listed, and the last 60 lines of `outfit.mjs` read; the pictures and other files not opened.
- `foundations/part_map.md`: the named entries, "External context" and `account-server` read; not the rest.

**Searches not found or unclear:** none
