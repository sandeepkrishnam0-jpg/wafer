import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PATH, runPath } from "./track.ts";

describe("practice path", () => {
  it("answers pass and the first stub fails", () => {
    assert.equal(PATH.length, 12);
    assert.equal(runPath(PATH[0]!, PATH[0]!.starter).ok, false);
    for (const stop of PATH) {
      const result = runPath(stop, stop.answer);
      assert.equal(result.ok, true, `${stop.id}: ${result.note}`);
    }
  });
});
