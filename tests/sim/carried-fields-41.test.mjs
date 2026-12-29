import { test } from "node:test";
import { DOCUMENT_OF_41 } from "./carried-document-41.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 41 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_41, import.meta.url);
});
