/**
 * The lines of a waiting loop (D-244): what a waiting character waits for, on its card in Siedziba and in
 * the header card of the screen Postać. The words come from `waiting-lines.ts`, the look from
 * `src/browser/waiting-block.css`. Nothing runs when the module is imported.
 */
import type { CharacterId, GameState } from "../sim/types.js";
import { waitedLines } from "./waiting-lines.js";

/**
 * A line for each thing with the hint on the camp's use, or nothing where no loop of the character waits.
 * `name` is the class of the list on the screen that draws it; the classes of its parts start with it.
 */
export function WaitingBlock({
  state,
  characterId,
  name,
}: {
  state: GameState;
  characterId: CharacterId;
  name: "team-member-waited" | "character-screen-waited";
}) {
  const lines = waitedLines(state, characterId);
  if (lines.length === 0) return null;
  return (
    <ul className={`waiting-block ${name}`}>
      {lines.map(({ text, warning, hint }) => (
        <li key={text} className={warning ? "warning" : undefined}>
          <span className={`${name}-thing`}>{text}</span>
          {hint === null ? null : (
            <span className={`waiting-block-hint ${name}-hint`}>{hint}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
