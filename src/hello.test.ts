import { test, expect } from "bun:test";
import { hello } from "./hello";

test("FR-1: greets Ada as exactly 'hello, Ada'", () => {
  expect(hello("Ada")).toBe("hello, Ada");
});
