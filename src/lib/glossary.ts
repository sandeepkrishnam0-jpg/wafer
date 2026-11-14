/** Short names used in the lab, spelled out once. */

export type Term = {
  short: string;
  long: string;
  means: string;
};

export const GLOSSARY: Term[] = [
  { short: "RTL", long: "register-transfer level", means: "The Verilog that describes how data moves between registers on a clock." },
  { short: "HDL", long: "hardware description language", means: "A language for hardware. Verilog and SystemVerilog are the two used here." },
  { short: "SV", long: "SystemVerilog", means: "A later Verilog. Wafer lowers a small slice of it (logic, always_ff, always_comb) onto the same simulator." },
  { short: "Sim", long: "simulation", means: "Stepping the design in time to see what the wires do. In Wafer this step is a real event queue." },
  { short: "TB", long: "testbench", means: "The Verilog that pokes the design and checks the answers. Paste the design into Wafer, not the testbench." },
  { short: "DUT", long: "design under test", means: "The block you are checking." },
  { short: "Lint", long: "static source check", means: "A reading of the Verilog for risky patterns, such as a latch you did not mean to build." },
  { short: "SDC", long: "Synopsys Design Constraints", means: "The file that names the clock period and the delays at the pins. The name stuck even outside Synopsys tools." },
  { short: "Synth", long: "logic synthesis", means: "Turning Verilog into gates. Wafer maps only simple assigns and simple clocked assigns." },
  { short: "P&R", long: "place and route", means: "Putting those gates on a grid and drawing a private track for each net." },
  { short: "STA", long: "static timing analysis", means: "Checking setup and hold from delays, without simulating every vector." },
  { short: "WNS", long: "worst negative slack", means: "The tightest timing margin. Negative means the signal is late for the clock period." },
  { short: "GDS", long: "GDSII, Graphic Design System II", means: "The file of rectangles that describes a layout. Wafer writes a teaching stream, not a foundry file." },
  { short: "DEF", long: "Design Exchange Format", means: "A text file of where cells sit and how nets are routed." },
  { short: "PDK", long: "process design kit", means: "The foundry’s transistor models, rules, and standard cells. This lab does not include one." },
  { short: "DRC", long: "design-rule check", means: "A geometry check: widths, spaces, and enclosures against the foundry’s rules." },
  { short: "LVS", long: "layout versus schematic", means: "A check that the drawn shapes still match the circuit you meant." },
  { short: "DFF", long: "D flip-flop", means: "A one-bit memory. It copies D to Q on the rising clock." },
  { short: "MUX", long: "multiplexer", means: "A switch that picks one of several inputs." },
  { short: "INV", long: "inverter", means: "A gate that flips 0 and 1." },
  { short: "NBA", long: "non-blocking assignment", means: "The <= update inside a clocked always. Every right-hand side is read before any left-hand side changes." },
  { short: "CDC", long: "clock-domain crossing", means: "A signal that leaves one clock and enters another. It needs a synchronizer." },
  { short: "CTS", long: "clock-tree synthesis", means: "Building the buffered tree that delivers the clock to every flip-flop." },
  { short: "FSM", long: "finite state machine", means: "A controller whose next step depends on the step it is in and on the inputs." },
  { short: "SoC", long: "system on a chip", means: "A processor, memory, and peripherals on one die. PicoSoC is a tiny teaching version." },
  { short: "ALU", long: "arithmetic logic unit", means: "The calculator: add, subtract, and bitwise operations." },
  { short: "UART", long: "universal asynchronous receiver-transmitter", means: "A serial port. One wire carries a start bit, the data bits, and a stop bit." },
  { short: "GPIO", long: "general-purpose input/output", means: "A pin the program can read or drive as a plain bit." },
  { short: "SRAM", long: "static random-access memory", means: "A memory that holds data while power is on, without a refresh." },
  { short: "FPGA", long: "field-programmable gate array", means: "A chip whose gates are configured after it is built." },
  { short: "ASIC", long: "application-specific integrated circuit", means: "A chip built for one job, as opposed to an FPGA." },
  { short: "CMOS", long: "complementary metal-oxide-semiconductor", means: "The usual digital process: a p-type pull-up and an n-type pull-down." },
  { short: "MOS", long: "metal-oxide-semiconductor", means: "The field-effect transistor used as a switch or as an analog device." },
  { short: "BJT", long: "bipolar junction transistor", means: "A current-controlled transistor. Ic is roughly beta times Ib." },
  { short: "Vt", long: "threshold voltage", means: "The gate voltage where a MOS transistor starts to conduct." },
  { short: "OTA", long: "operational transconductance amplifier", means: "An amplifier whose output current is gm times the input voltage." },
  { short: "GBW", long: "gain-bandwidth product", means: "For a single-pole amplifier, gm divided by 2π times the load capacitance." },
  { short: "PM", long: "phase margin", means: "How far the feedback loop is from oscillating when the gain falls to 1." },
];

export function glossaryMarkdown(): string {
  const rows = GLOSSARY.map((t) => `| ${t.short} | ${t.long} | ${t.means} |`).join("\n");
  return `## Abbreviations

| Short | Spelled out | What it means here |
|---|---|---|
${rows}
`;
}
