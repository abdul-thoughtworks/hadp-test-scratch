import { test, expect } from "bun:test";
import { hello } from "../src/hello.ts";

test("hello greets ada by name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
