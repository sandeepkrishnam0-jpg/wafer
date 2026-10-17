# From the example in front of you to a signature

Stay with blink if you want. You do not need a bigger CPU, and you must not edit blink to “prepare it for GDS.” The path is a list of questions.

1. **RTL.** Can you point at the flop and the add?
2. **Sim.** Reset, Step, finger on `led`. 00 then 01 then 02. If this is wrong, stop.
3. **Lint.** Any latch, any `=` on a clock, any `initial` you think is hardware? PicoSoC’s boot ROM is simulation-only. The Lint stage says so. It is not Yosys.
4. **Constraints.** A clock period. These lessons use 20 ns. That number is what “on time” means.
5. **Synthesis.** Gates replace the Verilog. Comments, delays, and usually `initial` are gone.
6. **Place and route.** Gates get places. Wires get metal. The picture in this app is a sketch.
7. **Static timing.** Does the add finish before the next tick? If not, add a flop or slow the clock.
8. **DRC.** Does the drawing obey the factory’s spacing rules?
9. **LVS.** Does the drawing still match the gates?
10. **GDS.** That is the file you would send. **Download sketch** here is text so you can see the cells. It is not SKY130 and not a foundry tape.

A company uses Verilator or a commercial simulator, then a real synthesis tool, STA, DRC, LVS, and a real GDS. The AND, the mux, the flop, the UART, the Wishbone hallway, and PicoSoC are the words those tools compile.

You are ready to call yourself dangerous, in the useful way, when you can write the small modules without looking, and you refuse to sign when the metal does not still say what the waves said.
