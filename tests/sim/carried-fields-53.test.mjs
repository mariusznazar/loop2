import { test } from "node:test";
import { DOCUMENT_OF_53 } from "./carried-document-53.mjs";
import { checkFieldsOfVersion } from "./carried-fields-fixture.mjs";

test("every field of the document of version 53 is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  checkFieldsOfVersion(DOCUMENT_OF_53, import.meta.url);
});
