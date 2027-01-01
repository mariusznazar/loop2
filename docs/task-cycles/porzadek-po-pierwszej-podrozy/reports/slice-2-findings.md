# Findings of the review of slice 2 (blocking)

## Important

### 1. The scene still works out the land of the journey's character by itself (blocking, in scope)

- **Place:** `src/browser/view/map-landscape.ts:37`, in `sceneMapOf`: `const { land } = journeyTile(run.world.seed, run.character.at);`
- **What is wrong:** point 2 of the task says that one place in the rules says in which land the character of a journey stands and how far it is from the camp, and „Ekrany, zapis i zasady tylko je wołają”. The goal (a) of the slice says the same: "One place ... says in which land the character of a journey stands". `journeyStanding` is that place, and its comment calls itself "The one answer for the rules, the reader of saved games and the screens". The scene, which picks its landscape, hour and weather by that land, does not call it. It holds the same expression this slice removed from the header, the end window, the team lines and the menu bar.
- **Why it matters:** a later change of what "the land the character stands in" means, made in `journeyStanding` as its comment invites, changes every text and leaves the picture behind: the header would name one land while the scene shows another. Nothing is wrong on the screen today.
- **Evidence:** a search of `src` for `journeyTile(`. Of the callers outside `journey-tiles.ts`, this is the only one that asks for the land of the character's tile. The others (`ground.ts`, `journey-world.ts`, `saved-game.ts:2279`, `program-editor.ts:251`) ask for the resources of a tile. The line stands unchanged in the task worktree too, where slices 1 to 3 are merged.
- **Plan:** the plan causes it. Its list of callers and its *Change* leave `map-landscape.ts` out. The executor's search for other places looked for the old names and not for callers of `journeyTile`, so the report does not mention it.
- **Fix:** call `journeyStanding(run)` there and import it in place of `journeyTile`.

