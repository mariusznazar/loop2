import { test } from "node:test";
import { DOCUMENT_OF_35 } from "./carried-document-35.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 35 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_35, import.meta.url);
});
