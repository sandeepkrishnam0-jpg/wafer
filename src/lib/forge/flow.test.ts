import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FORGE_STEPS, runForgeStep, type ForgeReport } from "./flow.ts";

describe("forge teaching flow", () => {
  it("reads a design name and writes a netlist log", () => {
    const r = runForgeStep("netlist", { design: "picocore", seed: 7, fix: false, prior: null });
    assert.equal(r.ok, true);
    assert.match(r.log.join("\n"), /picocore/);
    assert.match(r.log.join("\n"), /cells/);
    assert.equal(FORGE_STEPS.length, 10);
  });

  it("can raise a setup violation and clear it with the fix", () => {
    let hit: ForgeReport | null = null;
    for (let seed = 1; seed < 40 && !hit; seed++) {
      const place = runForgeStep("place", { design: "blink", seed, fix: false, prior: null });
      if (place.wnsNs < 0) hit = place;
    }
    assert.ok(hit, "expected some seed to miss timing");
    assert.ok(hit!.violations.some((v) => v.kind === "setup"));
    const fixed = runForgeStep("place", { design: "blink", seed: hit!.seed, fix: true, prior: null });
    assert.equal(fixed.violations.length, 0);
    assert.ok(fixed.wnsNs >= 0);
    assert.match(fixed.log.join("\n"), /size_cell/);
  });

  it("refuses signoff while DRC is still open", () => {
    const prior = runForgeStep("netlist", { design: "dut", seed: 1, fix: false, prior: null });
    const dirty: ForgeReport = { ...prior, id: "drc", drc: 3, lvs: 0, wnsNs: 0.1, violations: [], ok: false };
    const gds = runForgeStep("gds", { design: "dut", seed: 3, fix: false, prior: dirty });
    assert.equal(gds.ok, false);
    assert.match(gds.log.join("\n"), /REFUSING/);
  });
});
