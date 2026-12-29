/**
 * The functions that check a document read from outside the program: a saved game and an answer of
 * the server (D-213). Each returns a value or a mark of failure,
 * a type guard or `undefined`, and never throws; the caller answers a failure in its own way. The own
 * keys are read with `Reflect.ownKeys`, so an inherited key never counts and an own `__proto__` does.
 */

/** An object made by an object literal or JSON.parse: neither a list nor of another prototype. */
export function isPlainObject(value: unknown): value is object {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/** The value of an own data key; an inherited key, an accessor or no key gives undefined. */
export function ownData(
  object: object,
  key: string,
): { value: unknown } | undefined {
  const descriptor = Object.getOwnPropertyDescriptor(object, key);
  return descriptor && "value" in descriptor
    ? { value: descriptor.value as unknown }
    : undefined;
}

/** The value an own data key of any value holds; undefined where the value is no plain object. */
export function ownField(value: unknown, key: string): unknown {
  return isPlainObject(value) ? ownData(value, key)?.value : undefined;
}

/** Whether the object's own keys are exactly `keys`, no key besides them and none missing. */
export function hasExactKeys(object: object, keys: readonly string[]): boolean {
  const names = Reflect.ownKeys(object);
  return (
    names.length === keys.length && keys.every((key) => names.includes(key))
  );
}

/** A list with no hole and no key besides its indexes and its length; undefined for any other value. */
export function listWithoutHoles(value: unknown): unknown[] | undefined {
  if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype)
    return undefined;
  if (Reflect.ownKeys(value).length !== value.length + 1) return undefined;
  const items: unknown[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const slot = ownData(value, String(index));
    if (!slot) return undefined;
    items.push(slot.value);
  }
  return items;
}

/** The own keys of a plain object that are text; no key of any other value. */
export function textKeys(value: unknown): string[] {
  return isPlainObject(value)
    ? Reflect.ownKeys(value).filter((key) => typeof key === "string")
    : [];
}
