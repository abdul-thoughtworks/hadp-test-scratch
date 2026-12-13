import { test } from "node:test";
import assert from "node:assert/strict";
import { hello } from "./hello.ts";

test("greeting a name returns exactly 'hello, <name>' (FR-2)", () => {
  assert.equal(hello("Ada"), "hello, Ada");
});
