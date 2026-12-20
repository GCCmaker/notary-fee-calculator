import test from "node:test";
import assert from "node:assert/strict";
import { ACT_TYPES, NOTARY_FEES } from "./notaryFees.js";

test("no state with hasCap true has a fee of 0", () => {
  const actKeys = ACT_TYPES.map((act) => act.key);
  const zeroFeeEntries = [];

  for (const state of NOTARY_FEES) {
    if (state.hasCap !== true) continue;
    for (const key of actKeys) {
      if (state[key] === 0) {
        zeroFeeEntries.push(`${state.code} (${state.name}) ${key}: 0`);
      }
    }
  }

  assert.deepEqual(
    zeroFeeEntries,
    [],
    `Found capped state(s) with a $0 fee: ${zeroFeeEntries.join(", ")}`
  );
});
