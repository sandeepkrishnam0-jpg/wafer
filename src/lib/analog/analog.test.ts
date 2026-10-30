import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LEVELS, textbookMarkdown } from "./levels.ts";
import { analogNotebookPdf, signoffFiles } from "./pack.ts";
import { diodeVoltage, thermalVoltage } from "./physics.ts";
import { zipStore } from "./zip.ts";

describe("analog bench", () => {
  it("uses a 25.9 mV thermal voltage at 27 C", () => {
    const vt = thermalVoltage(27);
    assert.ok(vt > 0.0256 && vt < 0.0261, String(vt));
  });

  it("defaults miss and the golden knob set hits every level", () => {
    assert.equal(LEVELS.length, 10);
    for (const level of LEVELS) {
      assert.equal(level.eval(level.defaults).pass, false, `L${level.id} default should miss`);
      const hit = level.eval(level.golden);
      assert.equal(hit.pass, true, `L${level.id} golden missed: ${hit.metrics.map((m) => m.value).join(" ")}`);
      assert.ok(level.curve(level.defaults).length > 8);
    }
  });

  it("a 1 uA diode is not yet 0.7 V", () => {
    const vd = diodeVoltage(1e-6, 1e-15, 1, 27);
    assert.ok(vd > 0.5 && vd < 0.58, String(vd));
  });

  it("writes a pdf and a zip a reader can recognize", () => {
    const pdf = analogNotebookPdf(["Level 1 outside"]);
    assert.equal(new TextDecoder().decode(pdf.slice(0, 8)), "%PDF-1.4");
    const zip = zipStore(signoffFiles({ name: "adder", top: "adder4", source: "module adder4(input [3:0] a, input [3:0] b, output [3:0] y); assign y = a + b; endmodule\n" }));
    assert.equal(zip[0], 0x50);
    assert.equal(zip[1], 0x4b);
    const notes = textbookMarkdown();
    assert.match(notes, /Level 1 — Diode law/);
    assert.match(notes, /Level 10 — Matching/);
    assert.match(notes, /not a reproduction/);
  });
});
