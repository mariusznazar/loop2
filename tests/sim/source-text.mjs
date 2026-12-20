// The one cutting of TypeScript and JavaScript source text for the Node tests that scan names:
// `tests/sim/rules.test.mjs`, `tests/sim/simulation-randomness.test.mjs` and
// `tests/sim/content-identifiers.test.mjs` take their cut from here, each the view it needs. It is
// a splitter written for those scans only, not a parser: it tells a regular expression from a
// division by the last token before the `/`. It is no test file.

const REGEX_AFTER = new Set("(,=:[!&|?{};+-*%<>~^".split(""));
const REGEX_AFTER_WORDS = new Set([
  "return",
  "typeof",
  "case",
  "do",
  "else",
  "in",
  "of",
  "new",
  "delete",
  "void",
  "throw",
  "yield",
  "await",
  "instanceof",
]);

/**
 * Splits source text into code and literal texts: comments are dropped; each string literal and
 * each piece of template text is replaced in the code by a marker `@S<n>@`, n indexing `strings` and
 * `kinds`;
 * a regular expression is replaced by ` /re/ `. Template substitutions stay code. `plain` is the
 * text with each comment replaced by a space and everything else as written.
 */
export function splitSource(text) {
  let code = "";
  let plain = "";
  const strings = [];
  const kinds = []; // per string: "string" or "template"
  const templates = []; // per open template substitution: its depth of nested braces
  let i = 0;
  const n = text.length;

  const mark = (value, kind) => {
    strings.push(value);
    kinds.push(kind);
    return `@S${strings.length - 1}@`;
  };
  // Reads template text from `start` (after ` or }); returns [index after it, substitution opened].
  const readTemplate = (start) => {
    let j = start;
    let part = "";
    while (j < n) {
      const c = text[j];
      if (c === "\\") {
        part += text.slice(j, j + 2);
        j += 2;
        continue;
      }
      if (c === "`") {
        code += mark(part, "template");
        return [j + 1, false];
      }
      if (c === "$" && text[j + 1] === "{") {
        code += mark(part, "template");
        return [j + 2, true];
      }
      part += c;
      j += 1;
    }
    code += mark(part, "template");
    return [n, false];
  };

  while (i < n) {
    const c = text[i];
    if (text.startsWith("//", i)) {
      const j = text.indexOf("\n", i);
      i = j < 0 ? n : j;
      plain += " ";
      continue;
    }
    if (text.startsWith("/*", i)) {
      const j = text.indexOf("*/", i + 2);
      i = j < 0 ? n : j + 2;
      code += " ";
      plain += " ";
      continue;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      let part = "";
      while (j < n && text[j] !== c && text[j] !== "\n") {
        if (text[j] === "\\") {
          part += text[j + 1] ?? "";
          j += 2;
          continue;
        }
        part += text[j];
        j += 1;
      }
      code += mark(part, "string");
      plain += text.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (c === "`") {
      const [next, opened] = readTemplate(i + 1);
      plain += text.slice(i, next);
      i = next;
      if (opened) templates.push(0);
      continue;
    }
    if (c === "}" && templates.length > 0) {
      if (templates.at(-1) === 0) {
        templates.pop();
        const [next, opened] = readTemplate(i + 1);
        plain += text.slice(i, next);
        i = next;
        if (opened) templates.push(0);
        continue;
      }
      templates[templates.length - 1] -= 1;
    }
    if (c === "{" && templates.length > 0) templates[templates.length - 1] += 1;
    if (c === "/") {
      const before = code.trimEnd();
      const word = /([A-Za-z_$][\w$]*)$/.exec(before);
      if (
        !before ||
        REGEX_AFTER.has(before.at(-1)) ||
        (word && REGEX_AFTER_WORDS.has(word[1]))
      ) {
        let j = i + 1;
        let inClass = false;
        while (j < n && text[j] !== "\n") {
          if (text[j] === "\\") {
            j += 2;
            continue;
          }
          if (text[j] === "[") inClass = true;
          else if (text[j] === "]") inClass = false;
          else if (text[j] === "/" && !inClass) break;
          j += 1;
        }
        j += 1;
        while (j < n && /\w/.test(text[j])) j += 1;
        code += " /re/ ";
        plain += text.slice(i, j);
        i = j;
        continue;
      }
    }
    code += c;
    plain += c;
    i += 1;
  }
  return { code, strings, kinds, plain };
}
