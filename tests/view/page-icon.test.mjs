// The icon of the game's page, as the build writes the page to dist/public/index.html. A page that names
// no icon makes the browser ask the server for /favicon.ico, which the game does not have, and the 404 of
// that request stands in the console at every opening of the page. The page names an icon of its own at a
// data address, which the browser takes with no request.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const PAGE = new URL("../../dist/public/index.html", import.meta.url);

/** The `<link>` tags of the page's head whose `rel` names an icon. */
function iconLinks(html) {
  return (html.match(/<link\b[^>]*>/g) ?? []).filter((tag) =>
    /\brel="(?:[^"]*\s)?icon(?:\s[^"]*)?"/.test(tag),
  );
}

// Catches a page that names no icon, one that names it at an address of the server, and one that names two.
test("the built page names one icon, at a data address, so the browser asks the server for no icon", () => {
  const links = iconLinks(readFileSync(PAGE, "utf8"));
  assert.equal(links.length, 1);
  const href = /\bhref="([^"]*)"/.exec(links[0])?.[1];
  assert.ok(
    href?.startsWith("data:"),
    `the icon's address is a data address, not ${href}`,
  );
});
