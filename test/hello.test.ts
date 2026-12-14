import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets a name with exactly 'hello, <name>'", () => {
  expect(hello("ada")).toBe("hello, ada");
});
