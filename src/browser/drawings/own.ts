/** The record's own value under the key, never one a plain object inherits. Nothing runs when imported. */
export const own = <Value>(
  record: Readonly<Record<string, Value>>,
  key: string,
): Value | undefined => (Object.hasOwn(record, key) ? record[key] : undefined);
