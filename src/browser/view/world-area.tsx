/**
 * The world area of the screen of a map run in React (D-311, D-19, D-70, D-147, D-185, D-186, D-201,
 * D-215, D-216, D-272, D-314, D-316, D-320 to D-322, D-334, D-335, D-337, D-349): from the top the
 * frame „Teraz / Potem”, one card with no title that holds the scene and the rows „Teraz” and „Potem”
 * (D-334), and the body row on the page with no card round it, each value in a
 * cell of its own with the minutes its need lasts under temperature and satiety (D-337), and right under it,
 * in the minutes of a fight, the row of the creature (`OpponentRow`, D-1264), then, on a map with those
 * fed, their row (`FedRow`, D-311); and the goods of
 * the world (`WorldGoods`), one element of two cards (D-311, D-455); the world itself is no card, so no card
 * stands in another (styleguide, Section headings, group headings and cards): the first card with the backpack and the gear as the
 * badges of their items, each under its heading, and under them the lines of a solved map, of the
 * practice and of the preview of the bring plan (D-186); the second, `MapCard`, with the drawing of the
 * game map, the line of a tile under it and the way to the large map, each card under the name of its
 * part (D-499, D-1100). Each part
 * shows and hides as its DOM module does. The screen puts the goods in the document after the area of the
 * program, since in the phone layout the first card is the content of the tab „Plecak” and the second the
 * first part of the tab „Teren”, both read after the bar of the tabs (D-515, D-1420), and the grid of the
 * computer layout puts them right under the world area (D-311); the screen hides each card, and does not
 * leave it out, while its tab is not picked, so both stay at their place in the tree in both layouts.
 * Both draw from props: the screen gives the game state with its map run in place, the events of the
 * simulation call that returned it, which the area hands to the scene and to the body row, which reads a
 * creature's blow from them (D-04, D-450), and, to the goods, for the marked tile, hovered or tapped,
 * the key and its two setters, which they share with the table of revealed tiles in another area; a
 * click on „Teraz” or „Potem” goes out through `onShowRule` (D-336).
 * The area carries the marks of the steps of the first map run (D-482): the scene, the frame „Teraz / Potem”
 * and, through the body row, that row. It imports the pure functions of the DOM modules and
 * keeps the classes those modules give, so the rules of the stylesheet apply (D-265). Nothing runs
 * when the module is imported.
 */
import type { Ref } from "react";
import type { GameEvent } from "../sim/run.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { suppressedHere } from "../sim/surroundings.js";
import type { GameMapRun, GameState, RuleId, ShownRun } from "../sim/types.js";
import { encounterTurns } from "../sim/run-readouts.js";
import { backpackBadges } from "./backpack-badges.js";
import { BodyRowCells } from "./body-row-cells.js";
import { practiceGains, practiceText } from "./character-skills.js";
import { ReactItemBadge, type ItemBadge } from "./controls/react-item-badge.js";
import { FedRow } from "./fed-row.js";
import { fightStrength } from "./fight-strength.js";
import { fromCampText } from "./journey-words.js";
import { gearBadges } from "./gear-lines.js";
import { MapCard, type MapCardHandle } from "./map-card.js";
import { NowRows } from "./now-rows.js";
import { OpponentRow } from "./opponent-row.js";
import type { RunScreenScene } from "./run-screen.js";
import { standingOf } from "./scene-picture.js";
import { SceneView } from "./scene-view.js";
import { shownTurnOf } from "./state-store.js";
import { solvedRunText, tripTexts } from "./trip-lines.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The badges of items in a box of their own, one badge each; nothing where there are none. */
function ItemBadges({ badges }: { badges: readonly ItemBadge[] }) {
  if (badges.length === 0) return null;
  return (
    <div className="item-badges">
      {badges.map(({ icon, text }, index) => (
        <ReactItemBadge key={index} icon={icon} text={text} />
      ))}
    </div>
  );
}

/** What the screen gives the world area; every render gives it whole. */
export type WorldAreaProps = {
  /** The game state the area draws; it draws nothing while the state holds no map run. */
  state: GameState;
  /** The events of the simulation call that returned `state`, for the scene. */
  events: readonly GameEvent[];
  /** Called with the number of the rule a click on „Teraz” or „Potem” names (D-336). */
  onShowRule: (ruleId: RuleId) => void;
  /** The scene of the page: the host that draws it and the still picture it starts with (D-552). */
  scene: RunScreenScene;
};

/**
 * The world area. The scene is a picture drawn from the game state, with no text on it or over it
 * but the words of its badge and nothing in it to take a click or the keyboard (D-272, D-321). It
 * stands in a place of its own, which keeps the scene's frame at one of its two sizes, so every
 * part placed in it by a percentage stays where it is, centres it and crops its sides evenly where
 * the place is a few pixels narrower than the frame (D-349), and holds under it the sentence of a
 * scene that cannot be drawn (D-551). The paragraph of the last encounter
 * stands in the chronicle in the area with the tabs, not here (D-311, D-147); the deposit and the
 * settlement of a death stand in the end-of-run window, not here (D-185, D-216). A value of the body
 * row below its threshold stands in `danger`, as do „marznie” and „głoduje” under it (D-509); the other
 * notes stand in `text-secondary`.
 */
