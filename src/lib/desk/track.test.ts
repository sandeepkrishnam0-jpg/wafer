import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DESK, runDesk } from "./track.ts";

describe("interview desk", () => {
  it("answers pass and every stub fails", () => {
    assert.equal(DESK.length, 11);
    for (const stop of DESK) {
      const stub = runDesk(stop, stop.starter);
      assert.equal(stub.ok, false, `${stop.id} stub should fail: ${stub.note}`);
      const answer = runDesk(stop, stop.answer);
      assert.equal(answer.ok, true, `${stop.id}: ${answer.note}`);
    }
  });
});
