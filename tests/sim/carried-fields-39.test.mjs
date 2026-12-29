import { test } from "node:test";
import { DOCUMENT_OF_39 } from "./carried-document-39.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 39 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_39, import.meta.url);
});
