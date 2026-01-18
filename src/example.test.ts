import { expect, test, describe, expectTypeOf } from "bun:test";

describe("Math", () => {

  test("1 + 1", () => {
    expect(1 + 1).toBe(2);
    expectTypeOf(1 + 1).toBeNumber();
  });

  test("2 * 3", () => {
    expect(2 * 3).toBe(6);
    expectTypeOf(2 * 3).toBeNumber();
  });
  
});

/**
 * https://bun.com/docs/test/writing-tests
 */
