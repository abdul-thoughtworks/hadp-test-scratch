import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("FR-1: hello greets a person by name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
