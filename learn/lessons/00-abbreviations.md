# Abbreviations

The lab uses the short names that chip tools print. This page spells each one out. The same list is in the app under Help, under Handbook → Abbreviations, and on the Analog bench under Abbreviations.

| Short | Spelled out | What it means here |
|---|---|---|
| RTL | register-transfer level | The Verilog that describes how data moves between registers on a clock. |
| HDL | hardware description language | A language for hardware. Verilog and SystemVerilog are the two used here. |
| SV | SystemVerilog | A later Verilog. Wafer lowers a small slice of it (logic, always_ff, always_comb) onto the same simulator. |
| Sim | simulation | Stepping the design in time to see what the wires do. In Wafer this step is a real event queue. |
| TB | testbench | The Verilog that pokes the design and checks the answers. Paste the design into Wafer, not the testbench. |
| DUT | design under test | The block you are checking. |
| Lint | static source check | A reading of the Verilog for risky patterns, such as a latch you did not mean to build. |
| SDC | Synopsys Design Constraints | The file that names the clock period and the delays at the pins. The name stuck even outside Synopsys tools. |
| Synth | logic synthesis | Turning Verilog into gates. Wafer maps only simple assigns and simple clocked assigns. |
| P&R | place and route | Putting those gates on a grid and drawing a private track for each net. |
| STA | static timing analysis | Checking setup and hold from delays, without simulating every vector. |
| WNS | worst negative slack | The tightest timing margin. Negative means the signal is late for the clock period. |
| GDS | GDSII, Graphic Design System II | The file of rectangles that describes a layout. Wafer writes a teaching stream, not a foundry file. |
| DEF | Design Exchange Format | A text file of where cells sit and how nets are routed. |
| PDK | process design kit | The foundry’s transistor models, rules, and standard cells. This lab does not include one. |
| DRC | design-rule check | A geometry check: widths, spaces, and enclosures against the foundry’s rules. |
| LVS | layout versus schematic | A check that the drawn shapes still match the circuit you meant. |
| DFF | D flip-flop | A one-bit memory. It copies D to Q on the rising clock. |
| MUX | multiplexer | A switch that picks one of several inputs. |
| INV | inverter | A gate that flips 0 and 1. |
| NBA | non-blocking assignment | The <= update inside a clocked always. Every right-hand side is read before any left-hand side changes. |
| CDC | clock-domain crossing | A signal that leaves one clock and enters another. It needs a synchronizer. |
| CTS | clock-tree synthesis | Building the buffered tree that delivers the clock to every flip-flop. |
| FSM | finite state machine | A controller whose next step depends on the step it is in and on the inputs. |
| SoC | system on a chip | A processor, memory, and peripherals on one die. PicoSoC is a tiny teaching version. |
| ALU | arithmetic logic unit | The calculator: add, subtract, and bitwise operations. |
| UART | universal asynchronous receiver-transmitter | A serial port. One wire carries a start bit, the data bits, and a stop bit. |
| GPIO | general-purpose input/output | A pin the program can read or drive as a plain bit. |
| SRAM | static random-access memory | A memory that holds data while power is on, without a refresh. |
| FPGA | field-programmable gate array | A chip whose gates are configured after it is built. |
| ASIC | application-specific integrated circuit | A chip built for one job, as opposed to an FPGA. |
| CMOS | complementary metal-oxide-semiconductor | The usual digital process: a p-type pull-up and an n-type pull-down. |
| MOS | metal-oxide-semiconductor | The field-effect transistor used as a switch or as an analog device. |
| BJT | bipolar junction transistor | A current-controlled transistor. Ic is roughly beta times Ib. |
| Vt | threshold voltage | The gate voltage where a MOS transistor starts to conduct. |
| OTA | operational transconductance amplifier | An amplifier whose output current is gm times the input voltage. |
| GBW | gain-bandwidth product | For a single-pole amplifier, gm divided by 2π times the load capacitance. |
| PM | phase margin | How far the feedback loop is from oscillating when the gain falls to 1. |
