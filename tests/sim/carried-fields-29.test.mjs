import { test } from "node:test";
import { DOCUMENT_OF_29 } from "./carried-documents.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 29 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_29, import.meta.url);
});
