/**
 * The page of a journey (D-281, D-1470; `#/mapy/podroz`): under „← Mapy” the picture of the three lands with
 * its title, the section „Krainy” and the card „Wyślij w podróż”, and in the phone layout the bar at the
 * bottom. The page holds it behind one boundary, `createJourneyPage` (D-36): an element of its own for the
 * page to place, a first render that is synchronous, `update(props)` and `dispose()`. Nothing runs when the
 * module is imported.
 */
import { useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { JOURNEY_LANDS, LANDS, landTemperatures } from "../sim/data/lands.js";
import type { CharacterId, GameState, ProgramId } from "../sim/types.js";
import { useCardPick, useViewer, type ViewerMemory } from "./card-pick.js";
import { JourneyCard, JourneyPhoneBar } from "./journey-card.js";
import { LandsPicture } from "./journey-strip.js";
import { opponentsText } from "./journey-words.js";
import { screenAddress } from "./screen-address.js";

export type JourneyPageProps = {
  /** The game state the page draws. */
  state: GameState;
  /** The real moment of the clock's last reading, at which the resurrection of a tile is read. */
  nowMs: number;
};

export type JourneyPageControls = {
  /** The player picks the program of the picked character's list. */
  pick(characterId: CharacterId, programId: ProgramId): void;
  /** The player sets the picked character off. */
  setOff(characterId: CharacterId, programId: ProgramId): void;
};

/** „Krainy”: a line of each land with its temperatures and what it gives. */
function Lands() {
  return (
    <section className="card journey-page-lands">
      <h3 className="section-heading">Krainy</h3>
      <ul>
        {JOURNEY_LANDS.map((land) => {
          const opponents = opponentsText(land);
          return (
            <li key={land}>
              <p>
                <strong>{LANDS[land].name}</strong>
                {` — ${landTemperatures(land)}, ${LANDS[land].gives}`}
              </p>
              {opponents === null ? null : (
                <p className="journey-page-opponents">{opponents}</p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="journey-page-distance">
        Im dalej od obozu, tym przeciwnicy są silniejsi i napadają częściej.
      </p>
    </section>
  );
}

function JourneyPageView({
  state,
  nowMs,
  controls,
  viewer,
}: JourneyPageProps & {
  controls: JourneyPageControls;
  viewer: ViewerMemory;
}) {
  const [picked, setPick] = useCardPick(
    state,
    useViewer(viewer, state),
    "journey",
  );
  // The page opens at the top of the window, wherever the screen before it stood.
  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
  }, []);
  const card = {
    state,
    picked,
    onSetOff: (characterId: CharacterId, programId: ProgramId) =>
      controls.setOff(characterId, programId),
  };
  return (
    <>
      <div className="screen journey-page-screen card-stack">
        <a className="maps-back" href={screenAddress({ kind: "maps" })}>
          ← Mapy
        </a>
        <div className="journey-page card-stack">
          <LandsPicture>
            <div className="journey-lands-labels">
              <h2 className="map-page-name">Podróż</h2>
              <p className="map-page-region">
                Świat bez końca, za każdym razem nowy
              </p>
            </div>
          </LandsPicture>
          <div className="map-page-columns card-stack">
            <div className="map-page-main card-stack">
              <Lands />
            </div>
            <div className="map-page-side">
              <JourneyCard
                {...card}
                nowMs={nowMs}
                onPickCharacter={setPick}
                onPickProgram={(characterId, programId) =>
                  controls.pick(characterId, programId)
                }
              />
            </div>
          </div>
        </div>
      </div>
      <JourneyPhoneBar {...card} />
    </>
  );
}

/**
 * Builds the page in an element of its own, for the page to place. The render is synchronous. The element
 * takes focus when the page gives it and stands outside the keyboard's order otherwise.
 */
export function createJourneyPage(options: {
  controls: JourneyPageControls;
  viewer: ViewerMemory;
  props: JourneyPageProps;
}) {
  const element = document.createElement("div");
  element.className = "journey-page-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  let disposed = false;
  function update(props: JourneyPageProps): void {
    if (disposed) return;
    flushSync(() => {
      root.render(
        <JourneyPageView
          {...props}
          controls={options.controls}
          viewer={options.viewer}
        />,
      );
    });
  }
  update(options.props);
  return {
    element,
    update,
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
