/**
 * The warnings of what an entry loses, in React (D-188): a line in `warning` for each sentence. Nothing
 * runs when the module is imported.
 */

/** A line for each sentence, in their order. */
export function TripWarningLines({
  warnings,
}: {
  warnings: readonly string[];
}) {
  return warnings.map((warning) => (
    <p key={warning} className="trip-warning">
      {warning}
    </p>
  ));
}

/**
 * The lines as one block, so that each warning takes a line of its own in a row of buttons; nothing
 * where there is none.
 */
export function TripWarningBlock({
  warnings,
}: {
  warnings: readonly string[];
}) {
  return warnings.length === 0 ? null : (
    <div>
      <TripWarningLines warnings={warnings} />
    </div>
  );
}
