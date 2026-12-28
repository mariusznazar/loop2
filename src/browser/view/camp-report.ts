/**
 * The pure texts of the line of the camp in the report after being away (D-1009): what a character made
 * at the camp, the practice it got, and how long and why its work stood. `away-report.ts` puts the line
 * in the card of its character; nothing runs when the module is imported.
 */
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { SKILLS, type SkillId } from "../sim/data/skills.js";
import type { Camp, CampReportLine, CampStop } from "../sim/types.js";
import { campStopText } from "./camp-lines.js";

const MINUTES_PER_HOUR = 60;

/** The order the stops of a line are named in; two of one kind keep the order they came in. */
const STOP_ORDER: Record<CampStop["kind"], number> = {
  hunger: 0,
  fire: 1,
  energy: 2,
  leave: 3,
  full: 4,
  missing: 5,
};

/** „45 min” below an hour, else „3 godz.” or „1 godz. 30 min”. */
function durationText(minutes: number): string {
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} godz.` : `${hours} godz. ${rest} min`;
}

/**
 * „W obozie: ” with the things made and the practice, each in the order of the data and an empty part
 * left out, and after them the stops. The number to leave is the setting of now, as on the card.
 */
export function campReportText(
  line: CampReportLine,
  leaveAtLeast: Camp["leaveAtLeast"],
): string {
  const made = (Object.keys(ITEMS) as ItemId[])
    .filter((id) => (line.made[id] ?? 0) > 0)
    // The plural whatever the count, as the card names a making: „×” reads before any number.
    .map((id) => `${ITEMS[id].plural.few} ×${line.made[id]}`);
  const practice = (Object.keys(SKILLS) as SkillId[])
    .filter((id) => (line.practice[id] ?? 0) > 0)
    .map((id) => `${SKILLS[id].name} +${line.practice[id]}`);
  const stops = [...line.stops]
    .sort(
      (one, other) => STOP_ORDER[one.stop.kind] - STOP_ORDER[other.stop.kind],
    )
    .map(
      ({ stop, minutes }) =>
        `${durationText(minutes)}: ${campStopText(stop, leaveAtLeast)}`,
    );
  const gains: string[] = [];
  if (made.length > 0) gains.push(`zrobione ${made.join(", ")}`);
  if (practice.length > 0) gains.push(`wprawa ${practice.join(", ")}`);
  const parts: string[] = [];
  if (gains.length > 0) parts.push(gains.join(", "));
  if (stops.length > 0) parts.push(`praca stała ${stops.join(", ")}`);
  return `W obozie: ${parts.length > 0 ? parts.join("; ") : "nic nie zrobione"}`;
}
