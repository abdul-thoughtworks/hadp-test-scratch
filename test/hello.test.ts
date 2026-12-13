import { describe, expect, test } from "bun:test";
import { hello } from "../src/hello";

describe("hello", () => {
  test("FR-1: greets the given name with exactly 'hello, <name>'", () => {
    expect(hello("ada")).toBe("hello, ada");
  });
});
