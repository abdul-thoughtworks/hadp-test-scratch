import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets ada by name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
