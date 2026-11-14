# From the example in front of you to a signature

Stay with blink if you want. You do not need a bigger CPU, and you must not edit blink to “prepare it for GDS.” The path is a list of questions. Short names are collected in [Abbreviations](../00-abbreviations.md).

1. **Register-transfer level (RTL).** Can you point at the flip-flop and the add?
2. **Simulation (Sim).** Reset, Step, finger on `led`. 00, then 01, then 02. If this is wrong, stop.
3. **Lint.** Is there a latch, an `=` on a clock, or an `initial` you think is hardware? PicoSoC’s boot ROM is simulation-only. The Lint stage says so. It is not Yosys.
4. **Constraints (SDC, Synopsys Design Constraints).** A clock period. These lessons use 20 ns. That number is what “on time” means.
5. **Synthesis.** Gates replace the Verilog. Comments, delays, and usually `initial` are gone. A simple assign becomes an inverter, AND, OR, XOR, a multiplexer, or a D flip-flop. A case, a memory, or a wide add stays one block.
6. **Place and route (P&R).** Gates get places. Wires get metal. The picture in this app is a sketch.
7. **Static timing analysis (STA).** Does the add finish before the next tick? If not, add a flip-flop or slow the clock. Worst negative slack (WNS) is the tightest margin. Negative means late.
8. **Design-rule check (DRC).** Does the drawing obey the factory’s spacing rules?
9. **Layout versus schematic (LVS).** Does the drawing still match the gates?
10. **GDSII (GDS, Graphic Design System II).** That is the file you would send. **Download sketch** here is text so you can see the cells. It is not the SKY130 process design kit (PDK), and it is not a foundry tape-out.

A company uses Verilator or a commercial simulator, then a real synthesis tool, static timing analysis, a design-rule check, a layout-versus-schematic check, and a real GDSII file. The AND, the multiplexer, the flip-flop, the serial port (UART), the Wishbone hallway, and PicoSoC are the words those tools compile.

You are ready to call yourself dangerous, in the useful way, when you can write the small modules without looking, and you refuse to sign when the metal does not still say what the waves said.
