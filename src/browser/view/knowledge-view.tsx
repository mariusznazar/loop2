/**
 * The view of the screen Wiedza (D-416, D-534, D-531): the title „Wiedza” with one sentence of what the
 * screen holds, then the shared bar of four tabs with their counters and their dots, and under the bar
 * the content of the tab picked: the grid of a kind, or the skill trees for „Umiejętności”. The view
 * reads the game state and the counts the screen was seen with at its entering (D-531); it changes no
 * game state, and it shows no level of a character, no practice, no points and no „Kup” (D-416).
 *
 * The tab that stands at the entering is the first in which something new waits, else „Czynności”
 * (D-534). The counts seen, the tab picked and the trees that stand open are the view's own state, kept
 * through a change of tab and through a drawing again. The page reaches this view through the boundary
 * `createKnowledgeScreen` of `knowledge-screen.tsx`, which gives it the counts of the entering.
 *
 * The view is built behind one boundary, `createKnowledgeView`, as the other screens are: an element of
 * its own, a first render that is synchronous, `update(props)`, `focus()` and `dispose()`. Nothing runs
 * when the module is imported.
 */
import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { SkillId } from "../sim/data/skills.js";
import type { GameState, KnowledgeSeen } from "../sim/types.js";
import { ReactTabBar } from "./controls/react-tab-bar.js";
import type { Tab } from "./controls/react-tab-bar.js";
import { KnowledgeKindTab } from "./knowledge-kind-tab.js";
import {
  entryTab,
  knownTabs,
  type KnowledgeTabKind,
  type KnownTab,
} from "./knowledge-lines.js";
import { KnownTrees } from "./knowledge-trees.js";

/** What the page gives the view; every call of `update` gives it whole. */
export type KnowledgeViewProps = {
  /** The game state the view draws; its Understanding and its solved maps are read. */
  state: GameState;
};

export type KnowledgeViewOptions = {
  props: KnowledgeViewProps;
  /**
   * The counts the game held before the player's entering of the screen (D-531); where none is given,
   * the counts the state holds now, so that nothing counts as new.
   */
  seen?: KnowledgeSeen;
};

export type KnowledgeView = {
  /** The view with its element, for the page to place. */
  element: HTMLElement;
  /** Draws the view anew from what the page gives; the counts seen and the view's state are kept. */
  update(props: KnowledgeViewProps): void;
  /** Moves keyboard focus to the view, for the page to call when a change of screen opens it. */
  focus(): void;
  /** Unmounts the view and takes it out of the page. */
  dispose(): void;
};

/** The view: the title, the bar of tabs and the content of the tab picked. */
function KnowledgeScreenView({
  props,
  seen: initialSeen,
}: {
  props: KnowledgeViewProps;
  seen: KnowledgeSeen;
}) {
  const { understanding } = props.state;
  // The counts are those of the entering, kept for the whole visit; the tab and the open trees are the
  // view's own state, so a change of tab keeps both.
  const [seen] = useState<KnowledgeSeen>(initialSeen);
  const [chosen, setChosen] = useState<KnowledgeTabKind>(() =>
    entryTab(knownTabs(understanding, initialSeen)),
  );
  const [open, setOpen] = useState<readonly SkillId[]>([]);
  const tabs = knownTabs(understanding, seen);
  const freshTrees = (tabs.find((tab) => tab.kind === "trees")?.trees ?? [])
    .filter((tree) => tree.isNew)
    .map((tree) => tree.id);
  const current: KnownTab | undefined =
    tabs.find((tab) => tab.kind === chosen) ?? tabs[0];
  const bar: Tab<KnowledgeTabKind>[] = tabs.map((tab) => ({
    key: tab.kind,
    text: tab.name,
    counter: { text: tab.counter },
    fresh: tab.hasNew,
  }));
  const toggle = (id: SkillId) =>
    setOpen((now) =>
      now.includes(id) ? now.filter((each) => each !== id) : [...now, id],
    );
  return (
    <div className="knowledge-view">
      <h2 className="knowledge-heading">Wiedza</h2>
      <p className="knowledge-sentence">
        Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i
        umiejętności.
      </p>
      <ReactTabBar
        tabs={bar}
        chosen={current?.kind ?? "actions"}
        onPick={setChosen}
      />
      {current === undefined ? null : current.kind === "trees" ? (
        <KnownTrees
          understanding={understanding}
          open={open}
          onToggle={toggle}
          fresh={freshTrees}
        />
      ) : (
        <KnowledgeKindTab
          key={current.kind}
          tiles={current.things}
          solvedMaps={props.state.solvedMaps}
        />
      )}
    </div>
  );
}

/**
 * Builds the view in an element of its own, for the page to place. The render is synchronous, so the
 * view stands in the element when this returns. Each view is a new root: nothing it holds outlives
 * `dispose()`. The element takes focus when the page gives it and stands outside the keyboard's order
 * otherwise.
 */
export function createKnowledgeView(
  options: KnowledgeViewOptions,
): KnowledgeView {
  const element = document.createElement("div");
  element.className = "knowledge-view-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  const seen = options.seen ?? options.props.state.knowledgeSeen;
  let disposed = false;
  function draw(props: KnowledgeViewProps): void {
    flushSync(() => {
      root.render(<KnowledgeScreenView props={props} seen={seen} />);
    });
  }
  draw(options.props);
  return {
    element,
    update(props: KnowledgeViewProps): void {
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
