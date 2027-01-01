/**
 * The row of those fed on the screen of a map run (D-311): under the body row and, in a fight, the
 * creature's row, one value for each of them, from the first game minute and without a click. They are
 * values and no buttons. A map without them, and a journey, gets no element, so no height of
 * the screen changes there.
 * Its look stands in fed-row.css.
 * Nothing runs when the module is imported.
 */
import type { ShownRun } from "../sim/types.js";
import { fedLabel, fedLines } from "./fed-lines.js";

export function FedRow({ run }: { run: ShownRun }) {
  const lines = fedLines(run);
  // Those fed are data of a map, so a journey has none.
  if ("world" in run || lines.length === 0) return null;
  return (
    <ul className="fed-row" aria-label={fedLabel(run)}>
      {lines.map(({ name, satiety, hunger, dish }) => (
        <li
          key={name}
          className={hunger === null ? "fed-value" : "fed-value alarm"}
        >
          <span className="fed-name">{name}</span>
          <span className="fed-satiety">{satiety}</span>
          {hunger === null ? null : (
            <span className="fed-hunger">{hunger}</span>
          )}
          {dish === null ? null : <span className="fed-dish">{dish}</span>}
        </li>
      ))}
    </ul>
  );
}
