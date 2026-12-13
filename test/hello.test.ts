import { describe, expect, test } from "bun:test";
import { hello } from "../src/hello";

describe("hello", () => {
  test("greets the given name", () => {
    expect(hello("ada")).toBe("hello, ada");
  });
});
