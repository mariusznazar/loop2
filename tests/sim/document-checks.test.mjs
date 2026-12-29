// The shared checking functions of a document that comes from outside the program: a saved game, an
// answer of the server. Each returns a value or a mark of failure and never throws; every expected
// value is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  hasExactKeys,
  isPlainObject,
  listWithoutHoles,
  ownData,
  ownField,
  textKeys,
} from "../../dist/browser/sim/document-checks.js";

class Point {
  constructor() {
    this.x = 1;
  }
}

class Items extends Array {}

/** An object whose own key `__proto__` is set, as `JSON.parse` makes one. */
function withOwnProto(text) {
  return JSON.parse(text);
}

// invariant: saved-game-reader
test("isPlainObject admits an object literal and an object with no prototype", () => {
  assert.equal(isPlainObject({}), true);
  assert.equal(isPlainObject({ a: 1 }), true);
  assert.equal(isPlainObject(Object.create(null)), true);
  assert.equal(isPlainObject(JSON.parse('{"a":[1]}')), true);
});

// invariant: saved-game-reader
test("isPlainObject refuses values of other prototypes and values that are no object", () => {
  assert.equal(isPlainObject([]), false);
  assert.equal(isPlainObject(new Point()), false);
  assert.equal(isPlainObject(new Map()), false);
  assert.equal(isPlainObject(new Date(0)), false);
  assert.equal(isPlainObject(Object.create({ a: 1 })), false);
  assert.equal(
    isPlainObject(() => 1),
    false,
  );
  assert.equal(isPlainObject(null), false);
  assert.equal(isPlainObject(undefined), false);
  assert.equal(isPlainObject("text"), false);
  assert.equal(isPlainObject(5), false);
  assert.equal(isPlainObject(true), false);
});

// invariant: saved-game-reader
test("ownData gives the value of an own data key, also one whose value is undefined", () => {
  assert.deepEqual(ownData({ a: 1 }, "a"), { value: 1 });
  assert.deepEqual(ownData({ a: null }, "a"), { value: null });
  assert.deepEqual(ownData({ a: undefined }, "a"), { value: undefined });
  assert.deepEqual(ownData([7, 8], "1"), { value: 8 });
});

// invariant: saved-game-reader
test("ownData gives no value for a missing key, an inherited key or an accessor", () => {
  assert.equal(ownData({}, "a"), undefined);
  assert.equal(ownData({}, "toString"), undefined);
  assert.equal(ownData(Object.create({ a: 1 }), "a"), undefined);
  const accessor = {};
  Object.defineProperty(accessor, "a", { get: () => 1, enumerable: true });
  assert.equal(ownData(accessor, "a"), undefined);
  assert.equal(ownData(Object.create(null), "a"), undefined);
});

// invariant: saved-game-reader
test("ownData does not take the inherited __proto__ for a key, and takes an own __proto__", () => {
  assert.equal(ownData({}, "__proto__"), undefined);
  assert.deepEqual(ownData(withOwnProto('{"__proto__": 5}'), "__proto__"), {
    value: 5,
  });
});

// invariant: saved-game-reader
test("hasExactKeys admits the same own keys in any order", () => {
  assert.equal(hasExactKeys({}, []), true);
  assert.equal(hasExactKeys({ a: 1, b: 2 }, ["a", "b"]), true);
  assert.equal(hasExactKeys({ b: 2, a: 1 }, ["a", "b"]), true);
});

// invariant: saved-game-reader
test("hasExactKeys refuses a missing key and a key besides the others", () => {
  assert.equal(hasExactKeys({ a: 1 }, ["a", "b"]), false);
  assert.equal(hasExactKeys({ a: 1, b: 2 }, ["a"]), false);
  assert.equal(hasExactKeys({ a: 1, c: 2 }, ["a", "b"]), false);
  assert.equal(hasExactKeys({ a: 1 }, []), false);
});

// invariant: saved-game-reader
test("hasExactKeys never counts an inherited key as present", () => {
  assert.equal(hasExactKeys(Object.create({ a: 1 }), ["a"]), false);
  assert.equal(hasExactKeys({ b: 1 }, ["b", "toString"]), false);
  assert.equal(hasExactKeys({}, ["__proto__"]), false);
});

