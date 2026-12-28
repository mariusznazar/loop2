import { test } from "node:test";
import { DOCUMENT_OF_30 } from "./carried-document-30.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 30 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_30, import.meta.url);
});
