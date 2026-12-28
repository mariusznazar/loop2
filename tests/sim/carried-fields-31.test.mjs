import { test } from "node:test";
import { DOCUMENT_OF_31 } from "./carried-document-31.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 31 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_31, import.meta.url);
});
