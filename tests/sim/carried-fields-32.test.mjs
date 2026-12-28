import { test } from "node:test";
import { DOCUMENT_OF_32 } from "./carried-document-32.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 32 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_32, import.meta.url);
});
