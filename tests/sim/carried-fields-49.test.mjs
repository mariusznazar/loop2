import { test } from "node:test";
import { DOCUMENT_OF_49 } from "./carried-document-49.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 49 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_49, import.meta.url);
});
