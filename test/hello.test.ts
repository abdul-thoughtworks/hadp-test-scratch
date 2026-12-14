import { expect, test } from "bun:test";
import { hello } from "../src/hello";

test("hello greets the name it is given", () => {
  expect(hello("ada")).toBe("hello, ada");
});
