import { test } from "node:test";
import { DOCUMENT_OF_26 } from "./carried-documents.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 26 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_26, import.meta.url);
});
