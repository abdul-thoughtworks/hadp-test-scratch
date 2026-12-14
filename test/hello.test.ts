import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets the given name", () => {
  expect(hello("ada")).toBe("hello, ada");
});
