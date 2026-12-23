/** Read nested string at dot path, e.g. "hero.titleLine1" */
export function getStringAtPath(obj: unknown, path: string): string | undefined {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : undefined;
}

/** English text → translated text. Anything missing falls back to the English. */
export type Strings = Record<string, string>;
export type Tx = (text: string) => string;

/** "HOW WE WORK" → "How we work". Text that is not all capitals (German nouns, for example) is left as it is. */
export const sentenceCase = (text: string) =>
  text === text.toUpperCase() ? (text.charAt(0) + text.slice(1).toLowerCase()).replace(/^Ai\b/, "AI") : text;

/** Translates every string inside a value, keeping its shape. */
export function translateDeep<V>(value: V, tx: Tx): V {
  if (typeof value === "string") return tx(value) as V;
  if (Array.isArray(value)) return value.map((item) => translateDeep(item, tx)) as V;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateDeep(item, tx)])) as V;
  }
  return value;
}
