import assert from "node:assert/strict";
import { test } from "node:test";
import { split } from "../split.js";

test("an even bill", () => assert.deepEqual(split(640, 10, 4), [17600, 17600, 17600, 17600]));
test("the shares add up to the whole bill", () => assert.deepEqual(split(100, 0, 3), [3334, 3333, 3333]));
test("nobody to pay", () => assert.throws(() => split(100, 0, 0), RangeError));