// invariant: saved-game-reader
test("hasExactKeys counts an own __proto__ as a key", () => {
  const document = withOwnProto('{"a": 1, "__proto__": 2}');
  assert.equal(hasExactKeys(document, ["a", "__proto__"]), true);
  assert.equal(hasExactKeys(document, ["a"]), false);
});

// invariant: saved-game-reader
test("hasExactKeys counts a key that is no text and a key that is not enumerable", () => {
  const symbol = { a: 1, [Symbol("s")]: 2 };
  assert.equal(hasExactKeys(symbol, ["a"]), false);
  const hidden = { a: 1 };
  Object.defineProperty(hidden, "b", { value: 2, enumerable: false });
  assert.equal(hasExactKeys(hidden, ["a"]), false);
  assert.equal(hasExactKeys(hidden, ["a", "b"]), true);
});

// invariant: saved-game-reader
test("listWithoutHoles gives a fresh list of the items of a plain list", () => {
  const original = [1, "two", null];
  const read = listWithoutHoles(original);
  assert.deepEqual(read, [1, "two", null]);
  assert.notEqual(read, original);
  assert.deepEqual(listWithoutHoles([]), []);
  assert.deepEqual(listWithoutHoles([undefined]), [undefined]);
});

// invariant: saved-game-reader
test("listWithoutHoles refuses a hole, whether it stands in the middle, at the end or alone", () => {
  const middle = [1, 2, 3];
  delete middle[1];
  assert.equal(listWithoutHoles(middle), undefined);
  assert.equal(listWithoutHoles(new Array(2)), undefined);
  const grown = [1];
  grown.length = 2;
  assert.equal(listWithoutHoles(grown), undefined);
});

// invariant: saved-game-reader
test("listWithoutHoles refuses a list with a key besides its indexes", () => {
  const named = [1];
  named.extra = true;
  assert.equal(listWithoutHoles(named), undefined);
  const symbol = [1];
  symbol[Symbol("s")] = 1;
  assert.equal(listWithoutHoles(symbol), undefined);
});

// invariant: saved-game-reader
test("listWithoutHoles refuses an item that is an accessor", () => {
  const accessor = [0];
  Object.defineProperty(accessor, "0", { get: () => 1, enumerable: true });
  assert.equal(listWithoutHoles(accessor), undefined);
});

// invariant: saved-game-reader
test("listWithoutHoles refuses values of other prototypes and values that are no list", () => {
  assert.equal(listWithoutHoles(new Items(1, 2)), undefined);
  assert.equal(listWithoutHoles(Object.setPrototypeOf([1], null)), undefined);
  assert.equal(listWithoutHoles({ 0: 1, length: 1 }), undefined);
  assert.equal(listWithoutHoles(new Uint8Array(2)), undefined);
  assert.equal(listWithoutHoles("ab"), undefined);
  assert.equal(listWithoutHoles(null), undefined);
  assert.equal(listWithoutHoles(undefined), undefined);
  assert.equal(listWithoutHoles(new Set([1])), undefined);
});

// invariant: saved-game-reader
test("ownField gives the value of an own data key of a plain object, and undefined for every other", () => {
  assert.equal(ownField({ a: 1 }, "a"), 1);
  assert.equal(ownField({}, "toString"), undefined);
  assert.equal(ownField(Object.create({ a: 1 }), "a"), undefined);
  assert.equal(ownField([7], "0"), undefined);
  assert.equal(ownField(null, "a"), undefined);
  assert.equal(ownField("text", "length"), undefined);
});

// invariant: saved-game-reader
test("textKeys gives the own text keys of a plain object and none of any other value", () => {
  const object = { a: 1, [Symbol("b")]: 2 };
  assert.deepEqual(textKeys(object), ["a"]);
  assert.deepEqual(textKeys(withOwnProto('{"__proto__": 1}')), ["__proto__"]);
  for (const other of [null, 5, "ab", [1], new Point()])
    assert.deepEqual(textKeys(other), []);
});
