/**
 * What the content of a tab of Siedziba uses to close what it holds open (D-502): the closers the screen
 * calls at each change of tab and at each leaving, the context that carries them to the content, and the hook
 * with which a content registers its way to close. The screen (`headquarters.tsx`) makes the closers and
 * provides the context; a content such as the grid of the chest (`chest-grid.tsx`) takes the hook. Nothing
 * runs when the module is imported.
 */
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

/**
 * What the boundary gives the content of a tab to close what stands open: the closers registered with it
 * are called at each change of tab and at each leaving of Siedziba (D-502).
 */
export type TabClosers = {
  /** Registers `close`; the result takes it back. */
  add(close: () => void): () => void;
  /** Calls each registered closer. */
  closeAll(): void;
};

export function createTabClosers(): TabClosers {
  const closers = new Set<() => void>();
  return {
    add(close) {
      // A closer of its own for each registration, so that one function registered twice is taken back once.
      const entry = (): void => {
        close();
      };
      closers.add(entry);
      return () => {
        closers.delete(entry);
      };
    },
    closeAll() {
      for (const close of [...closers]) close();
    },
  };
}

export const TabClosersContext = createContext<TabClosers>(createTabClosers());

/**
 * Hands the boundary of Siedziba the way to close what the content of a tab holds open — a block over
 * the screen, an explanation, details — which it calls at each change of tab and at each leaving. The
 * latest `close` is the one called, so the content passes a function it draws anew.
 */
export function useClosesWithTab(close: () => void): void {
  const closers = useContext(TabClosersContext);
  const latest = useRef(close);
  useLayoutEffect(() => {
    latest.current = close;
  });
  useEffect(
    () =>
      closers.add(() => {
        latest.current();
      }),
    [closers],
  );
}
