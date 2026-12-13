import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets a person by name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
