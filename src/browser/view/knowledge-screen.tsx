/**
 * The screen Wiedza (D-416, D-281, D-282; `#/wiedza`): under its heading two areas of their own, on
 * the left the Understanding, the actions, items and creatures the player has discovered in three
 * groups, each in the order of discovery with the newest last and each with its description under its
 * name, an item and the campfire with where they come from and their base values too, and on the right the skill trees the
 * player knows, in the order of the data, each a folded row across the area that a click anywhere
 * on it opens to its branches with their descriptions, the price of every rank and, for a branch
 * whose data give a number, the line of its steps. The screen shows what the player knows and
 * changes nothing: it has no level of a character, no progress, no „Kup” and no act of the game (D-200). A group
 * with no thing stands nowhere, and the right area stands only once a tree is known (D-199).
 *
 * The page holds the screen behind one boundary, `createKnowledgeScreen` (D-36), as it holds the
 * screen Mapy: an element of its own for the page to place, a first render that is synchronous,
 * `update(props)`, `focus()` and `dispose()`. The page calls them from an event handler or the
 * continuation of an answer, never from render or an effect. Which trees stand open is the screen's
 * own state, in the component: every entering of the screen builds it anew, so each entering starts
 * with the trees folded. Nothing runs when the module is imported.
 *
 * Classes the style rules read (`src/browser/knowledge-screen.css`): `knowledge-screen-host` the element of the
 * screen; `knowledge-screen` its root, over `knowledge-heading` and `knowledge-areas` (beside
 * `screen`); `knowledge-understanding` and `knowledge-skills` the two areas, each a `card` with a
 * `knowledge-area-head` holding `knowledge-area-name`, a `section-heading`, and
 * `knowledge-area-count`; `knowledge-group` a group, with `knowledge-group-name`, a `group-heading`
 * whose count is its `group-heading-count`, and `knowledge-things`, whose `knowledge-thing` holds an
 * `icon-mask` and `knowledge-thing-words` — `knowledge-thing-name`, `knowledge-thing-description` and,
 * for an item and the campfire, a `knowledge-thing-fact` for each line of where it comes from and one
 * for its base values; the trees on the right are drawn by `KnownTrees` from `knowledge-trees.tsx`,
 * whose classes (`knowledge-trees`, `knowledge-tree`, `knowledge-branch` and the rest) are listed there.
 */
import { useState } from "react";
import type { CSSProperties } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { SkillId } from "../sim/data/skills.js";
import type { GameState, KnowledgeSeen } from "../sim/types.js";
import { KnownTrees } from "./knowledge-trees.js";
import {
  knownGroups,
  knownThingCount,
  knownTrees,
  thingsCounter,
  treesCounter,
  type KnownThing,
} from "./knowledge-lines.js";

/** What the page gives the screen; every call of `update` gives it whole. */
export type KnowledgeScreenProps = {
  /** The game state the screen draws; only its Understanding is read. */
  state: GameState;
};

export type KnowledgeScreenOptions = {
  props: KnowledgeScreenProps;
  /**
   * The counts the game held before the player's entering of the screen (D-531); where none is
   * given, the counts the state holds now, so that nothing counts as new.
   */
  seen?: KnowledgeSeen;
};

export type KnowledgeScreen = {
  /** The screen with its element, for the page to place. */
  element: HTMLElement;
  /** The counts the screen was given at its entering, kept for the whole visit (D-531). */
  seen: KnowledgeSeen;
  /** Draws the screen anew from what the page gives. */
  update(props: KnowledgeScreenProps): void;
  /** Moves keyboard focus to the screen, for the page to call when a change of screen opens it. */
  focus(): void;
  /** Unmounts the screen and takes it out of the page. */
  dispose(): void;
};

/** The screen: the Understanding on the left, the known skill trees on the right. */
function KnowledgeView({ props }: { props: KnowledgeScreenProps }) {
  const { understanding } = props.state;
  // The trees stand open or folded by the player's clicks in this screen alone; none is open when
  // the screen is built.
  const [open, setOpen] = useState<readonly SkillId[]>([]);
  const groups = knownGroups(understanding);
  const trees = knownTrees(understanding);
  const toggle = (id: SkillId) =>
    setOpen((now) =>
      now.includes(id) ? now.filter((each) => each !== id) : [...now, id],
    );
  return (
    <div className="knowledge-screen">
      <h2 className="knowledge-heading">Wiedza</h2>
      <div className="screen knowledge-areas card-stack">
        <section className="screen-area card knowledge-understanding">
          <div className="knowledge-area-head">
            <h3 className="knowledge-area-name section-heading">Zrozumienie</h3>
            <span className="knowledge-area-count">
              {thingsCounter(knownThingCount(understanding))}
            </span>
          </div>
          {groups.map((group) => (
            <section key={group.name} className="knowledge-group">
              <h4 className="knowledge-group-name group-heading">
                {group.name}
                <span className="group-heading-count">{` · ${group.things.length}`}</span>
              </h4>
              <ul className="knowledge-things">
                {group.things.map((thing) => (
                  <li key={thing.key} className="knowledge-thing">
                    <span
                      className="icon-mask"
                      aria-hidden="true"
                      style={
                        {
                          "--icon": `url("/icons/${thing.icon}.svg")`,
                        } as CSSProperties
                      }
                    />
                    <ThingWords thing={thing} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
        {trees.length === 0 ? null : (
          <section className="screen-area card knowledge-skills">
            <div className="knowledge-area-head">
              <h3 className="knowledge-area-name section-heading">
                Umiejętności
              </h3>
              <span className="knowledge-area-count">
                {treesCounter(trees.length)}
              </span>
            </div>
            <KnownTrees
              understanding={understanding}
              open={open}
              onToggle={toggle}
            />
          </section>
        )}
      </div>
    </div>
  );
}

/**
 * The words of a thing beside its icon: its name and, always under it, its description from the data,
 * and for an item and the campfire the lines of where it comes from and of its base values (D-416).
 */
function ThingWords({ thing }: { thing: KnownThing }) {
  return (
    <div className="knowledge-thing-words">
      <span className="knowledge-thing-name">{thing.name}</span>
      <span className="knowledge-thing-description">{thing.description}</span>
      {thing.origins.map((line) => (
        <span key={line} className="knowledge-thing-fact">
          {line}
        </span>
      ))}
      {thing.values === null ? null : (
        <span className="knowledge-thing-fact">{thing.values}</span>
      )}
    </div>
  );
}

/**
 * Builds the screen in an element of its own, for the page to place. The render is synchronous, so
 * the screen stands in the element when this returns. Each screen is a new root: nothing it holds
 * outlives `dispose()`. The element takes focus when the page gives it, as the screen a change of
 * screen opens, and stands outside the keyboard's order otherwise.
 */
export function createKnowledgeScreen(
  options: KnowledgeScreenOptions,
): KnowledgeScreen {
  const element = document.createElement("div");
  element.className = "knowledge-screen-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  let disposed = false;
  function draw(props: KnowledgeScreenProps): void {
    flushSync(() => {
      root.render(<KnowledgeView props={props} />);
    });
  }
  draw(options.props);
  const seen = options.seen ?? options.props.state.knowledgeSeen;
  return {
    element,
    seen,
    update(props: KnowledgeScreenProps): void {
      if (!disposed) draw(props);
    },
    focus(): void {
      element.focus();
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
