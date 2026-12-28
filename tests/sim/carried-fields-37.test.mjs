import { test } from "node:test";
import { DOCUMENT_OF_37 } from "./carried-document-37.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 37 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_37, import.meta.url);
});
