import { test } from "node:test";
import { DOCUMENT_OF_50 } from "./carried-document-50.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 50 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_50, import.meta.url);
});