export function WorldArea({
  state,
  events,
  onShowRule,
  scene,
}: WorldAreaProps) {
  const run = state.run;
  if (run === null) return null;
  const fight = fightStrength(run, encounterTurns(state), shownTurnOf(state));
  return (
    <div className="world-area">
      <div
        className="card now-frame"
        {...{ [TUTORIAL_MARKS.element]: "runNowNext" }}
      >
        <div
          className="scene-place"
          {...{ [TUTORIAL_MARKS.element]: "runScene" }}
        >
          <SceneView
            host={scene.host}
            state={state}
            events={events}
            stillPicture={scene.stillPicture}
          />
        </div>
        <NowRows state={state} onShowRule={onShowRule} />
      </div>
      <BodyRowCells
        run={run}
        events={events}
        pace={state.pace}
        standing={standingOf(state, run)}
        mark="runBodyRow"
        fight={fight?.character ?? null}
      />
      <OpponentRow strength={fight} />
      <FedRow run={run} />
    </div>
  );
}

/** A line of the practice and the class that gives its role; `threshold` is the secondary sentence of a journey. */
type PracticeLine = { text: string; className: string };

/** The line of the practice of a map run: „Wprawa w tym przejściu: …”, in `unpaid` where the run pays none (D-489). */
function mapPracticeLine(map: GameMapRun): PracticeLine | null {
  const text = practiceText(map.practice, !map.characterCompletedMap);
  if (text === "") return null;
  return {
    text,
    className: map.characterCompletedMap
      ? "run-practice unpaid"
      : "run-practice",
  };
}

/**
 * The line of the practice of a journey, kept after its end (D-201): the practice it holds, „Wprawa w
 * tej podróży: …”, or, until its first practice, the threshold of its start in the secondary role; none
 * at a threshold of 0.
 */
function journeyScreenPracticeLine(run: ShownRun): PracticeLine | null {
  if (!("world" in run)) return null;
  const gains = practiceGains(run.practice);
  if (gains !== "")
    return {
      text: `Wprawa w tej podróży: ${gains}`,
      className: "run-practice",
    };
  if (run.practiceFrom === 0) return null;
  return {
    text: `Wprawa dopiero dalej niż ${fromCampText(run.practiceFrom)}.`,
    className: "run-practice threshold",
  };
}

/** What the screen gives the goods of the world; every render gives them whole. */
export type WorldGoodsProps = {
  /** The game state the goods draw; they draw nothing while the state holds no map run. */
  state: GameState;
  /** The key of the marked tile, hovered or tapped, „col,row”, or null when none is marked. */
  hovered: string | null;
  /** Called with the key of the tile under a mouse or a pen, or null when the pointer is over none. */
  onHover: (key: string | null) => void;
  /** Called with the key of the tile a finger tapped, or null for a tap on the drawing beside every tile. */
  onTap: (key: string | null) => void;
  /**
   * Whether the card of the backpack and the gear is `hidden`: under the end-of-run window, and in the
   * phone layout while another tab than „Plecak” is picked (D-1420, D-370).
   */
  packHidden: boolean;
  /**
   * The same of the card of the drawing of the map, whose tab of the phone layout is „Teren”. With both
   * cards hidden their element is hidden too, so it takes no room in the column.
   */
  mapHidden: boolean;
  /** Whether the layout is the phone one, which has no way to the large map (D-1100). */
  phone: boolean;
  /** Whether the end-of-run window stands over the screen, which closes the window of the large map. */
  covered: boolean;
  /** Where the card of the drawing of the map takes the word that the player has left the screen. */
  mapCard: Ref<MapCardHandle>;
};

/**
 * The goods of the world: one element of two cards (D-311, D-455), the backpack with the gear and the
 * drawing of the map. The line under the drawing gives the marked tile's numbers, hovered or tapped, else
 * the character's tile's.
 */
export function WorldGoods({
  state,
  hovered,
  onHover,
  onTap,
  packHidden,
  mapHidden,
  phone,
  covered,
  mapCard,
}: WorldGoodsProps) {
  const run = shownRun(state);
  if (run === null) return null;
  const trip = tripTexts(state);
  const solved = solvedRunText(state);
  const map = mapRun(state);
  const practice = map ? mapPracticeLine(map) : journeyScreenPracticeLine(run);
  const backpack = backpackBadges(run.character, suppressedHere(run));
  const gear = gearBadges(run.character, suppressedHere(run));
  return (
    <div className="world-goods" hidden={packHidden && mapHidden}>
      <section className="card world-pack" hidden={packHidden}>
        <h3 className="part-name">{backpack.heading}</h3>
        <ItemBadges badges={backpack.badges} />
        <h3 className="part-name">Wyposażenie</h3>
        {gear.length === 0 ? (
          <p className="gear-nothing">nic</p>
        ) : (
          <ItemBadges badges={gear} />
        )}
        {solved === null ? null : <p className="trip-result">{solved}</p>}
        {practice === null ? null : (
          <p className={practice.className}>{practice.text}</p>
        )}
        {trip.preview === null ? null : (
          <p className="trip-result">{trip.preview}</p>
        )}
      </section>
      <MapCard
        ref={mapCard}
        state={state}
        hovered={hovered}
        onHover={onHover}
        onTap={onTap}
        phone={phone}
        covered={covered}
        hidden={mapHidden}
      />
    </div>
  );
}
