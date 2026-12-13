import { test, expect } from "bun:test";
import { hello } from "../src/hello";

test("hello greets the given name as 'hello, <name>'", () => {
  expect(hello("ada")).toBe("hello, ada");
});
