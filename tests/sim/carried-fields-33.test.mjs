import { test } from "node:test";
import { DOCUMENT_OF_33 } from "./carried-document-33.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 33 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_33, import.meta.url);
});
