import { test } from "node:test";
import assert from "node:assert/strict";
import { hello } from "./hello.ts";

test("FR-1: hello greets a name with exactly 'hello, <name>'", () => {
  assert.equal(hello("Ada"), "hello, Ada");
});
