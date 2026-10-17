# Coding 7 — Read this against a lab you did not edit

1. You can say inputs, outputs, and when the output changes.
2. One clock. An enable is data, not `clk & en`.
3. Reset writes every register you will read.
4. Clocked assignments use `<=`. Combo uses `assign` or `=` in `always @(*)`.
5. Every combo path assigns every output, including `default`.
6. Each net has one writer.
7. Nothing like `assign q = ~q`.
8. You know `initial` and `$display` are not gates.
9. `logic`, `always_ff`, `assert`, and `interface` are not in this editor.
10. You Stepped once and pointed at the wave that proves the contract.

Then walk [RTL to signoff](../signoff/01-from-rtl-to-gds.md). Simulation passing is the start of the job, not the signature.
