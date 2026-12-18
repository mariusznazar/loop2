/**
 * The setting of the switch „Objaśnienia” in the header of the program (D-486): one memory of the page
 * that both program panels read and change, kept in the browser's lasting storage so that it lasts
 * across reloads of the page. The key keeps the name of the switch's old form, „Opisy”, so that a
 * player who turned it off keeps it off. The stored value is data from outside the code, which anyone with
 * the browser can write, so the setting reads off only the one value it writes for off: every other
 * value, none, and a storage that refuses or throws read as on, the default, and no call of the storage
 * throws out of the setting. A write the storage refuses leaves the setting for the open page. The page
 * gives it the storage (`lastingStorageOf` of `judging-cache.ts`) or none; the setting reaches no window
 * itself. Nothing runs when the module is imported.
 */

/** The part of the browser's `Storage` the setting uses. */
export interface SettingStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** The key of the setting in the lasting storage, one for the browser, naming the version of its form. */
export const DESCRIPTIONS_KEY = "loop2-descriptions-1";

/** The value the setting writes for off; every other value under its key reads as on. */
const OFF = "off";

/** The value the setting writes for on. */
const ON = "on";

/** The setting of the switch „Objaśnienia”, read by both program panels through `useSyncExternalStore`. */
export type DescriptionsSetting = {
  /** Whether the switch stands on, so that the cells of a pick show their descriptions; a stable value until a change. */
  on: () => boolean;
  /** Calls `listener` after each change; returns the way to stop. */
  subscribe: (listener: () => void) => () => void;
  /** Turns the switch on or off, for the open page and, where the storage takes it, for the next one. */
  set: (on: boolean) => void;
};

/** Whether the stored value reads as on: it does unless it is the value written for off. */
function storedOn(storage: SettingStorage | null): boolean {
  if (storage === null) return true;
  try {
    return storage.getItem(DESCRIPTIONS_KEY) !== OFF;
  } catch {
    return true;
  }
}

function writeTo(storage: SettingStorage | null, on: boolean): void {
  if (storage === null) return;
  try {
    storage.setItem(DESCRIPTIONS_KEY, on ? ON : OFF);
  } catch {
    // The setting stays for the open page; a later write may be taken again.
  }
}

/** Opens the setting over the lasting storage the page gives, or none, reading what it holds now. */
export function openDescriptionsSetting(
  storage: SettingStorage | null,
): DescriptionsSetting {
  let current = storedOn(storage);
  const listeners = new Set<() => void>();
  return {
    on: () => current,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(on) {
      writeTo(storage, on);
      if (on === current) return;
      current = on;
      for (const listener of [...listeners]) listener();
    },
  };
}
