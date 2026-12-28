import { test } from "node:test";
import { DOCUMENT_OF_28 } from "./carried-documents.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 28 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_28, import.meta.url);
});
