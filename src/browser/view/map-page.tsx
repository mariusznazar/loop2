/**
 * The page of a map under `#/mapy/{map}` (D-327, D-328, D-325), drawn in place of the catalog: at its top the
 * picture of the map's region at twice its pixels, with the name of the map, the tag of its state and the
 * name of the region on it, short labels under the dark layer at its lower edge (D-272); under it, in two
 * columns, the left holding „Cel”, then „Teren” and „Co tu jest” side by side and „Odbiera” under that pair,
 * and the right holding the section the screen gives it, `side`. In the phone layout the same parts stand one
 * under the other in the order of the document, the right column last. Each part is a card with the heading
 * of a section; a part the map lacks is not drawn (D-327). Every word and number comes from the pure lines
 * of `map-lines.ts`, which take them from the map's data and the functions of the simulation (D-333): the
 * page writes them out and names no map, region, resource or creature. The section „Cel” carries the mark the
 * second step of the tutorial lights up (D-482). Nothing here runs when the module is imported.
 */
import type { ReactNode } from "react";
import { MAPS, type MapId } from "../sim/data/maps.js";
import type { Understanding } from "../sim/types.js";
import {
  attackerLines,
  capLines,
  fedCountLine,
  goalBars,
  goalSentence,
  holdRow,
  orderSentence,
  resourceLines,
  rewardLine,
  solvingSentence,
  stateTag,
  terrainRows,
} from "./map-lines.js";
import { regionPictureStyle } from "./region-strips.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { GameIcon } from "./controls/react-game-icon.js";

/**
 * A part of the page: a card with the heading of a section over what it holds (D-327, D-499); `mark` is the name
 * of the element of the tutorial the part is, where a step lights it up (D-482).
 */
function Part({
  name,
  mark,
  children,
}: {
  name: string;
  mark?: string;
  children: ReactNode;
}) {
  return (
    <section
      className="card map-page-part"
      {...(mark === undefined ? {} : { [TUTORIAL_MARKS.element]: mark })}
    >
      <h3 className="map-page-part-name section-heading">{name}</h3>
      {children}
    </section>
  );
}

/**
 * „Cel” (D-327, D-133): the short sentence of the map's data, a bar at zero for each requirement of its
 * solving condition in the order and with the names of the header of a map run, the row of the pieces to
 * hold in the backpack where the condition asks them or else, where it asks for pieces made or extracted on
 * the map, the sentence of the same minute, and under them the sentence of the solving condition, how many
 * there are to feed and the recipe the map gives (D-1094).
 */
function Goal({
  mapId,
  knownItems,
}: {
  mapId: MapId;
  knownItems: Understanding["items"];
}) {
  const map = MAPS[mapId];
  const bars = goalBars(map);
  const hold = holdRow(map);
  const sentence = orderSentence(map);
  const fed = fedCountLine(map);
  const reward = rewardLine(map, knownItems);
  return (
    <Part name="Cel" mark="mapGoal">
      <p className="map-page-goal">{goalSentence(mapId)}</p>
      {bars.length === 0 ? null : (
        <ul className="map-page-bars">
          {bars.map((bar) => (
            <li key={bar.name} className="map-page-bar">
              <span className="map-page-bar-words">
                {bar.icon === undefined ? null : (
                  <GameIcon icon={bar.icon} className="map-page-icon" />
                )}
                <span className="map-page-bar-name">{bar.name}</span>{" "}
                <span className="map-page-bar-numbers">{bar.numbers}</span>
              </span>
              <span className="map-page-bar-track" aria-hidden="true" />
            </li>
          ))}
        </ul>
      )}
      {hold === null ? null : (
        <div className="map-page-hold">
          <GameIcon icon={hold.icon} className="map-page-icon" />
          <div className="map-page-entry-text">
            <p className="map-page-hold-text">{hold.text}</p>
            <p className="map-page-hold-sentence">{hold.sentence}</p>
          </div>
        </div>
      )}
      {sentence === null ? null : (
        <p className="map-page-order-sentence">{sentence}</p>
      )}
      <p className="map-page-condition">{solvingSentence(mapId)}</p>
      {fed === null ? null : <p className="map-page-condition">{fed}</p>}
      {reward === null ? null : <p className="map-page-condition">{reward}</p>}
    </Part>
  );
}

