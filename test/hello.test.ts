import { test, expect } from "bun:test";
import { hello } from "../src/hello";

test("FR-1: greets ada as exactly 'hello, ada'", () => {
  expect(hello("ada")).toBe("hello, ada");
});
