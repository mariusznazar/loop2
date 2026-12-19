// The setting of the switch „Objaśnienia” in the header of the program (D-486), at its trust boundary: the one module that reads and writes
// it in the browser's lasting storage, under a key that anyone with the browser can write. The storage is
// a stand-in the case gives: one backed by a map, one that refuses its writes, one whose every call
// throws, and none. The key and the values written by hand below are the stored form of version 1 of
// the setting; a later change of that form raises its version, so these literals are the contract with
// what a browser already holds.
import assert from "node:assert/strict";
import { test } from "node:test";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { lastingStorageOf } from "../../dist/browser/view/judging-cache.js";

const KEY = "loop2-descriptions-1";

/** A storage backed by a map, which holds what is written into it. */
function mapStorage(initial = {}) {
  const held = new Map(Object.entries(initial));
  return {
    held,
    getItem: (key) => (held.has(key) ? held.get(key) : null),
    setItem: (key, value) => void held.set(key, String(value)),
  };
}

/** A storage that reads as a map does and refuses every write, as a full one does. */
function refusingStorage(initial = {}) {
  const storage = mapStorage(initial);
  return {
    ...storage,
    setItem() {
      throw new DOMException("the quota is exceeded", "QuotaExceededError");
    },
  };
}

/** A storage whose every call throws, as one a blocking browser gives. */
function brokenStorage() {
  const refuse = () => {
    throw new DOMException("the storage is refused", "SecurityError");
  };
  return { getItem: refuse, setItem: refuse };
}

// Catches a setting that starts off, or reads a missing value as off.
test("with nothing stored the switch stands on", () => {
  // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
  assert.equal(openDescriptionsSetting(mapStorage()).on(), true);
});

// Catches a setting that keeps a change for the open page alone, so a reload of the page forgets it, and
// one that stores the switch under another key or in another form than it reads.
test("a switch set off is read off by a setting opened anew on the same storage, and one set on again is read on", () => {
  // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
  // decision: D-532 "Besides the sources D-04 names, the browser view draws the game only from these memories, none of them in the game state or the save: for the mark beside the list „Program” and the number of a creature's record, the judgings and the record the browser remembers in its lasting storage for the signed-in account and the game (D-441); for the switch „Objaśnienia” in the header of the program, the legend of the colours of the rules and the descriptions under the cells of the pick, the setting of that switch, which the browser remembers in its lasting storage across reloads of the page (D-486)"
  const storage = mapStorage();
  openDescriptionsSetting(storage).set(false);
  assert.deepEqual([...storage.held], [[KEY, "off"]]);
  assert.equal(openDescriptionsSetting(storage).on(), false);
  openDescriptionsSetting(storage).set(true);
  assert.deepEqual([...storage.held], [[KEY, "on"]]);
  assert.equal(openDescriptionsSetting(storage).on(), true);
});

// Catches a reading that takes a value it did not write for off — another case, spaces around it, a
// word of the same sense, a JSON form, a very long text — as off, and one that throws on such a value.
test("a stored value that is not the one written for off reads as on and throws nothing", () => {
  // invariant: descriptions-setting-reading
  const values = [
    "",
    "OFF",
    "Off",
    " off",
    "off ",
    "off\n",
    "false",
    "0",
    "null",
    '"off"',
    "{}",
    "of",
    "offf",
    "on",
    "x".repeat(1_000_000),
  ];
  for (const value of values) {
    const storage = mapStorage({ [KEY]: value });
    const setting = openDescriptionsSetting(storage);
    assert.equal(setting.on(), true, JSON.stringify(value.slice(0, 20)));
    assert.equal(storage.held.get(KEY), value, "the stored value stays");
  }
});

// Catches a reading that takes a value under another key, such as one of a later version of the form,
// and a storage that answers with no text.
test("a value under another key, and a storage that answers with no text, read as on", () => {
  // invariant: descriptions-setting-reading
  assert.equal(
    openDescriptionsSetting(mapStorage({ "loop2-descriptions-2": "off" })).on(),
    true,
  );
  for (const answer of [0, false, {}, ["off"], undefined]) {
    const storage = { getItem: () => answer, setItem: () => undefined };
    assert.equal(openDescriptionsSetting(storage).on(), true, String(answer));
  }
});

// Catches an exception of a storage that blocks every call reaching the page, and a switch that cannot
// change while the storage refuses it.
test("a storage whose every call throws opens on, takes a change for the open page, and throws nothing", () => {
  // invariant: descriptions-setting-reading
  const setting = openDescriptionsSetting(brokenStorage());
  assert.equal(setting.on(), true);
  setting.set(false);
  assert.equal(setting.on(), false);
  setting.set(true);
  assert.equal(setting.on(), true);
});

// Catches a refused write that throws out of the switch or leaves the switch where it stood.
test("a write the storage refuses leaves the change for the open page and the stored value as it was, and throws nothing", () => {
  // invariant: descriptions-setting-reading
  const storage = refusingStorage({ [KEY]: "on" });
  const setting = openDescriptionsSetting(storage);
  setting.set(false);
  assert.equal(setting.on(), false);
  assert.equal(storage.held.get(KEY), "on");
});

// Catches a setting that needs a storage to work at all.
test("no storage at all keeps the switch for the open page alone, on at the start", () => {
  // invariant: descriptions-setting-reading
  const setting = openDescriptionsSetting(null);
  assert.equal(setting.on(), true);
  setting.set(false);
  assert.equal(setting.on(), false);
  assert.equal(openDescriptionsSetting(null).on(), true);
});

// Catches a window whose storage the browser blocks reaching the setting as an exception.
test("a window whose storage throws at the reach gives no storage, and the switch stands on", () => {
  // invariant: descriptions-setting-reading
  const blocking = {
    get localStorage() {
      throw new DOMException("the storage is refused", "SecurityError");
    },
  };
  const setting = openDescriptionsSetting(lastingStorageOf(blocking));
  assert.equal(setting.on(), true);
  setting.set(false);
  assert.equal(setting.on(), false);
});

// Catches a change that the panels are not told of, a change to the same value that redraws them, and a
// listener that stays after it stopped.
test("a change tells each listener once, the same value tells none, and a stopped listener hears no more", () => {
  const setting = openDescriptionsSetting(mapStorage());
  const heard = [];
  const stop = setting.subscribe(() => heard.push(setting.on()));
  setting.set(true);
  assert.deepEqual(heard, []);
  setting.set(false);
  assert.deepEqual(heard, [false]);
  stop();
  setting.set(true);
  assert.deepEqual(heard, [false]);
});
