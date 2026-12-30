/**
 * The row of the creature of a fight on the screen of a map run (D-1264, D-311): right under the body row,
 * its name and icon, its health and, where it has a defence, its stamina, each a name and a number over a
 * bar full at the creature's own maximum, drawn as the cells of the body row are. They are values and no
 * buttons. Outside a fight there is no element. Its look stands in opponent-row.css. Nothing runs when the
 * module is imported.
 */
import type { CSSProperties } from "react";
import { CREATURES } from "../sim/data/creatures.js";
import { creatureFightPool } from "../sim/fight-resources.js";
import { CELL_NAMES, whole } from "./body-row.js";
import { capitalized } from "./capitalized.js";
import { GameIcon } from "./controls/react-game-icon.js";
import type { FightStrength } from "./fight-strength.js";

/** One value of the creature: its name and number, and under them its bar in the colour of the value. */
function OpponentValue({
  name,
  value,
  max,
  fillRole,
}: {
  name: string;
  value: number;
  max: number;
  fillRole: "positive" | "text-strong";
}) {
  return (
    <span className="opponent-value">
      <span className="value-cell-head">
        <span className="value-cell-name">{name}</span>{" "}
        <span className="value-cell-number">{whole(value)}</span>
      </span>
      <span className="value-cell-bar">
        <span
          className={`value-cell-fill ${fillRole}`}
          style={{ "--share": Math.min(1, value / max) } as CSSProperties}
        />
      </span>
    </span>
  );
}

export function OpponentRow({ strength }: { strength: FightStrength | null }) {
  if (strength === null) return null;
  const { creatureId, creature } = strength;
  const data = CREATURES[creatureId];
  const name = capitalized(data.name);
  const pool = creatureFightPool(creatureId);
  return (
    <div
      className="opponent-row"
      role="group"
      aria-label={`Przeciwnik: ${name}`}
    >
      <p className="opponent-title">
        <GameIcon icon={data.icon} />
        <span className="opponent-name">{name}</span>
      </p>
      <div className="opponent-values">
        <OpponentValue
          name={CELL_NAMES.health}
          value={creature.health}
          max={data.health}
          fillRole="positive"
        />
        {pool === null || creature.stamina === null ? null : (
          <OpponentValue
            name={CELL_NAMES.stamina}
            value={creature.stamina}
            max={pool.max}
            fillRole="text-strong"
          />
        )}
      </div>
    </div>
  );
}
