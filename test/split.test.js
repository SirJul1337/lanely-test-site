import assert from "node:assert/strict";
import { test } from "node:test";
import { split, roundingExtra } from "../split.js";

test("an even bill", () => assert.deepEqual(split(640, 10, 4), [17600, 17600, 17600, 17600]));
test("the shares add up to the whole bill", () => assert.deepEqual(split(100, 0, 3), [3334, 3333, 3333]));
test("nobody to pay", () => assert.throws(() => split(100, 0, 0), RangeError));

test("splitting allows at most 1000 people with or without rounding", () => {
  for (const roundUp of [false, true]) {
    assert.equal(split(100, 0, 1000, roundUp).length, 1000);
    assert.throws(() => split(100, 0, 1001, roundUp), {
      name: "RangeError",
      message: "Enter no more than 1000 people"
    });
  }
});

test("rounding covers even a single leftover øre", () => {
  const shares = split(99.01, 0, 3, true);
  assert.deepEqual(shares, [3400, 3400, 3400]);
  assert.equal(roundingExtra(99.01, 0, shares), 299);
});

test("rounding adds only the excess above the selected tip", () => {
  const shares = split(100, 10, 3, true);
  assert.deepEqual(shares, [3700, 3700, 3700]);
  assert.equal(roundingExtra(100, 10, shares), 100);
});

test("whole kroner stay unchanged", () => {
  const shares = split(640, 10, 4, true);
  assert.deepEqual(shares, split(640, 10, 4));
  assert.equal(roundingExtra(640, 10, shares), 0);
});
