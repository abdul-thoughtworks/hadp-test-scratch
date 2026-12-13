import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets a name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
