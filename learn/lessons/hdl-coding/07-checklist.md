# HDL coding 7 — Checklist before Elaborate

Read this against the lab you already have. Do not edit the lab to satisfy the list if it already passes.

1. I, O, and REL are written in a comment or you can say them.
2. One clock. Enables are data, not `clk & en`.
3. Reset sets every architectural `reg` you will read.
4. Clocked assignments use `<=`. Combo uses `assign` or `=` in `always @(*)`.
5. Every combo path assigns every output (`default` included).
6. Each net has one writer.
7. No `assign q = ~q`.
8. `initial` and `$display` are marked as sim-only in your head.
9. SystemVerilog (`logic`, `always_ff`, `assert`, `interface`) is not in the Wafer editor.
10. Step one clock and point at the wave that proves the REL.

Then Elaborate. If the subset rejects the file, the message is the teacher. Icarus and Verilator still own full language and long tests.
