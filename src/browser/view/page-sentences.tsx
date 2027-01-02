/**
 * The page's sentences (D-286, D-261, D-96): the one sentence of the page that stands in the login
 * card or above the first screen of the game, and the sentences of a loss — the notice of a carried
 * game, that of what a reset of a part lost and the sentence of a discarded saved game state — which
 * stand until the player closes them.
 * `PageSentence` is the one component of such a sentence, which the card draws in its own root and
 * the row of sentences draws in this one.
 *
 * Like the menu bar, the row is a root of React of its own behind one boundary,
 * `createPageSentences` (D-407, D-36): an element for the page to place, a first render that is
 * synchronous, `update(sentences)` that renders synchronously, and `dispose()`. The page calls the
 * factory and `update` from an event handler or the continuation of an answer, never from render or
 * an effect. The page holds which sentences stand and when they leave: the row only draws the list
 * it is given and tells the page which sentence the player closed. Nothing runs when the module is
 * imported.
 */
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ReactButton } from "./controls/react-button.js";
import type { ConfirmationNotice } from "./email-confirmation.js";

/** The sentence of a saved game state that did not load, standing once above the new game (D-96). */
export type RefusedLoad = {
  readonly text: string;
  readonly role: "refused-load";
};

/**
 * The notice above a game that began from a saved state or from a reset: a carried game (D-96), what a
 * reset of a part lost (D-546), or the game that began anew after „Zacznij od nowa” (D-661). Its
 * sentences in order, one notice with one button.
 */
export type StartNotice = {
  readonly sentences: readonly string[];
  readonly role: "started";
};

/** A sentence that says what the player has lost or has to fix, which stands until closed (D-286). */
export type LossSentence = RefusedLoad | StartNotice;

/** One sentence of the page: the result of a confirmation in its role, or a sentence of a loss. */
export type PageSentenceValue = ConfirmationNotice | LossSentence;

export function standsUntilClosed(
  sentence: PageSentenceValue,
): sentence is LossSentence {
  return sentence.role === "refused-load" || sentence.role === "started";
}

/**
 * One sentence of the page. A result in `positive` stands as a status and one in `warning` as an
 * alert, each with the class `confirmation-notice` and its role's class; a sentence of a loss stands
 * as an alert in `page-notice` (D-39) with its button „Zamknij” under it, where `onClose` is given.
 */
export function PageSentence({
  notice,
  onClose,
}: {
  notice: PageSentenceValue;
  onClose?: () => void;
}) {
  if (standsUntilClosed(notice))
    return (
      <div className="page-loss">
        {notice.role === "started" ? (
          <div className="page-notice" role="alert">
            {notice.sentences.map((sentence) => (
              <p key={sentence} className="page-notice-sentence">
                {sentence}
              </p>
            ))}
          </div>
        ) : (
          <p className="page-notice" role="alert">
            {notice.text}
          </p>
        )}
        {onClose && <ReactButton text="Zamknij" onClick={onClose} />}
      </div>
    );
  return (
    <p
      className={`confirmation-notice ${notice.role}`}
      role={notice.role === "warning" ? "alert" : "status"}
    >
      {notice.text}
    </p>
  );
}

export type PageSentencesOptions = {
  /** The sentences that stand now, in the order they stand; none draws nothing. */
  sentences: readonly PageSentenceValue[];
  /** The „Zamknij” of a sentence of a loss, which the page takes away. */
  onClose: (sentence: PageSentenceValue) => void;
};

export type PageSentences = {
  /** The host of the row, a block that holds the sentences and is empty where there are none. */
  element: HTMLElement;
  /** Draws the row anew from the list the page gives. */
  update(sentences: readonly PageSentenceValue[]): void;
  /** Unmounts the row and takes its host out of the page. */
  dispose(): void;
};

/** The row: each sentence in the order given. */
function SentencesView({ sentences, onClose }: PageSentencesOptions) {
  return (
    <>
      {sentences.map((notice) => (
        // A role stands once, so a sentence keeps its button when an earlier one leaves.
        <PageSentence
          key={notice.role}
          notice={notice}
          onClose={() => onClose(notice)}
        />
      ))}
    </>
  );
}

/**
 * Builds the row in an element of its own, for the page to place. The render is synchronous, so the
 * sentences stand in the element when this returns.
 */
export function createPageSentences(
  options: PageSentencesOptions,
): PageSentences {
  const element = document.createElement("div");
  element.className = "page-sentences";
  const root = createRoot(element);
  let disposed = false;
  function draw(sentences: readonly PageSentenceValue[]): void {
    flushSync(() => {
      root.render(
        <SentencesView sentences={sentences} onClose={options.onClose} />,
      );
    });
  }
  draw(options.sentences);
  return {
    element,
    update(sentences: readonly PageSentenceValue[]): void {
      if (!disposed) draw(sentences);
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
