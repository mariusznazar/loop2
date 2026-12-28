import { test } from "node:test";
import { DOCUMENT_OF_34 } from "./carried-document-34.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 34 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_34, import.meta.url);
});
