# Findings of the review of the whole change (range 03cca193..eff7702e), in the reviewer's words

## Important (blocking, within the task)

### I-1 — The full measurement of step 3 uses `$main`, which its block does not set

- **Place:** `.claude/skills/loop2-balance/SKILL.md`, section "The measurement at the end of a project", step 3 (and the same lines of `.agents/skills/loop2-balance/SKILL.md`).
- **What is wrong:** `main=...` stands only in the block of step 1. Step 3 is a block of its own, run after rounds of corrections and more quick measurements, so in another call of the shell. An agent's shell keeps no variable between calls.
- **Why it matters:** with `main` empty the path becomes `/.runs/pomiary/full/progression-<commit>.txt`, which Git Bash turns into `<Git Bash installation directory>/.runs/pomiary/full/...`. `balance/cli.mjs` (`main`, the `mkdirSync` and `writeFileSync` after `runCommand`) makes the directory and writes only after the whole measurement. So 35 minutes or more of counting would end in a refused write, or in a file outside the shared directory where the next project looks for it. This is the one measurement without which a project is not closed, and the acceptance criterion asks that the commands work as given. Before the change the full command stood only in a block that sets `main` (section "Saved results"); the change took it out of that block. The author's report says that the command "existed unchanged" and did not run it, so nothing showed this.
- **Evidence:** in a new shell call `echo "[$main]"` gives `[]`, and node receives for that `--out` value `<Git Bash installation directory>/.runs/pomiary/full/progression-eff7702e.txt`; the session is not elevated. The failing write itself was not run, so as not to write outside the worktree.
- **Fix:** put the `main=` line into the block of step 3. The close-pair command under "The margins of the maps" has the same gap, which the base had too; add the line there as well.

### I-2 — "A change that adds or changes no map makes no measurement" contradicts the proof of a rebuild

- **Place:** `AGENTS.md:19` ("and a change that adds or changes no map makes no measurement before its merge"); `.claude/skills/loop2-balance/SKILL.md` and its copy, section "The short check of a new or changed map", first paragraph ("A change that adds or changes no map makes no measurement of a map before its merge, also where it changes how the game plays").
- **What is wrong:** both sentences cover every change with no map in it. The skill's "also where it changes how the game plays" says outright that a change that does not alter play is covered too. A rebuild of the simulation is such a change, yet the section "A rebuild of the simulation" and `guidelines/coding-simulation-module.md` ask of it `sweep` over 500 seeds before and after, or two full measurements where it touches enchanted things.
- **Why it matters:** `AGENTS.md` is loaded in every session and names no exception and no third section. An agent that rebuilds simulation code finds two binding instructions that disagree, and the one it always reads lets it leave out the only proof that play did not change; the tests do not give that proof, as the text removed by this change said. The task's point 1 speaks of changes that alter play, and its point 5 gives the rebuild its own proof.
- **Evidence:** the sentences quoted, read against the section "A rebuild of the simulation".
- **Fix:** limit both sentences to a change of how the game plays, or name the exception: a rebuild that is not to change play gives its own proof, with the section's name.

## Minor (within the task)

- **M-1** — skill, "The measurement at the end of a project": "The previous full measurement is the newest file of `.runs/pomiary/full/`". After step 3 the newest file is the one just made, and no step says when the margins are looked at. Read after step 3, "A fallen margin" would compare the state with itself and find no fall. Say "the newest file made before this task", or place the margins among the steps.
- **M-2** — `foundations/decisions.md`, D-449, second paragraph: it bounds the corrections "where a map fails the check of D-438 or D-448", while the end of a project has a third condition, D-488, whose failures are corrected too. The skill cites D-449 for the bound on all three. Name D-488 there. The skill itself states the bound for every failure, so nobody is misled in practice.
- **M-3** — skill, "A rebuild of the simulation", `--ranks`: "some of its rows in the `branches-*.ts` files beside it" leaves out `src/browser/sim/data/enchanting.ts`, which holds two branches that open an action, `weaponEmber` and `weaponFrost`. No reference program uses those actions today.