/** „Teren” (D-327, D-333): a label and its value on each row, a note after the value where the row has one. */
function Terrain({ mapId }: { mapId: MapId }) {
  return (
    <Part name="Teren">
      <dl className="map-page-table">
        {terrainRows(MAPS[mapId]).map((row) => (
          <div key={row.label} className="map-page-row">
            <dt className="map-page-label">{row.label}</dt>
            <dd className="map-page-value">
              {row.value}
              {row.note === null ? null : (
                <span className="map-page-note">{row.note}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Part>
  );
}

/**
 * „Co tu jest” (D-327, D-328): each resource with its icon, name and its numbers, then each creature that
 * attacks there with its icon, its name in `danger` and its numbers, and the record of D-440 at the creature
 * the map's data name for it where one stands.
 */
function Here({ mapId, record }: { mapId: MapId; record: number | null }) {
  const map = MAPS[mapId];
  return (
    <Part name="Co tu jest">
      <ul className="map-page-entries">
        {resourceLines(map).map((resource) => (
          <li key={resource.id} className="map-page-entry map-page-resource">
            <GameIcon icon={resource.icon} className="map-page-icon" />
            <div className="map-page-entry-text">
              <p className="map-page-entry-name">{resource.name}</p>
              <p className="map-page-detail">
                {`${resource.spread} · `}
                <span
                  className={
                    resource.renewal.warning ? "map-page-warning" : undefined
                  }
                >
                  {resource.renewal.text}
                </span>
              </p>
            </div>
          </li>
        ))}
        {attackerLines(map, record).map((attacker) => (
          <li
            key={`${attacker.name}|${attacker.odds}`}
            className="map-page-entry map-page-attacker"
          >
            <GameIcon icon={attacker.icon} className="map-page-icon" />
            <div className="map-page-entry-text">
              <p className="map-page-entry-name">{attacker.name}</p>
              <p className="map-page-detail">{attacker.strength}</p>
              <p className="map-page-detail">{attacker.odds}</p>
              {attacker.record === undefined ? null : (
                <p className="map-page-record">{attacker.record}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Part>
  );
}

/** „Odbiera” (D-327): the entry cap, the exit cap, the list of items that do not go in and each suppressed skill, each line in `warning`; none on a map that takes nothing. */
function Takes({ mapId }: { mapId: MapId }) {
  const lines = capLines(MAPS[mapId]);
  if (lines.length === 0) return null;
  return (
    <Part name="Odbiera">
      <ul className="map-page-lines">
        {lines.map((line) => (
          <li
            key={line.text}
            className={line.warning ? "map-page-warning" : undefined}
          >
            {line.text}
          </li>
        ))}
      </ul>
    </Part>
  );
}

/**
 * The page of the map `mapId`, `solved` once any character has completed it, saying that somebody is
 * there where `somebody`, the figure of the map that the player has not met, with `knownItems` the items of
 * the Understanding, `record` the most health
 * the creature of its record lost in one fight (D-440) or null, and `side` the section the right column holds.
 */
export function MapPage({
  mapId,
  solved,
  knownItems,
  somebody,
  record,
  side,
}: {
  mapId: MapId;
  solved: boolean;
  knownItems: Understanding["items"];
  somebody: boolean;
  record: number | null;
  side: ReactNode;
}) {
  const map = MAPS[mapId];
  const tag = stateTag(solved);
  return (
    <div className="map-page card-stack">
      <div className="map-page-hero">
        <div
          className="map-page-picture"
          style={regionPictureStyle(map.region)}
        />
        <div className="map-page-labels">
          <div className="map-page-title">
            <h2 className="map-page-name">{map.name}</h2>
            <span className={`map-page-tag ${tag.role}`}>{tag.text}</span>
            {somebody ? (
              <span className="map-page-somebody">Ktoś tu jest</span>
            ) : null}
          </div>
          <p className="map-page-region">{map.region}</p>
        </div>
      </div>
      <div className="map-page-columns card-stack">
        <div className="map-page-main card-stack">
          <Goal mapId={mapId} knownItems={knownItems} />
          <div className="map-page-pair card-stack">
            <Terrain mapId={mapId} />
            <Here mapId={mapId} record={record} />
          </div>
          <Takes mapId={mapId} />
        </div>
        <div className="map-page-side">{side}</div>
      </div>
    </div>
  );
}
