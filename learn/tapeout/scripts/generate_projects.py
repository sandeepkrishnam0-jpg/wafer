#!/usr/bin/env python3
"""Generate 100 tapeout projects: rtl.v, tb.v, README.md, PROJECTS.md."""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROJ = ROOT / "projects"

NODES = (
    "rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 "
    "@ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) "
    "and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr."
)

PIPELINE = (
    "Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → "
    "SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → "
    "Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS."
)


def readme(p: dict) -> str:
    return f"""# {p['id']} — {p['title']}

**Difficulty:** {p['diff']}  
**Wafer lab:** `{p['wafer']}`  
**Nodes:** {NODES}

## I / O / contract

- **I:** {p['i']}
- **O:** {p['o']}
- **REL:** {p['rel']}

## Why this RTL

{p['why']}

## Clock

{p['clk']}

## How it fails (sim → silicon)

{p['fail']}

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh {p['id']} icarus
./scripts/run_project.sh {p['id']} verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **{p['wafer']}** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

{PIPELINE}

**Project-specific P&R notes:** {p['flow']}

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
"""


def sdc_text(p: dict) -> str:
    if p.get("kind") == "seq":
        rst_port = "rst"
        if "rst_n_async" in p["i"]:
            rst_port = "rst_n_async"
        elif "rst_n" in p["i"] and "rst" not in p["i"].split(",")[0]:
            rst_port = "rst_n"
        has_rst = any(x in p["i"] for x in ("rst", "rst_n", "rst_n_async"))
        extra = f"set_false_path -from [get_ports {rst_port}]\n" if has_rst else ""
        return (
            "# 50 MHz TinyTapeout-friendly. For an NDA N3/N2 liberty, lower -period until STA closes,\n"
            "# or add pipeline flops (see P054 pipeline / P076 multicycle). Period is in ns, not a property of the RTL.\n"
            "create_clock -name clk -period 20 [get_ports clk]\n"
            "set_input_delay  2.0 -clock clk [remove_from_collection [all_inputs] [get_ports clk]]\n"
            "set_output_delay 2.0 -clock clk [all_outputs]\n"
            f"{extra}"
        )
    return (
        "# Combinational DUT — virtual clock for OpenSTA. Do NOT create_clock on data named clk\n"
        "# (illegal ICG in P041 is a data AND, not a tree).\n"
        "create_clock -name vclk -period 20\n"
        "set_input_delay  2.0 -clock vclk [all_inputs]\n"
        "set_output_delay 2.0 -clock vclk [all_outputs]\n"
    )


def config_json(p: dict) -> str:
    clock_port = "clk" if p.get("kind") == "seq" else ""
    return (
        "{\n"
        '  "DESIGN_NAME": "dut",\n'
        '  "VERILOG_FILES": "dir::rtl.v",\n'
        f'  "CLOCK_PORT": "{clock_port}",\n'
        '  "CLOCK_PERIOD": 20.0,\n'
        '  "PNR_SDC_FILE": "dir::sdc.tcl",\n'
        '  "SIGNOFF_SDC_FILE": "dir::sdc.tcl",\n'
        '  "FP_SIZING": "absolute",\n'
        '  "DIE_AREA": "0 0 160 100"\n'
        "}\n"
    )


def emit(p: dict) -> None:
    d = PROJ / p["id"]
    d.mkdir(parents=True, exist_ok=True)
    (d / "rtl.v").write_text(p["rtl"].rstrip() + "\n")
    (d / "tb.v").write_text(p["tb"].rstrip() + "\n")
    (d / "README.md").write_text(readme(p))
    (d / "sdc.tcl").write_text(sdc_text(p))
    (d / "config.json").write_text(config_json(p))


def tb_combo(stim: str, regs: str, wires: str, conns: str, pid: str) -> str:
    return f"""`timescale 1ns/1ps
module tb;
  {regs}
  {wires}
  dut dut({conns});
  initial begin
{stim}
    $display("PASS {pid}");
    $finish;
  end
endmodule
"""


def tb_seq(body: str, regs: str, wires: str, conns: str, pid: str) -> str:
    return f"""`timescale 1ns/1ps
module tb;
  reg clk;
  {regs}
  {wires}
  dut dut({conns});
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
{body}
    $display("PASS {pid}");
    $finish;
  end
endmodule
"""


def combo(title, diff, wafer, i, o, rel, why, fail, flow, mod, stim, regs, wires, conns, **kw):
    clk = kw.get(
        "clk",
        "No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. "
        "On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.",
    )
    return dict(
        title=title, diff=diff, wafer=wafer, i=i, o=o, rel=rel, why=why, clk=clk, fail=fail, flow=flow,
        kind="combo",
        rtl="module dut " + mod,
        tb=tb_combo(stim, regs, wires, conns, "PID"),
    )


def seq(title, diff, wafer, i, o, rel, why, clk, fail, flow, mod, body, regs, wires, conns):
    return dict(
        title=title, diff=diff, wafer=wafer, i=i, o=o, rel=rel, why=why, clk=clk, fail=fail, flow=flow,
        kind="seq",
        rtl="module dut " + mod,
        tb=tb_seq(body, regs, wires, conns, "PID"),
    )


CLK_FLOP = (
    "All architectural state updates on posedge clk. Hold rst ≥1 posedge. "
    "Sample outputs on negedge in the TB. Wafer Step = one period. "
    "TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone."
)


def specs() -> list[dict]:
    s = []

    def add(x):
        s.append(x)

    # ----- 1–20 beginner combo/seq -----
    add(combo(
        "Inverter (tie to a TT LED)", "beginner", "alu",
        "a", "y", "y=~a",
        "Smallest legal digital cell after buffers. Synthesizes to one INV in any PDK.",
        "Driving y as if it stored a value. Leaving a=X. Using it as a clock (glitchy).",
        "Area trivial. Antenna on a long `y` route to the pad. Input delay vs virtual clock.",
        "(input a, output y);\n  assign y = ~a;\nendmodule",
        "    a=0; #1; if(y!==1) $fatal; a=1; #1; if(y!==0) $fatal;\n",
        "reg a;", "wire y;", ".a(a),.y(y)",
    ))
    add(combo(
        "NAND2", "beginner", "alu",
        "a,b", "y", "y=~(a&b)",
        "Universal gate: any Boolean can be NAND-only (see L01 XOR-from-NAND).",
        "Treating NAND as AND. Two drivers. STA: this is the cell delay unit.",
        "Maps to NAND2_1 in SKY130. N2: same RTL, different .lib delay.",
        "(input a, input b, output y);\n  assign y = ~(a & b);\nendmodule",
        "    a=1;b=1; #1; if(y!==0) $fatal;\n",
        "reg a,b;", "wire y;", ".a(a),.b(b),.y(y)",
    ))
    add(combo(
        "2:1 mux (IO mux on a TinyTapeout pin)", "beginner", "alu",
        "sel,d0,d1", "y", "y=sel?d1:d0",
        "TT tiles mux debug vs function on few pins. Same mux as L01.",
        "sel=X → y=X. Glitch if sel and data change together and y clocks a flop.",
        "Keep mux off the chip clock. Input delay on sel is a false-path candidate if static.",
        "(input sel, input d0, input d1, output y);\n  assign y = sel ? d1 : d0;\nendmodule",
        "    sel=0;d0=1;d1=0; #1; if(y!==1) $fatal; sel=1; #1; if(y!==0) $fatal;\n",
        "reg sel,d0,d1;", "wire y;", ".sel(sel),.d0(d0),.d1(d1),.y(y)",
    ))
    add(combo(
        "4-bit adder with carry (ALU slice)", "beginner", "alu",
        "a,b,cin", "s,cout", "{cout,s}=a+b+cin",
        "Datapath leaf of every CPU/TPU. `{cout,s}` keeps overflow.",
        "Using 4-bit `s=a+b` and ignoring cout — wrap. Cin not tied 0.",
        "Combo depth 4 FA. On 130 nm @50 MHz OK. On GHz N2 you pipeline this (P054).",
        """(input [3:0] a, input [3:0] b, input cin, output [3:0] s, output cout);
  assign {cout,s} = a + b + cin;
endmodule""",
        "    a=4'd15;b=4'd1;cin=0; #1; if(s!==0||cout!==1) $fatal;\n",
        "reg [3:0] a,b; reg cin;", "wire [3:0] s; wire cout;",
        ".a(a),.b(b),.cin(cin),.s(s),.cout(cout)",
    ))
    add(combo(
        "8-bit ALU (Wafer ALU lab as a chip)", "beginner", "alu",
        "op,a,b", "y,z", "op selects add/sub/and/or/xor/not/shl; z=(y==0)",
        "Packed execute stage. Case mux — default must not latch.",
        "Missing default latch. z computed from old y. Unlisted op passes a silently.",
        "Combo mux of adders: STA critical path is ADD. Pipeline y if period tight.",
        """(input [2:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y, output z);
  always @(*) begin
    case (op)
      3'd0: y = a+b; 3'd1: y = a-b; 3'd2: y = a&b; 3'd3: y = a|b;
      3'd4: y = a^b; 3'd5: y = ~a; 3'd6: y = a<<1; default: y = a;
    endcase
  end
  assign z = (y==8'd0);
endmodule""",
        "    op=0;a=8'h12;b=8'h34; #1; if(y!==8'h46) $fatal;\n",
        "reg [2:0] op; reg [7:0] a,b;", "wire [7:0] y; wire z;",
        ".op(op),.a(a),.b(b),.y(y),.z(z)",
    ))
    add(seq(
        "D-flop with sync reset (standard cell FF)", "beginner", "blink",
        "clk,rst,d", "q", "q<=0 if rst else q<=d at posedge",
        "The storage element the whole PDK is built around. Sync reset maps everywhere.",
        CLK_FLOP,
        "No rst → X. Async in RTL but lib pin unused. Sampling q on the launch edge (TB race). Hold fail after CTS on scan.",
        "Maps to dfxtp/dfrtp. CTS endpoint. Hold: router may insert delay. Don't gate clk here.",
        """(input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule""",
        """    rst=1; d=1; @(posedge clk); @(posedge clk);
    rst=0; d=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;
""",
        "reg rst,d;", "wire q;", ".clk(clk),.rst(rst),.d(d),.q(q)",
    ))
    add(seq(
        "8-bit LED counter (blinker tapeout)", "beginner", "blink",
        "clk,rst", "led[7:0]", "led<=led+1",
        "Canonical first chip: an LED that proves clocks and reset on the board.",
        CLK_FLOP,
        "rst polarity on the PCB opposite to RTL. Counter wraps — testers think it died. No activity if clk not reaching the tile.",
        "Tiny area. Put led[7] on a pad (slow blink). STA trivial. Decap/tap still required.",
        """(input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0; repeat(5) @(posedge clk);
    @(negedge clk); if(led<8'd4) $fatal;
""",
        "reg rst;", "wire [7:0] led;", ".clk(clk),.rst(rst),.led(led)",
    ))
    add(seq(
        "Clock enable flop (not a gated clock)", "beginner", "blink",
        "clk,rst,en,d", "q", "q holds unless en at posedge",
        "Correct low-power form: clock still toggles; enable is data. NVIDIA uses ICG *cells*, not AND gates.",
        CLK_FLOP,
        "AND-gating clk (see P041) glitches. en=0 expected hold, not reset. Enable arriving after D (setup on en).",
        "Synth should keep a clock-enable flop, not infer a latch. Don't set en as a clock in SDC.",
        """(input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule""",
        """    rst=1; en=0; d=1; @(posedge clk); rst=0;
    en=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;
""",
        "reg rst,en,d;", "wire q;", ".clk(clk),.rst(rst),.en(en),.d(d),.q(q)",
    ))
    add(seq(
        "PWM (analog-ish pin from digital)", "beginner", "blink",
        "clk,rst,duty[7:0]", "pwm", "pwm=(cnt<duty); cnt++",
        "Duty cycle without a DAC. Motor/LED on TT or a GPU fan-control cousin.",
        CLK_FLOP + " PWM frequency = clk/256.",
        "Unsigned compare. duty=0 always 0. Filtering on the pin is analog, not in GDS of this block.",
        "cnt is 8 flops. Filter caps are off-chip. Don't STA pwm as a clock.",
        """(input clk, input rst, input [7:0] duty, output pwm);
  reg [7:0] cnt;
  assign pwm = (cnt < duty);
  always @(posedge clk) if (rst) cnt<=0; else cnt<=cnt+1'b1;
endmodule""",
        """    rst=1; duty=8'd10; @(posedge clk); rst=0; @(posedge clk);
    @(negedge clk); if(pwm!==1) $fatal;
""",
        "reg rst; reg [7:0] duty;", "wire pwm;", ".clk(clk),.rst(rst),.duty(duty),.pwm(pwm)",
    ))
    add(seq(
        "Shift register / UART cousin", "beginner", "uart",
        "clk,rst,din", "q[7:0]", "q<={q[6:0],din}",
        "Datapath of UART/SPI. Eight flops with neighbor wiring — CTS still one clock.",
        CLK_FLOP,
        "Bit-reversed concat. din setup to the first flop. Scan stitching later (P064) changes this netlist.",
        "Regular placement. Hold on din. TinyTapeout: stream a byte in, read q on GPIO.",
        """(input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {q[6:0], din};
  end
endmodule""",
        """    rst=1; din=0; @(posedge clk); rst=0; din=1; @(posedge clk);
""",
        "reg rst,din;", "wire [7:0] q;", ".clk(clk),.rst(rst),.din(din),.q(q)",
    ))

    # generate remaining unique projects in compact form
    more = _more()
    s.extend(more)
    assert len(s) == 100, len(s)
    return s


def _more() -> list[dict]:
    """Projects P011–P100."""
    out: list[dict] = []

    def C(*a, **k):
        if len(a) != 14:
            raise TypeError(f"combo expects 14 positional, got {len(a)}: {a[0]!r}")
        out.append(combo(*a, **k))

    def S(*a, **k):
        if len(a) != 15:
            raise TypeError(f"seq expects 15 positional, got {len(a)}: {a[0]!r}")
        out.append(seq(*a, **k))

    C("Equality 8-bit (address hit)", "beginner", "alu",
      "a,b", "eq", "eq=(a==b)",
      "Address comparators in caches (P055) and MMIO decode (P025).",
      "X==X is 0 in `==`. Use `===` only in TB. Case vs casex.",
      "Tiny combo. Fanout to many decoders — buffer tree in P&R.",
      "(input [7:0] a, input [7:0] b, output eq);\n  assign eq = (a==b);\nendmodule",
      "    a=8'hA5;b=8'hA5; #1; if(eq!==1) $fatal;\n",
      "reg [7:0] a,b;", "wire eq;", ".a(a),.b(b),.eq(eq)")

    C("Priority encoder 8-to-3 (IRQ)", "beginner", "alu",
      "d[7:0]", "id,valid", "highest set bit index",
      "Interrupt controller leaf. Same as L01.",
      "Two bits set: must pick highest. valid=0 must not be used as a vector.",
      "Combo mux chain; STA from d[0] is longest.",
      """(input [7:0] d, output [2:0] id, output valid);
  assign valid = |d;
  assign id = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0;
endmodule""",
      "    d=8'b0010_0000; #1; if(id!==3'd5) $fatal;\n",
      "reg [7:0] d;", "wire [2:0] id; wire valid;", ".d(d),.id(id),.valid(valid)")

    C("Popcount 8 (Hamming — crypto/TPU helper)", "beginner", "alu",
      "a", "c[3:0]", "c = number of 1s",
      "Used in NPUs and ECC. Combo add tree.",
      "Width of c too small (need 4 bits for 8). Signed vs unsigned a.",
      "Adder tree depth; pipeline if you move this to N2 at GHz.",
      "(input [7:0] a, output [3:0] c);\n  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];\nendmodule",
      "    a=8'hFF; #1; if(c!==4'd8) $fatal;\n",
      "reg [7:0] a;", "wire [3:0] c;", ".a(a),.c(c)")

    C("7-segment decoder", "beginner", "alu",
      "bcd[3:0]", "seg[6:0]", "active-high abcdefg",
      "Board bring-up display. Pure ROM mux.",
      "Wrong active level vs the PCB. bcd>9 blank vs 'E'.",
      "Combo; pad-limited. No clock.",
      """(input [3:0] bcd, output [6:0] seg);
  assign seg = (bcd==0)?7'b1111110:(bcd==1)?7'b0110000:(bcd==2)?7'b1101101:
               (bcd==3)?7'b1111001:(bcd==4)?7'b0110011:(bcd==5)?7'b1011011:
               (bcd==6)?7'b1011111:(bcd==7)?7'b1110000:(bcd==8)?7'b1111111:
               (bcd==9)?7'b1111011:7'b0000000;
endmodule""",
      "    bcd=4'd1; #1; if(seg!==7'b0110000) $fatal;\n",
      "reg [3:0] bcd;", "wire [6:0] seg;", ".bcd(bcd),.seg(seg)")

    C("Saturating add 8 (audio/NPU)", "beginner", "alu",
      "a,b", "y", "y=min(a+b,255)",
      "Prevents wrap in DSP. Needs a 9-bit sum.",
      "Saturating after wrapping the 8-bit result — too late. Signed sat is a different spec.",
      "One extra adder bit. Easy STA.",
      """(input [7:0] a, input [7:0] b, output [7:0] y);
  wire [8:0] t = a + b;
  assign y = t[8] ? 8'hFF : t[7:0];
endmodule""",
      "    a=8'hF0;b=8'h20; #1; if(y!==8'hFF) $fatal;\n",
      "reg [7:0] a,b;", "wire [7:0] y;", ".a(a),.b(b),.y(y)")

    S("Mod-10 BCD digit", "beginner", "blink",
      "clk,rst", "q[3:0]", "0..9 wrap",
      "Clock divider / stopwatch. Off-by-one is the classic FSM bug.",
      CLK_FLOP,
      "`==10` never wraps if q is 4-bit max 15 but you compare wrong. Board testers expect 1 Hz — need a prescaler (P045).",
      "4 flops + combo compare. Tiny.",
      """(input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q<=0;
    else q <= (q==4'd9) ? 4'd0 : q+1'b1;
  end
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(10) @(posedge clk); @(negedge clk); if(q!==0) $fatal;\n",
      "reg rst;", "wire [3:0] q;", ".clk(clk),.rst(rst),.q(q)")

    S("PISO (load a byte, shift out)", "beginner", "uart",
      "clk,rst,load,p[7:0]", "s", "load captures; else shift; s=q[0]",
      "UART TX datapath without the bit FSM (P021 adds it).",
      CLK_FLOP,
      "load while shifting corrupts the frame. s sampled on load edge is old LSB.",
      "8 flops. Place as a row.",
      """(input clk, input rst, input load, input [7:0] p, output s);
  reg [7:0] q;
  assign s = q[0];
  always @(posedge clk) begin
    if (rst) q<=0;
    else if (load) q<=p;
    else q<={1'b0,q[7:1]};
  end
endmodule""",
      "    rst=1; load=0; p=8'hA5; @(posedge clk); rst=0; load=1; @(posedge clk); load=0; @(negedge clk); if(s!==1) $fatal;\n",
      "reg rst,load; reg [7:0] p;", "wire s;", ".clk(clk),.rst(rst),.load(load),.p(p),.s(s)")

    S("SIPO (serial to byte)", "beginner", "uart",
      "clk,rst,din", "q[7:0]", "UART RX cousin",
      "Assemble a byte. Overlap with P010 direction.",
      CLK_FLOP,
      "Wrong shift direction vs the TX. No bit counter — TB must count 8 itself.",
      "Same as shiftreg; IO on din.",
      """(input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) if (rst) q<=0; else q<={din,q[7:1]};
endmodule""",
      "    rst=1; din=0; @(posedge clk); rst=0; din=1; @(posedge clk);\n",
      "reg rst,din;", "wire [7:0] q;", ".clk(clk),.rst(rst),.din(din),.q(q)")

    S("Ring counter (one-hot stepper)", "beginner", "blink",
      "clk,rst", "q[3:0]", "rotate one-hot",
      "Simple sequenced enables (scan, time-mux pads).",
      CLK_FLOP,
      "Reset to 0000 instead of 0001 → stays dead. Two-hots from SEU — no Hamming here.",
      "4 flops. Reset value must be in the netlist (set/reset pin or extra mux).",
      """(input clk, input rst, output reg [3:0] q);
  always @(posedge clk) if (rst) q<=4'b0001; else q<={q[2:0],q[3]};
endmodule""",
      "    rst=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==4'b0010) $fatal;\n",
      "reg rst;", "wire [3:0] q;", ".clk(clk),.rst(rst),.q(q)")

    S("Divide-by-2 (clock divider — careful)", "beginner", "blink",
      "clk,rst", "clk_div", "toggles each posedge",
      "Teaching divider. Do **not** use clk_div as a second chip clock without STA treating it as generated.",
      CLK_FLOP + " clk_div is a data pin unless declared create_generated_clock.",
      "Using clk_div as a clock without SDC → hold/setup lies. 50% duty only if posedge-toggled.",
      "Declare generated clock or keep it as data to a flop enable (better).",
      """(input clk, input rst, output reg clk_div);
  always @(posedge clk) if (rst) clk_div<=0; else clk_div<=~clk_div;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; @(posedge clk); @(posedge clk);\n",
      "reg rst;", "wire clk_div;", ".clk(clk),.rst(rst),.clk_div(clk_div)")

    # 21-40 protocols / mem
    S("UART TX 8N1 (Wafer UART as silicon)", "intermediate", "uart",
      "clk,rst,start,data", "tx,busy", "10-bit shift; idle tx=1; start bit 0",
      "First serial bring-up on a TT board. Same RTL as L06/Wafer.",
      CLK_FLOP + " Lab baud = 1 bit/clk. Real silicon: put P022 baud tick in front.",
      "Sample tx on the start posedge (still 1). start while busy dropped. LSB vs MSB. PCB UART needs a real baud clock.",
      "10 flops + nibble counter. IO: tx pad. STA easy at 50 MHz.",
      """(input clk, input rst, input start, input [7:0] data, output tx, output busy);
  reg [3:0] bit_idx; reg [9:0] sh; reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;
  always @(posedge clk) begin
    if (rst) begin busy_r<=0; bit_idx<=0; sh<=10'h3FF; end
    else if (!busy_r) begin
      if (start) begin sh<={1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end
    end else begin
      sh<={1'b1,sh[9:1]}; bit_idx<=bit_idx+1'b1;
      if (bit_idx==4'd9) busy_r<=0;
    end
  end
endmodule""",
      """    rst=1; start=0; data=8'h41; @(posedge clk); rst=0;
    start=1; @(posedge clk); start=0; @(negedge clk); if(tx!==0) $fatal;
""",
      "reg rst,start; reg [7:0] data;", "wire tx,busy;",
      ".clk(clk),.rst(rst),.start(start),.data(data),.tx(tx),.busy(busy)")

    S("Baud tick (UART prescaler)", "intermediate", "uart",
      "clk,rst", "tick", "tick 1-cycle every DIV clocks",
      "Turns 50 MHz TT clock into 115200-ish. DIV is a parameter in real IP.",
      CLK_FLOP + " tick is a enable, not a clock.",
      "Off-by-one DIV. Using tick as clk (generated clock hell). Drift vs USB-UART bridge.",
      "Keep tick as CE into P021. SDC: no extra clock.",
      """(input clk, input rst, output tick);
  parameter DIV = 4;
  reg [3:0] c;
  assign tick = (c==DIV-1);
  always @(posedge clk) if (rst) c<=0; else c<= tick ? 4'd0 : c+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(6) @(posedge clk);\n",
      "reg rst;", "wire tick;", ".clk(clk),.rst(rst),.tick(tick)")

    S("GPIO MMIO register", "intermediate", "wishbone",
      "clk,rst,we,wdata", "gpio", "we stores pads",
      "Wishbone GPIO slave without the bus FSM — Wafer Wishbone cousin.",
      CLK_FLOP,
      "we not aligned to posedge. CPU thinks store landed. Pin drive strength is a PDK IO cell, not this flop.",
      "8 flops to pads. ESD is in the pad, not RTL.",
      """(input clk, input rst, input we, input [7:0] wdata, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we) gpio<=wdata;
endmodule""",
      "    rst=1; we=0; wdata=8'hA5; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(gpio!==8'hA5) $fatal;\n",
      "reg rst,we; reg [7:0] wdata;", "wire [7:0] gpio;",
      ".clk(clk),.rst(rst),.we(we),.wdata(wdata),.gpio(gpio)")

    S("Wishbone-style GPIO slave with addr", "intermediate", "wishbone",
      "clk,rst,we,addr,data", "gpio", "we&&addr==0 captures",
      "SoC map leaf. Silent drop if addr wrong — #1 firmware bug.",
      CLK_FLOP,
      "addr not 0. Decoder overlap with P025. we pulse 0-time in combo TB.",
      "Decode is combo into CE. STA: addr→gpio next cycle.",
      """(input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we && addr==8'd0) gpio<=data;
endmodule""",
      "    rst=1; we=0; addr=0; data=8'h44; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(gpio!==8'h44) $fatal;\n",
      "reg rst,we; reg [7:0] addr,data;", "wire [7:0] gpio;",
      ".clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.gpio(gpio)")

    C("Address decoder 4 slaves", "intermediate", "wishbone",
      "addr[7:0]", "sel[3:0]", "one-hot by addr[7:6]",
      "SoC interconnect combo. Must be one-hot.",
      "Wrong slice (using [1:0]) stacks slaves. sel used as clocks.",
      "Pure combo. Buffer if fanout to 32 slaves (not here).",
      "(input [7:0] addr, output [3:0] sel);\n  assign sel = 4'b0001 << addr[7:6];\nendmodule",
      "    addr=8'h80; #1; if(sel!==4'b0100) $fatal;\n",
      "reg [7:0] addr;", "wire [3:0] sel;", ".addr(addr),.sel(sel)")

    S("Sync FIFO 8×8", "intermediate", "wishbone",
      "clk,rst,wr,rd,wdata", "rdata,empty,full", "circular buffer, cnt",
      "Clock-domain *same* FIFO. CDC needs P043 instead.",
      CLK_FLOP,
      "wr when full (drop). rd when empty (stale). wr&&rd last-slot cnt order. Uninit mem without initial.",
      "8×8 flops = 64 FFs — large for one TT tile. Prefer SRAM macro on bigger dies.",
      """(input clk, input rst, input wr, input rd, input [7:0] wdata,
   output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr,rptr; reg [3:0] cnt;
  integer i; initial for(i=0;i<8;i=i+1) mem[i]=0;
  assign empty=(cnt==0); assign full=(cnt==8); assign rdata=mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule""",
      "    rst=1; wr=0; rd=0; wdata=8'h22; @(posedge clk); rst=0; wr=1; @(posedge clk); wr=0; rd=1; @(posedge clk);\n",
      "reg rst,wr,rd; reg [7:0] wdata;", "wire [7:0] rdata; wire empty,full;",
      ".clk(clk),.rst(rst),.wr(wr),.rd(rd),.wdata(wdata),.rdata(rdata),.empty(empty),.full(full)")

    S("16×8 RAM (async read)", "intermediate", "wishbone",
      "clk,we,addr,wdata", "rdata", "write posedge; combo read",
      "FPGA BRAM is often sync read (extra cycle) — mismatch if you port this blindly.",
      "Write @ posedge. Read same cycle may be OLD until NBA. Silicon SRAM wrapper differs per node.",
      "Async read + write same addr TB race. X if no initial on Icarus without loop.",
      "16×8=128 FFs. OpenRAM on SKY130 for larger. N3: compiled SRAM + BIST (P099).",
      """(input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr];
  always @(posedge clk) if (we) mem[addr]<=wdata;
endmodule""",
      "    we=1; addr=4'd3; wdata=8'hA5; @(posedge clk); we=0; @(posedge clk); @(negedge clk); if(rdata!==8'hA5) $fatal;\n",
      "reg we; reg [3:0] addr; reg [7:0] wdata;", "wire [7:0] rdata;",
      ".clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata)")

    S("Register file 8×8 1W2R", "intermediate", "pico",
      "clk,we,wa,ra1,ra2,wd", "rd1,rd2", "CPU RF",
      "PicoSoC-style RF. Bypass not included (same-cycle read of wa is old).",
      CLK_FLOP + " reads combo.",
      "wa==ra1 write: TB expecting new data this cycle fails. x0 tied 0 not modeled.",
      "64 FFs + two read muxes — congestion. Real CPU uses SRAM RF at N3.",
      """(input clk, input we, input [2:0] wa, input [2:0] ra1, input [2:0] ra2,
   input [7:0] wd, output [7:0] rd1, output [7:0] rd2);
  reg [7:0] rf [0:7];
  integer i; initial for(i=0;i<8;i=i+1) rf[i]=0;
  assign rd1=rf[ra1]; assign rd2=rf[ra2];
  always @(posedge clk) if (we) rf[wa]<=wd;
endmodule""",
      "    we=1; wa=3'd1; wd=8'h11; ra1=3'd1; ra2=0; @(posedge clk); we=0;\n",
      "reg we; reg [2:0] wa,ra1,ra2; reg [7:0] wd;", "wire [7:0] rd1,rd2;",
      ".clk(clk),.we(we),.wa(wa),.ra1(ra1),.ra2(ra2),.wd(wd),.rd1(rd1),.rd2(rd2)")

    C("Combo ROM boot vectors (IMEM)", "intermediate", "pico",
      "addr[2:0]", "data[15:0]", "constant mux — Pico HELLO cousin",
      "initial/case ROM. Synth to mux/const. Not a flash.",
      "X addr → X fetch → CPU death. Wrong endian of 16-bit ISA.",
      "No clock. Maps to CBs. Don't put 32 KiB of this in combo.",
      """(input [2:0] addr, output [15:0] data);
  assign data = (addr==0)?16'h7148:(addr==1)?16'hD100:(addr==2)?16'h7145:(addr==3)?16'hD100:16'h0000;
endmodule""",
      "    addr=0; #1; if(data!==16'h7148) $fatal;\n",
      "reg [2:0] addr;", "wire [15:0] data;", ".addr(addr),.data(data)",
      clk="No clock. CPU PC flop selects the row.")

    S("Mealy 101 detector", "intermediate", "blink",
      "clk,rst,din", "hit", "hit same cycle as last 1",
      "Protocol matcher. Mealy = faster, glitchier.",
      CLK_FLOP + " hit is combo of state+din — do not clock with hit.",
      "Missing default. Overlap 10101. Registering din turns it Moore (late).",
      "A few flops. STA: din→hit combo.",
      """(input clk, input rst, input din, output hit);
  localparam S0=0,S1=1,S2=2;
  reg [1:0] st,nx;
  assign hit = (st==S2) && din;
  always @(posedge clk) if (rst) st<=S0; else st<=nx;
  always @(*) begin
    nx=st;
    case(st)
      S0: nx=din?S1:S0;
      S1: nx=din?S1:S2;
      S2: nx=din?S1:S0;
      default: nx=S0;
    endcase
  end
endmodule""",
      """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); din=0; @(posedge clk); din=1; @(posedge clk); @(negedge clk); if(hit!==1) $fatal;
""",
      "reg rst,din;", "wire hit;", ".clk(clk),.rst(rst),.din(din),.hit(hit)")

    S("Moore 110 detector", "intermediate", "blink",
      "clk,rst,din", "hit", "hit is a state (late 1 cycle)",
      "Safer outputs (registered). UART busy is Moore-like.",
      CLK_FLOP,
      "TB expecting Mealy timing. Unreachable S3 if reset skips.",
      "Registered out: easier STA.",
      """(input clk, input rst, input din, output hit);
  localparam S0=0,S1=1,S2=2,S3=3;
  reg [1:0] st;
  assign hit=(st==S3);
  always @(posedge clk) begin
    if (rst) st<=S0;
    else case(st)
      S0: st<=din?S1:S0;
      S1: st<=din?S2:S0;
      S2: st<=din?S2:S3;
      S3: st<=din?S1:S0;
      default: st<=S0;
    endcase
  end
endmodule""",
      """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); din=1; @(posedge clk); din=0; @(posedge clk); @(negedge clk); if(hit!==1) $fatal;
""",
      "reg rst,din;", "wire hit;", ".clk(clk),.rst(rst),.din(din),.hit(hit)")

    S("valid/ready skid (1-deep)", "intermediate", "wishbone",
      "clk,rst,valid_i,data_i,ready_o", "ready_i,valid_o,data_o", "store if valid&&ready",
      "AXI-stream baby. NVIDIA/Google on-chip links are this × thousands.",
      CLK_FLOP,
      "valid pulse when !ready_i lost. Both sides 1 required. Double-fire if ready_o stays 1.",
      "One register. Handshake paths are timing-critical at N2.",
      """(input clk, input rst, input valid_i, input [7:0] data_i, input ready_o,
   output ready_i, output valid_o, output [7:0] data_o);
  reg full; reg [7:0] q;
  assign ready_i=~full; assign valid_o=full; assign data_o=q;
  always @(posedge clk) begin
    if (rst) full<=0;
    else begin
      if (valid_i && ready_i) begin q<=data_i; full<=1; end
      if (valid_o && ready_o) full<=0;
    end
  end
endmodule""",
      "    rst=1; valid_i=0; ready_o=0; data_i=8'h11; @(posedge clk); rst=0; valid_i=1; @(posedge clk); valid_i=0; ready_o=1; @(posedge clk);\n",
      "reg rst,valid_i,ready_o; reg [7:0] data_i;", "wire ready_i,valid_o; wire [7:0] data_o;",
      ".clk(clk),.rst(rst),.valid_i(valid_i),.data_i(data_i),.ready_o(ready_o),.ready_i(ready_i),.valid_o(valid_o),.data_o(data_o)")

    S("Round-robin arbiter 2 masters", "intermediate", "wishbone",
      "clk,rst,r0,r1", "g0,g1", "fair grant",
      "Bus fabric. Grants combo here — silicon often registers them.",
      CLK_FLOP + " g* are combo of r* and last — glitchy.",
      "Starve if formula prefers last wrong. Grant as clock = death.",
      "Register grants before using as CE (recommended ECO).",
      """(input clk, input rst, input r0, input r1, output g0, output g1);
  reg last;
  assign g0 = r0 && (!r1 || last==1'b1);
  assign g1 = r1 && (!r0 || last==1'b0);
  always @(posedge clk) if (rst) last<=0; else if (g0) last<=0; else if (g1) last<=1;
endmodule""",
      "    rst=1; r0=0; r1=0; @(posedge clk); rst=0; r0=1; r1=1; @(posedge clk);\n",
      "reg rst,r0,r1;", "wire g0,g1;", ".clk(clk),.rst(rst),.r0(r0),.r1(r1),.g0(g0),.g1(g1)")

    S("AXI-Lite AW handshake sketch", "intermediate", "no",
      "clk,rst,awvalid,awaddr", "awready,latched", "capture when valid&&ready",
      "Industry SoC (NVIDIA CPU complex, Google I/O tiles). Hold valid until ready.",
      CLK_FLOP,
      "1-cycle valid while ready=0 → lost. Deadlock if ready never 1. Not Wafer (protocol).",
      "Need full W/B channels for a real slave (P034 is only AW).",
      """(input clk, input rst, input awvalid, input [7:0] awaddr, output awready, output reg [7:0] latched);
  reg busy;
  assign awready = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; latched<=0; end
    else if (awvalid && awready) begin latched<=awaddr; busy<=1; end
    else busy<=0;
  end
endmodule""",
      "    rst=1; awvalid=0; awaddr=8'h10; @(posedge clk); rst=0; awvalid=1; @(posedge clk);\n",
      "reg rst,awvalid; reg [7:0] awaddr;", "wire awready; wire [7:0] latched;",
      ".clk(clk),.rst(rst),.awvalid(awvalid),.awaddr(awaddr),.awready(awready),.latched(latched)")

    S("SPI master 8-bit (mode-0-ish)", "intermediate", "no",
      "clk,rst,go,dout,miso", "sclk,mosi,done,din", "8 sclk toggles",
      "Flash/sensor. TinyTapeout SPI OLED cousins.",
      CLK_FLOP + " sclk is data toggling at clk/2 — declare generated clock if it clocks a slave on-chip.",
      "Wrong CPOL/CPHA. go while busy. Sample miso on the wrong half.",
      "Off-chip SPI: sclk is a pad, STA to pad delay. On-chip: generated clock.",
      """(input clk, input rst, input go, input [7:0] dout, input miso,
   output reg sclk, output mosi, output done, output reg [7:0] din);
  reg [3:0] n; reg [7:0] sh; reg busy;
  assign mosi=sh[7]; assign done=~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; n<=0; sclk<=0; sh<=0; din<=0; end
    else if (!busy) begin sclk<=0; if (go) begin sh<=dout; busy<=1; n<=0; end end
    else begin
      sclk<=~sclk;
      if (sclk==1) begin
        sh<={sh[6:0],miso}; n<=n+1'b1;
        if (n==4'd7) begin busy<=0; din<={sh[6:0],miso}; end
      end
    end
  end
endmodule""",
      "    rst=1; go=0; dout=8'hA5; miso=0; @(posedge clk); rst=0; go=1; @(posedge clk); go=0; repeat(20) @(posedge clk);\n",
      "reg rst,go,miso; reg [7:0] dout;", "wire sclk,mosi,done; wire [7:0] din;",
      ".clk(clk),.rst(rst),.go(go),.dout(dout),.miso(miso),.sclk(sclk),.mosi(mosi),.done(done),.din(din)")

    S("CRC-8 poly 0x07 byte", "intermediate", "no",
      "clk,rst,valid,data", "crc", "LFSR over a byte",
      "Link checksum. Ethernet/SMBus cousin. `for` unrolls in synth.",
      CLK_FLOP,
      "Wrong init (0 vs 0xFF). Bit reverse. Comparing to a different standard.",
      "Unrolled XOR; area small. Don't leave `for` unsynthesizable (it is synthesizable here).",
      """(input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  function [7:0] nxt; input [7:0] c,d; integer k;
    begin nxt=c^d; for(k=0;k<8;k=k+1) nxt=nxt[7]?((nxt<<1)^8'h07):(nxt<<1); end
  endfunction
  always @(posedge clk) if (rst) crc<=0; else if (valid) crc<=nxt(crc,data);
endmodule""",
      "    rst=1; valid=0; data=8'h31; @(posedge clk); rst=0; valid=1; @(posedge clk); valid=0;\n",
      "reg rst,valid; reg [7:0] data;", "wire [7:0] crc;",
      ".clk(clk),.rst(rst),.valid(valid),.data(data),.crc(crc)")

    S("Stack LIFO 8×8", "intermediate", "wishbone",
      "clk,rst,push,pop,wdata", "rdata,empty", "TOS mem[sp-1]",
      "CPU stack / undo buffer.",
      CLK_FLOP,
      "pop empty. push full. rdata combo of sp — after push need NBA.",
      "Same area warning as FIFO.",
      """(input clk, input rst, input push, input pop, input [7:0] wdata, output [7:0] rdata, output empty);
  reg [7:0] mem [0:7]; reg [3:0] sp;
  assign empty=(sp==0); assign rdata=(sp==0)?8'd0:mem[sp-1];
  always @(posedge clk) begin
    if (rst) sp<=0;
    else if (push && sp!=8) begin mem[sp]<=wdata; sp<=sp+1'b1; end
    else if (pop && sp!=0) sp<=sp-1'b1;
  end
endmodule""",
      "    rst=1; push=0; pop=0; wdata=8'h09; @(posedge clk); rst=0; push=1; @(posedge clk); push=0;\n",
      "reg rst,push,pop; reg [7:0] wdata;", "wire [7:0] rdata; wire empty;",
      ".clk(clk),.rst(rst),.push(push),.pop(pop),.wdata(wdata),.rdata(rdata),.empty(empty)")

    S("Traffic-light FSM (timer)", "intermediate", "blink",
      "clk,rst", "r,y,g", "R-G-Y timed",
      "On-chip sequencer. Off-by-one timer.",
      CLK_FLOP,
      "Timer increments the cycle you switch → first state short. Outputs not one-hot if decode wrong.",
      "Few flops. Pads r,y,g.",
      """(input clk, input rst, output r, output y, output g);
  localparam R=0,G=1,Y=2;
  reg [1:0] st; reg [2:0] tmr;
  assign r=(st==R); assign g=(st==G); assign y=(st==Y);
  always @(posedge clk) begin
    if (rst) begin st<=R; tmr<=0; end
    else if (tmr==3'd4) begin tmr<=0; case(st) R:st<=G; G:st<=Y; default:st<=R; endcase end
    else tmr<=tmr+1'b1;
  end
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(6) @(posedge clk);\n",
      "reg rst;", "wire r,y,g;", ".clk(clk),.rst(rst),.r(r),.y(y),.g(g)")

    S("2FF synchronizer (CDC)", "advanced", "no",
      "clk,rst,async_in", "sync", "sync is async delayed 2 clocks",
      "Every NVIDIA/Google chip has thousands. Single-bit only.",
      "Output valid after **two** posedges. Never 2FF a bus bit-wise (use gray + P043).",
      "One FF only. Checking after one edge. Using async_in as a clock.",
      "Place FFs close. set_false_path -from async_in except the first FF. Max delay on that net.",
      """(input clk, input rst, input async_in, output sync);
  reg ff0,ff1; assign sync=ff1;
  always @(posedge clk) if (rst) begin ff0<=0; ff1<=0; end else begin ff0<=async_in; ff1<=ff0; end
endmodule""",
      "    rst=1; async_in=0; @(posedge clk); rst=0; async_in=1; @(posedge clk); @(posedge clk); @(negedge clk); if(sync!==1) $fatal;\n",
      "reg rst,async_in;", "wire sync;", ".clk(clk),.rst(rst),.async_in(async_in),.sync(sync)")

    S("Reset synchronizer (async assert, sync deassert)", "advanced", "no",
      "clk,rst_n_async", "rst_n_sync", "2FF deassert",
      "PDK-friendly reset. Async assert so power-on is defined.",
      "Deassert takes 2 clocks. Logic using rst_n_sync the release cycle is still in reset.",
      "Releasing and launching data the same cycle. Treating as combo reset on FPGA incorrectly.",
      "Use this to feed sync rst of P006. STA false path on assert.",
      """(input clk, input rst_n_async, output rst_n_sync);
  reg ff0,ff1; assign rst_n_sync=ff1;
  always @(posedge clk or negedge rst_n_async)
    if (!rst_n_async) begin ff0<=0; ff1<=0; end
    else begin ff0<=1'b1; ff1<=ff0; end
endmodule""",
      "    rst_n_async=0; repeat(2) @(posedge clk); rst_n_async=1; @(posedge clk); @(posedge clk); @(negedge clk); if(rst_n_sync!==1) $fatal;\n",
      "reg rst_n_async;", "wire rst_n_sync;", ".clk(clk),.rst_n_async(rst_n_async),.rst_n_sync(rst_n_sync)")

    C("Illegal ICG (clk AND en) — hazard demo", "advanced", "no",
      "clk,en", "gclk", "gclk=clk&en  **do not tape this out as a clock**",
      "Exists to show WHY NVIDIA uses a latch-AND ICG cell from the PDK.",
      "If en falls while clk=1, runt pulse clocks flops extra. Hold/setup chaos. THIS IS THE BUG — replace with P008 clock enable or a real ICG .lib cell.",
      "SDC should never create_clock on gclk from this RTL. OpenLane may still route it — don't.",
      "(input clk, input en, output gclk);\n  assign gclk = clk & en;\nendmodule",
      "    clk=1; en=0; #1; if(gclk!==0) $fatal; en=1; #1; if(gclk!==1) $fatal;\n",
      "reg clk,en;", "wire gclk;", ".clk(clk),.en(en),.gclk(gclk)",
      clk="gclk is a glitchy AND, not a clock tree. Combo.")

    S("Gray-code counter (CDC pointer)", "advanced", "blink",
      "clk,rst", "g[3:0]", "bin++ then bin2gray",
      "Async FIFO pointers (P043). One-bit change per step.",
      CLK_FLOP,
      "Sending binary pointers across CDC (multi-bit skew). Off-by-one gray table.",
      "4 flops + xor combo. False path to the other domain except 2FF.",
      """(input clk, input rst, output [3:0] g);
  reg [3:0] b;
  assign g = b ^ (b>>1);
  always @(posedge clk) if (rst) b<=0; else b<=b+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; @(posedge clk);\n",
      "reg rst;", "wire [3:0] g;", ".clk(clk),.rst(rst),.g(g)")

    S("Async FIFO pointers (2-clk sketch, one clk in TB)", "advanced", "no",
      "clk,rst,wr,rd,wdata", "rdata,empty,full", "gray ptr FIFO on ONE clock (structure for two)",
      "Real async FIFO duplicates this with 2FF of gray wptr into read domain. TB uses one clk as a structural test.",
      CLK_FLOP + " Dual-clock version needs two create_clock and set_clock_groups -asynchronous.",
      "Using binary ptrs across domains. Full/empty calculated in the wrong domain.",
      "OpenLane: two clocks in SDC. This TB is structural only.",
      """(input clk, input rst, input wr, input rd, input [7:0] wdata, output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr,rptr; reg [3:0] cnt;
  integer i; initial for(i=0;i<8;i=i+1) mem[i]=0;
  assign empty=(cnt==0); assign full=(cnt==8); assign rdata=mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule""",
      "    rst=1; wr=0; rd=0; wdata=8'h77; @(posedge clk); rst=0; wr=1; @(posedge clk); wr=0;\n",
      "reg rst,wr,rd; reg [7:0] wdata;", "wire [7:0] rdata; wire empty,full;",
      ".clk(clk),.rst(rst),.wr(wr),.rd(rd),.wdata(wdata),.rdata(rdata),.empty(empty),.full(full)")

    S("Watchdog timer", "intermediate", "blink",
      "clk,rst,kick", "bite", "counts down; kick reloads; bite if 0",
      "SoC safety. NVIDIA GPU has many cousins (SM hang detect).",
      CLK_FLOP,
      "kick never from firmware → false reset. Too short timeout at 50 MHz vs 1 GHz (reload value is in **cycles**, retune per node).",
      "Timeout constant is node/clock dependent — SDC period does not change the count.",
      """(input clk, input rst, input kick, output bite);
  reg [3:0] t;
  assign bite = (t==0);
  always @(posedge clk) begin
    if (rst || kick) t<=4'hF;
    else if (t!=0) t<=t-1'b1;
  end
endmodule""",
      "    rst=1; kick=0; @(posedge clk); rst=0; repeat(16) @(posedge clk); @(negedge clk); if(bite!==1) $fatal;\n",
      "reg rst,kick;", "wire bite;", ".clk(clk),.rst(rst),.kick(kick),.bite(bite)")

    S("Prescaler 8-bit (1 Hz from fast clk — small DIV)", "intermediate", "blink",
      "clk,rst", "tick", "tick every 16 clocks (toy)",
      "Board LED blink from 50 MHz would need 26-bit; we toy DIV=16.",
      CLK_FLOP,
      "Real 1 Hz at 50 MHz is 50e6 — 26-bit counter; this is the pattern. Overflow if you use 8-bit for 50e6.",
      "Width of the counter is a **spec vs node/clock** issue, not Boolean.",
      """(input clk, input rst, output tick);
  reg [3:0] c;
  assign tick=(c==4'hF);
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(16) @(posedge clk);\n",
      "reg rst;", "wire tick;", ".clk(clk),.rst(rst),.tick(tick)")

    S("MMIO UART kick (CPU store → start pulse)", "intermediate", "uart",
      "clk,rst,we,wdata", "start,data", "we pulses start 1 cycle",
      "Glue PicoSoC OUT/UART to P021.",
      CLK_FLOP + " start is a pulse — UART must capture it that edge.",
      "UART misses start if it looks the cycle after. Double-store.",
      "Tiny. Integrate in P052.",
      """(input clk, input rst, input we, input [7:0] wdata, output reg start, output reg [7:0] data);
  always @(posedge clk) begin
    if (rst) begin start<=0; data<=0; end
    else begin start<=we; if (we) data<=wdata; end
  end
endmodule""",
      "    rst=1; we=0; wdata=8'h48; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(data!==8'h48||start!==1) $fatal;\n",
      "reg rst,we; reg [7:0] wdata;", "wire start; wire [7:0] data;",
      ".clk(clk),.rst(rst),.we(we),.wdata(wdata),.start(start),.data(data)")

    S("LFSR-8 (PRNG / BIST)", "intermediate", "blink",
      "clk,rst,en", "q", "x^8+x^6+x^5+x^4+1 taps toy",
      "DFT / dither. Don't use as crypto.",
      CLK_FLOP,
      "All-zero lock if reset to 0 (we reset to 1). Wrong taps → short period.",
      "8 flops + xor. Scan (P064) can seed it.",
      """(input clk, input rst, input en, output reg [7:0] q);
  wire fb = q[7]^q[5]^q[4]^q[3];
  always @(posedge clk) begin
    if (rst) q<=8'h1;
    else if (en) q<={q[6:0],fb};
  end
endmodule""",
      "    rst=1; en=0; @(posedge clk); rst=0; en=1; @(posedge clk);\n",
      "reg rst,en;", "wire [7:0] q;", ".clk(clk),.rst(rst),.en(en),.q(q)")

    S("PC + increment / load (CPU fetch)", "advanced", "pico",
      "clk,rst,load,tgt", "pc", "rst 0; load? tgt : pc+1",
      "Fetch datapath. Jump vs +1 last-NBA-wins bug.",
      CLK_FLOP,
      "if(load) pc<=tgt; pc<=pc+1 both → never jumps. X pc fetches garbage ROM.",
      "5–32 flops at N3. Here 4 bits.",
      """(input clk, input rst, input load, input [3:0] tgt, output reg [3:0] pc);
  always @(posedge clk) begin
    if (rst) pc<=0;
    else if (load) pc<=tgt;
    else pc<=pc+1'b1;
  end
endmodule""",
      "    rst=1; load=0; tgt=0; @(posedge clk); rst=0; repeat(3) @(posedge clk); @(negedge clk); if(pc!==3) $fatal;\n",
      "reg rst,load; reg [3:0] tgt;", "wire [3:0] pc;",
      ".clk(clk),.rst(rst),.load(load),.tgt(tgt),.pc(pc)")

    C("Pico-like instruction decode", "advanced", "pico",
      "ir[15:0]", "op,rd,rs,rt,imm", "bitfields",
      "Must match boot ROM packing. Wafer PicoSoC slices.",
      "Wrong slice on LDI imm. No clock — bugs are silent wrong ops.",
      "Combo. STA into ALU/RF muxes.",
      """(input [15:0] ir, output [3:0] op, output [3:0] rd, output [3:0] rs, output [3:0] rt, output [7:0] imm);
  assign op=ir[15:12]; assign rd=ir[11:8]; assign rs=ir[7:4]; assign rt=ir[3:0]; assign imm=ir[7:0];
endmodule""",
      "    ir=16'h7148; #1; if(op!==4'h7||imm!==8'h48) $fatal;\n",
      "reg [15:0] ir;", "wire [3:0] op,rd,rs,rt; wire [7:0] imm;",
      ".ir(ir),.op(op),.rd(rd),.rs(rs),.rt(rt),.imm(imm)",
      clk="Combo decode. PC flop is elsewhere (P048).")

    S("ALU + writeback flop", "advanced", "pico",
      "clk,rst,we,op,a,b", "y", "execute then optional capture",
      "Execute pipestage. Combo ALU + WB flop — first pipeline.",
      CLK_FLOP + " y is registered; combinational ALU inside.",
      "we=0 still expecting y to move. op default.",
      "Critical path combo ALU into the flop — *the* STA path of a tiny CPU.",
      """(input clk, input rst, input we, input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  wire [7:0] r = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(a|b);
  always @(posedge clk) if (rst) y<=0; else if (we) y<=r;
endmodule""",
      "    rst=1; we=0; op=0; a=8'd2; b=8'd3; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(y!==5) $fatal;\n",
      "reg rst,we; reg [1:0] op; reg [7:0] a,b;", "wire [7:0] y;",
      ".clk(clk),.rst(rst),.we(we),.op(op),.a(a),.b(b),.y(y)")

    S("Tiny 3-instruction CPU (LDI/ADD/OUT)", "advanced", "pico",
      "clk,rst", "gpio,pc", "ROM: LDI 5; ADD; OUT → gpio=10",
      "Minimal tape-outable core. Same idea as Wafer PicoSoC HELLO, smaller ROM.",
      CLK_FLOP + " one instr/cycle. imem combo from pc.",
      "HALT not stopping. Decode vs ROM packing. gpio check too early (need 3+ clocks).",
      "Fits a TT tile. STA: combo ROM+ALU. Don't grow ROM without pipelining fetch.",
      """(input clk, input rst, output reg [7:0] gpio, output [1:0] pc);
  reg [1:0] pc_r; reg [7:0] r0; assign pc=pc_r;
  reg [15:0] rom [0:3];
  initial begin rom[0]=16'h7005; rom[1]=16'h0000; rom[2]=16'hC000; rom[3]=16'hF000; end
  wire [3:0] op=rom[pc_r][15:12]; wire [7:0] imm=rom[pc_r][7:0];
  always @(posedge clk) begin
    if (rst) begin pc_r<=0; r0<=0; gpio<=0; end
    else case(op)
      4'h7: begin r0<=imm; pc_r<=pc_r+1'b1; end
      4'h0: begin r0<=r0+r0; pc_r<=pc_r+1'b1; end
      4'hC: begin gpio<=r0; pc_r<=pc_r+1'b1; end
      default: pc_r<=pc_r;
    endcase
  end
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(6) @(posedge clk); @(negedge clk); if(gpio!==8'd10) $fatal;\n",
      "reg rst;", "wire [7:0] gpio; wire [1:0] pc;", ".clk(clk),.rst(rst),.gpio(gpio),.pc(pc)")

    S("SoC stub HELLO-A + GPIO 0xA5", "advanced", "pico",
      "clk,rst", "gpio,uart_char,uart_stb", "ROM stepper: 'A' then gpio=A5",
      "Wafer PicoSoC contract in 4 states. Bring-up signature.",
      CLK_FLOP + " uart_stb is 1-cycle — TB must catch the edge.",
      "Sampling uart only at the end. rst skipped. Matching Wafer printable filter.",
      "Integrate P021 for real tx pad. TT: uart_stb+char on uo_out mux.",
      """(input clk, input rst, output reg [7:0] gpio, output reg [7:0] uart_char, output reg uart_stb);
  reg [1:0] pc;
  always @(posedge clk) begin
    if (rst) begin pc<=0; gpio<=0; uart_char<=0; uart_stb<=0; end
    else begin
      uart_stb<=0;
      case(pc)
        2'd0: begin uart_char<=8'h41; pc<=2'd1; end
        2'd1: begin uart_stb<=1; pc<=2'd2; end
        2'd2: begin gpio<=8'hA5; pc<=2'd3; end
        default: pc<=pc;
      endcase
    end
  end
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(5) @(posedge clk); @(negedge clk); if(gpio!==8'hA5) $fatal;\n",
      "reg rst;", "wire [7:0] gpio,uart_char; wire uart_stb;",
      ".clk(clk),.rst(rst),.gpio(gpio),.uart_char(uart_char),.uart_stb(uart_stb)")

    C("RV32I ALU slice", "advanced", "no",
      "op,a,b [31:0]", "y[31:0]", "ADD/SUB/AND/OR/XOR/SLT",
      "PicoRV32/Wally/NVIDIA RISC-V management CPU cousin. Combo.",
      "32-bit TB driving only 8 bits (X in high). SLT unsigned vs signed (ISA).",
      "Wide combo — 130 nm @50 MHz maybe; N2 GHz needs pipe (P054). Wafer: too wide / SV-ish, lab is 8-bit.",
      """(input [2:0] op, input [31:0] a, input [31:0] b, output [31:0] y);
  assign y = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(op==3)?(a|b):(op==4)?(a^b):(op==5)?{31'd0,a<b}:a;
endmodule""",
      "    op=0; a=32'd5; b=32'd6; #1; if(y!==32'd11) $fatal;\n",
      "reg [2:0] op; reg [31:0] a,b;", "wire [31:0] y;",
      ".op(op),.a(a),.b(b),.y(y)")

    S("3-stage pipe (F/E/W toy)", "advanced", "pico",
      "clk,rst,din", "dout", "three flops: classic pipeline latency=3",
      "Why NVIDIA tensor pipes have latency. Same Boolean, later Q.",
      CLK_FLOP + " dout is din delayed 3 posedges.",
      "Checking dout too early. Flush/reset not clearing all stages.",
      "Hold between stages. Density fine.",
      """(input clk, input rst, input [7:0] din, output [7:0] dout);
  reg [7:0] s0,s1,s2; assign dout=s2;
  always @(posedge clk) begin
    if (rst) begin s0<=0;s1<=0;s2<=0; end
    else begin s0<=din; s1<=s0; s2<=s1; end
  end
endmodule""",
      "    rst=1; din=8'h5A; @(posedge clk); rst=0; din=8'h5A; repeat(3) @(posedge clk); @(negedge clk); if(dout!==8'h5A) $fatal;\n",
      "reg rst; reg [7:0] din;", "wire [7:0] dout;",
      ".clk(clk),.rst(rst),.din(din),.dout(dout)")

    S("Direct-mapped cache tag (4 lines)", "advanced", "no",
      "clk,rst,we,addr,wdata", "hit,rdata", "hit if valid&&tag",
      "CPU L1 cartoon. NVIDIA has huge caches; this is the hit equation.",
      CLK_FLOP + " hit combo from current addr and old tags until NBA.",
      "False hit if rst skipped. Write cycle hit=0 until NBA. Index collision evicts.",
      "Tag RAM as FFs. Real L1 is SRAM + ECC (P063).",
      """(input clk, input rst, input we, input [7:0] addr, input [7:0] wdata, output hit, output [7:0] rdata);
  reg [3:0] valid; reg [5:0] tag [0:3]; reg [7:0] data [0:3];
  wire [1:0] idx=addr[1:0]; wire [5:0] tg=addr[7:2];
  assign hit=valid[idx] && (tag[idx]==tg); assign rdata=data[idx];
  always @(posedge clk) begin
    if (rst) valid<=0;
    else if (we) begin valid[idx]<=1; tag[idx]<=tg; data[idx]<=wdata; end
  end
endmodule""",
      "    rst=1; we=0; addr=8'h10; wdata=8'hAB; @(posedge clk); rst=0; we=1; @(posedge clk); we=0; @(posedge clk);\n",
      "reg rst,we; reg [7:0] addr,wdata;", "wire hit; wire [7:0] rdata;",
      ".clk(clk),.rst(rst),.we(we),.addr(addr),.wdata(wdata),.hit(hit),.rdata(rdata)")

    S("Scoreboard 4 busy bits", "advanced", "pico",
      "clk,rst,set,clr,idx", "busy", "issue/writeback",
      "Out-of-order toy. NVIDIA scoreboards are this idea at warp scale.",
      CLK_FLOP,
      "set+clr same idx: last wins. Don't issue if busy[rd].",
      "4 flops. Protocol is the spec.",
      """(input clk, input rst, input set, input clr, input [1:0] idx, output [3:0] busy);
  reg [3:0] b; assign busy=b;
  always @(posedge clk) begin
    if (rst) b<=0;
    else begin if (set) b[idx]<=1; if (clr) b[idx]<=0; end
  end
endmodule""",
      "    rst=1; set=0; clr=0; idx=2'd1; @(posedge clk); rst=0; set=1; @(posedge clk); set=0; @(negedge clk); if(busy[1]!==1) $fatal;\n",
      "reg rst,set,clr; reg [1:0] idx;", "wire [3:0] busy;",
      ".clk(clk),.rst(rst),.set(set),.clr(clr),.idx(idx),.busy(busy)")

    S("TPU PE MAC weight-stationary", "advanced", "no",
      "clk,rst,load_w,w,a,psum_in", "psum_out,a_out", "load then MAC; a hops east",
      "Google TPU MXU cell cartoon. tiny-tpu / L09.",
      CLK_FLOP + " load cycle skips MAC. Next: psum<=psum_in+a*wreg (1-cycle).",
      "MAC on load cycle. unsigned* on signed. psum 16-bit wrap. 2×2 needs psum chained (P059).",
      "DSP-like; SKY130 no DSP — adder array. N2: still want this registered.",
      """(input clk, input rst, input load_w, input signed [7:0] w, input signed [7:0] a,
   input signed [15:0] psum_in, output reg signed [15:0] psum_out, output reg signed [7:0] a_out);
  reg signed [7:0] wreg;
  always @(posedge clk) begin
    if (rst) begin wreg<=0; psum_out<=0; a_out<=0; end
    else if (load_w) wreg<=w;
    else begin psum_out<=psum_in+(a*wreg); a_out<=a; end
  end
endmodule""",
      """    rst=1; load_w=0; w=8'sd2; a=8'sd3; psum_in=0; @(posedge clk); rst=0;
    load_w=1; @(posedge clk); load_w=0; @(posedge clk); @(negedge clk); if(psum_out!==16'sd6) $fatal;
""",
      "reg rst,load_w; reg signed [7:0] w,a; reg signed [15:0] psum_in;",
      "wire signed [15:0] psum_out; wire signed [7:0] a_out;",
      ".clk(clk),.rst(rst),.load_w(load_w),.w(w),.a(a),.psum_in(psum_in),.psum_out(psum_out),.a_out(a_out)")

    C("ReLU INT16", "advanced", "no",
      "x signed 16", "y", "y=x<0?0:x",
      "TPU activation. Combo.",
      "Unsigned compare never negative. Wafer: signed not in subset.",
      "One mux. After P057 in the drain pipe.",
      "(input signed [15:0] x, output signed [15:0] y);\n  assign y = (x<0) ? 16'sd0 : x;\nendmodule",
      "    x=-16'sd3; #1; if(y!==0) $fatal; x=16'sd4; #1; if(y!==16'sd4) $fatal;\n",
      "reg signed [15:0] x;", "wire signed [15:0] y;", ".x(x),.y(y)")

    S("2×2 MAC array (teaching, not full systolic add)", "advanced", "no",
      "clk,rst,load,a0,a1,w00..w11", "c00..c11", "c_ij=a_i*w_ij after load",
      "TinyTinyTPU cartoon. Full systolic must chain psum_in (P057).",
      CLK_FLOP + " load then one compute.",
      "Expecting C=A×B with neighbor adds — not this wrapper. signed overflow.",
      "4 muls — big on 130 nm. TT: maybe 2×2 int4 instead.",
      """(input clk, input rst, input load,
   input signed [7:0] a0, input signed [7:0] a1,
   input signed [7:0] w00, input signed [7:0] w01, input signed [7:0] w10, input signed [7:0] w11,
   output signed [15:0] c00, output signed [15:0] c01, output signed [15:0] c10, output signed [15:0] c11);
  reg signed [7:0] wr00,wr01,wr10,wr11;
  reg signed [15:0] p00,p01,p10,p11;
  assign c00=p00; assign c01=p01; assign c10=p10; assign c11=p11;
  always @(posedge clk) begin
    if (rst) begin wr00<=0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end
    else if (load) begin wr00<=w00; wr01<=w01; wr10<=w10; wr11<=w11; end
    else begin p00<=a0*wr00; p01<=a0*wr01; p10<=a1*wr10; p11<=a1*wr11; end
  end
endmodule""",
      "    rst=1; load=0; a0=1;a1=1; w00=2;w01=0;w10=0;w11=2; @(posedge clk); rst=0; load=1; @(posedge clk); load=0; @(posedge clk);\n",
      "reg rst,load; reg signed [7:0] a0,a1,w00,w01,w10,w11;",
      "wire signed [15:0] c00,c01,c10,c11;",
      ".clk(clk),.rst(rst),.load(load),.a0(a0),.a1(a1),.w00(w00),.w01(w01),.w10(w10),.w11(w11),.c00(c00),.c01(c01),.c10(c10),.c11(c11)")

    C("Quantize 16→8 sat+shift", "advanced", "no",
      "x[15:0]", "q[7:0]", "sat(x>>>4) to int8",
      "TPU/NVIDIA tensor scale. Combo.",
      ">>> arithmetic vs >> logical. Sat bounds ±128/127.",
      "After MAC. STA with P057/P058.",
      """(input signed [15:0] x, output signed [7:0] q);
  wire signed [15:0] s = x >>> 4;
  assign q = (s>127)?8'sd127:(s<-128)?-8'sd128:s[7:0];
endmodule""",
      "    x=16'sd16; #1; if(q!==8'sd1) $fatal;\n",
      "reg signed [15:0] x;", "wire signed [7:0] q;", ".x(x),.q(q)")

    S("Accumulator MAC (inner product)", "advanced", "no",
      "clk,rst,a,w", "p", "p<=p+a*w",
      "Dot-product leaf. Clear via rst (or add a clr pin in a real NPU).",
      CLK_FLOP,
      "Never clear p between vectors. Width of p too small.",
      "Pipeline mul if STA fails.",
      """(input clk, input rst, input signed [7:0] a, input signed [7:0] w, output reg signed [19:0] p);
  always @(posedge clk) if (rst) p<=0; else p<=p+(a*w);
endmodule""",
      "    rst=1; a=2; w=3; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(p!==20'sd6) $fatal;\n",
      "reg rst; reg signed [7:0] a,w;", "wire signed [19:0] p;",
      ".clk(clk),.rst(rst),.a(a),.w(w),.p(p)")

    C("Parity bit on a byte (link)", "intermediate", "alu",
      "d[7:0]", "p", "p=^d",
      "Cheap ECC cousin. Memory parity (P063).",
      "Even vs odd. Forgetting p on the bus.",
      "One xor tree.",
      "(input [7:0] d, output p);\n  assign p = ^d;\nendmodule",
      "    d=8'b0000_0001; #1; if(p!==1) $fatal;\n",
      "reg [7:0] d;", "wire p;", ".d(d),.p(p)")

    S("Memory with parity write", "advanced", "wishbone",
      "clk,we,addr,wdata", "rdata,bad", "store parity; bad if mismatch",
      "Soft-error detect. NVIDIA HBM has real ECC; this is 8+1.",
      CLK_FLOP,
      "TB not initializing parity. Checking bad in the write cycle.",
      "9 bits ×16. Area.",
      """(input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata, output bad);
  reg [8:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr][7:0];
  assign bad = mem[addr][8] != ^mem[addr][7:0];
  always @(posedge clk) if (we) mem[addr] <= {^wdata, wdata};
endmodule""",
      "    we=1; addr=0; wdata=8'h3C; @(posedge clk); we=0; @(posedge clk);\n",
      "reg we; reg [3:0] addr; reg [7:0] wdata;", "wire [7:0] rdata; wire bad;",
      ".clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata),.bad(bad)")

    S("Scan-flop sketch (mux D vs SI)", "advanced", "no",
      "clk,rst,se,d,si", "q", "se selects scan in",
      "DFT. NVIDIA production test. Mux-D scan.",
      CLK_FLOP + " se is a chip-wide mode; treat as false path from si in functional STA.",
      "se=1 in functional mode shifts secrets. Hold on scan chain (long). Don't forget se pin on TT (tie 0).",
      "set_case_analysis 0 se for functional STA.",
      """(input clk, input rst, input se, input d, input si, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<= se ? si : d;
endmodule""",
      "    rst=1; se=0; d=1; si=0; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1) $fatal;\n",
      "reg rst,se,d,si;", "wire q;", ".clk(clk),.rst(rst),.se(se),.d(d),.si(si),.q(q)")

    S("Glitch-free clock mux (toggle FF style toy)", "advanced", "no",
      "clk,rst,sel", "q_sel", "registered select — NOT a glitch-free ICG, but safer than combo mux of clocks",
      "Never combo-mux two clocks. Register sel on clk (still not a production glitch-free mux).",
      CLK_FLOP,
      "Muxing clk0/clk1 with combo sel = runt clocks. This project only registers sel as data.",
      "Use PDK clock-mux cell at N3. Here we only show registered select.",
      """(input clk, input rst, input sel, output reg q_sel);
  always @(posedge clk) if (rst) q_sel<=0; else q_sel<=sel;
endmodule""",
      "    rst=1; sel=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q_sel!==1) $fatal;\n",
      "reg rst,sel;", "wire q_sel;", ".clk(clk),.rst(rst),.sel(sel),.q_sel(q_sel)")

    S("Bus timeout (we without ack)", "advanced", "wishbone",
      "clk,rst,we", "timeout", "if we stays 1 for 8 clocks",
      "SoC hang detect. Cousin of P045.",
      CLK_FLOP,
      "False timeout if we is level-held by spec. Threshold is in cycles — retune per clk freq/node.",
      "Tiny FSM. Firmware-visible bit in a real map.",
      """(input clk, input rst, input we, output timeout);
  reg [3:0] c;
  assign timeout=(c==4'd8);
  always @(posedge clk) begin
    if (rst || !we) c<=0;
    else if (c!=4'd8) c<=c+1'b1;
  end
endmodule""",
      "    rst=1; we=0; @(posedge clk); rst=0; we=1; repeat(8) @(posedge clk); @(negedge clk); if(timeout!==1) $fatal;\n",
      "reg rst,we;", "wire timeout;", ".clk(clk),.rst(rst),.we(we),.timeout(timeout)")

    S("IRQ mask + pending", "advanced", "wishbone",
      "clk,rst,irq_in,mask,ack", "irq_out,pend", "pend<=(pend|irq)&~ack; irq_out=|(pend&~mask)",
      "PLIC baby. SoC.",
      CLK_FLOP,
      "ack same cycle as irq_in drop. mask polarity (1=mask off).",
      "8 flops. Combo or-reduce to irq_out — STA to CPU.",
      """(input clk, input rst, input [3:0] irq_in, input [3:0] mask, input [3:0] ack, output irq_out, output [3:0] pend);
  reg [3:0] p; assign pend=p; assign irq_out = |(p & ~mask);
  always @(posedge clk) if (rst) p<=0; else p <= (p | irq_in) & ~ack;
endmodule""",
      "    rst=1; irq_in=0; mask=0; ack=0; @(posedge clk); rst=0; irq_in=4'b0001; @(posedge clk); irq_in=0; @(negedge clk); if(irq_out!==1) $fatal;\n",
      "reg rst; reg [3:0] irq_in,mask,ack;", "wire irq_out; wire [3:0] pend;",
      ".clk(clk),.rst(rst),.irq_in(irq_in),.mask(mask),.ack(ack),.irq_out(irq_out),.pend(pend)")

    S("Simple timer MMIO", "advanced", "wishbone",
      "clk,rst,we,wdata", "cnt,irq", "free running; irq when cnt==wdata latch",
      "OS tick. Compare match.",
      CLK_FLOP,
      "Never write the match register. irq level vs pulse (here pulse 1 cycle when equal).",
      "8-bit toy. 32-bit in real SoC — width is a spec, same RTL pattern.",
      """(input clk, input rst, input we, input [7:0] wdata, output [7:0] cnt, output irq);
  reg [7:0] c,m;
  assign cnt=c; assign irq=(c==m);
  always @(posedge clk) begin
    if (rst) begin c<=0; m<=8'hFF; end
    else begin c<=c+1'b1; if (we) m<=wdata; end
  end
endmodule""",
      "    rst=1; we=0; wdata=8'd3; @(posedge clk); rst=0; we=1; @(posedge clk); we=0; repeat(4) @(posedge clk);\n",
      "reg rst,we; reg [7:0] wdata;", "wire [7:0] cnt; wire irq;",
      ".clk(clk),.rst(rst),.we(we),.wdata(wdata),.cnt(cnt),.irq(irq)")

    C("Min/max unsigned 8", "beginner", "alu",
      "a,b", "mn,mx", "combinational min and max",
      "Sorting networks / pooling in NPUs.",
      "Signed data on unsigned < .",
      "Two comparators.",
      """(input [7:0] a, input [7:0] b, output [7:0] mn, output [7:0] mx);
  assign mn = (a<b)?a:b; assign mx=(a>b)?a:b;
endmodule""",
      "    a=8'd3; b=8'd9; #1; if(mn!==3||mx!==9) $fatal;\n",
      "reg [7:0] a,b;", "wire [7:0] mn,mx;", ".a(a),.b(b),.mn(mn),.mx(mx)")

    C("Barrel shift left 8", "beginner", "alu",
      "a,sh[2:0]", "y", "y=a<<sh",
      "CPU shifter. Combo muxes.",
      "sh>=8 is 0. Arithmetic vs logical (this is logical shl).",
      "Depth of muxes — pipeline at GHz (P054).",
      "(input [7:0] a, input [2:0] sh, output [7:0] y);\n  assign y = a << sh;\nendmodule",
      "    a=8'h01; sh=3; #1; if(y!==8'h08) $fatal;\n",
      "reg [7:0] a; reg [2:0] sh;", "wire [7:0] y;", ".a(a),.sh(sh),.y(y)")

    C("Leading-zero count 8", "intermediate", "alu",
      "a", "n[3:0]", "normalize / FP cousin",
      "FP adders and codecs. Priority encoder of zeros.",
      "a=0 → 8 not 7. Off-by-one.",
      "Combo chain.",
      """(input [7:0] a, output [3:0] n);
  assign n=a[7]?0:a[6]?1:a[5]?2:a[4]?3:a[3]?4:a[2]?5:a[1]?6:a[0]?7:8;
endmodule""",
      "    a=8'h10; #1; if(n!==4'd3) $fatal;\n",
      "reg [7:0] a;", "wire [3:0] n;", ".a(a),.n(n)")

    S("Hazard: combo loop (illegal) — documented fail", "advanced", "no",
      "clk,rst,en", "q", "LEGAL version: registered toggle; README explains the illegal assign q=~q",
      "We do **not** emit `assign q=~q` (hangs sim). This legal toggle shows the *intended* T-flop. Failure analysis: a combo loop fails Verilator UNOPTFLAT and Wafer settle cap.",
      CLK_FLOP,
      "If you write assign q=~q the sim never finishes — that is the failure this project documents.",
      "Lint must be clean. Combo loops are a synth disaster at any nm.",
      """(input clk, input rst, input en, output reg q);
  always @(posedge clk) if (rst) q<=0; else if (en) q<=~q;
endmodule""",
      "    rst=1; en=0; @(posedge clk); rst=0; en=1; @(posedge clk); @(posedge clk);\n",
      "reg rst,en;", "wire q;", ".clk(clk),.rst(rst),.en(en),.q(q)")

    S("TinyTapeout-style IO mux (sel pads)", "intermediate", "blink",
      "clk,rst,sel,led,tx", "uo[7:0]", "sel picks counter vs UART nibble on pins",
      "How a TT tile exposes two functions on 8 pads.",
      CLK_FLOP + " uo is registered to avoid pad glitches.",
      "sel changing mid-frame. Unregistered mux clocking analog scope looks noisy (we register).",
      "Register before pads — STA to output delay.",
      """(input clk, input rst, input sel, input [7:0] led, input tx, output reg [7:0] uo);
  always @(posedge clk) begin
    if (rst) uo<=0;
    else uo <= sel ? {7'd0, tx} : led;
  end
endmodule""",
      "    rst=1; sel=0; led=8'h3; tx=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(uo!==8'h3) $fatal;\n",
      "reg rst,sel,tx; reg [7:0] led;", "wire [7:0] uo;",
      ".clk(clk),.rst(rst),.sel(sel),.led(led),.tx(tx),.uo(uo)")

    S("ASIC top wrapper (clk,rst,gpio) integrating counter", "advanced", "blink",
      "clk,rst", "gpio", "instantiates the blinker — hierarchy for OpenLane top",
      "OpenLane `top` module. NVIDIA chips are hierarchy × 1e6; this is 1 instance.",
      CLK_FLOP,
      "Wrong top name in config.json. Flatten vs hierarchy for LVS pin names.",
      "config.json DESIGN_NAME=dut. Don't leave extra ports undriven.",
      """(input clk, input rst, output [7:0] gpio);
  reg [7:0] led;
  assign gpio = led;
  always @(posedge clk) if (rst) led<=0; else led<=led+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(4) @(posedge clk);\n",
      "reg rst;", "wire [7:0] gpio;", ".clk(clk),.rst(rst),.gpio(gpio)")

    S("Signoff checklist dummy (heartbeat + parity)", "advanced", "blink",
      "clk,rst", "hb,alive_par", "heartbeat toggle; parity of a counter — bring-up signature",
      "First ATE pattern: toggling pin + known parity. NVIDIA uses much richer BIST; same idea.",
      CLK_FLOP,
      "No toggle → clk/rst board issue (not RTL). Parity wrong → stuck-at on cnt.",
      "Put hb on a pad. DRC: nothing special. This is the 'did silicon life' test.",
      """(input clk, input rst, output hb, output alive_par);
  reg [7:0] c;
  assign hb=c[0]; assign alive_par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);\n",
      "reg rst;", "wire hb,alive_par;", ".clk(clk),.rst(rst),.hb(hb),.alive_par(alive_par)")

    S("Multi-cycle path toy (valid every 4)", "advanced", "no",
      "clk,rst,din", "dout,valid", "capture din every 4 clocks",
      "STA: set_multicycle_path 4. If you forget, setup fails at N2.",
      CLK_FLOP + " valid pulses every 4. dout stable between.",
      "SDC still 1-cycle → false STA fail. Or MCP=4 but data actually 1-cycle → silicon fail.",
      "Document MCP in the README *and* SDC. This is a node-portable STA issue.",
      """(input clk, input rst, input [7:0] din, output reg [7:0] dout, output valid);
  reg [1:0] ph;
  assign valid = (ph==2'd3);
  always @(posedge clk) begin
    if (rst) begin ph<=0; dout<=0; end
    else begin
      ph<=ph+1'b1;
      if (ph==2'd3) dout<=din;
    end
  end
endmodule""",
      "    rst=1; din=8'h81; @(posedge clk); rst=0; repeat(5) @(posedge clk);\n",
      "reg rst; reg [7:0] din;", "wire [7:0] dout; wire valid;",
      ".clk(clk),.rst(rst),.din(din),.dout(dout),.valid(valid)")

    S("Hold-danger: async input into one flop (bad CDC)", "advanced", "no",
      "clk,rst,async_in", "q", "1FF sample — metastability demo (legal RTL, bad CDC)",
      "Contrast with P039 (2FF). NVIDIA would never ship this for async buttons.",
      CLK_FLOP + " q may be metastable — sim will not show that (0/1 only).",
      "FAILURE IS SILICON-ONLY: sim passes, chip rarely samples wrong. That's why we still write P039.",
      "set_false_path doesn't fix metastability. Use 2FF.",
      """(input clk, input rst, input async_in, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<=async_in;
endmodule""",
      "    rst=1; async_in=0; @(posedge clk); rst=0; async_in=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;\n",
      "reg rst,async_in;", "wire q;", ".clk(clk),.rst(rst),.async_in(async_in),.q(q)")

    S("Output registered UART bit (pad flop)", "intermediate", "uart",
      "clk,rst,tx_i", "tx_o", "extra flop before pad — I/O delay control",
      "OpenLane output delay; NVIDIA has output DDR PHYs. Same idea: flop at the edge.",
      CLK_FLOP + " tx_o is tx_i delayed 1.",
      "Forgetting this and missing output delay in SDC. Extra latency vs Wafer UART (add 1 bit time).",
      "Place near pad. set_output_delay relative to clk.",
      """(input clk, input rst, input tx_i, output reg tx_o);
  always @(posedge clk) if (rst) tx_o<=1'b1; else tx_o<=tx_i;
endmodule""",
      "    rst=1; tx_i=0; @(posedge clk); rst=0; tx_i=0; @(posedge clk); @(negedge clk); if(tx_o!==0) $fatal;\n",
      "reg rst,tx_i;", "wire tx_o;", ".clk(clk),.rst(rst),.tx_i(tx_i),.tx_o(tx_o)")

    C("Constant ID register (JEDEC-style toy)", "beginner", "alu",
      "none", "id[7:0]", "id=0xA5 chip signature",
      "Bring-up: read a known ID. Google/NVIDIA fuse real chipids; we hardcode.",
      "Synth must not optimize the port away (keep output). If you `assign id=0` some flows strip it — use a keep attribute in real PDKs.",
      "No clock. Tie to MMIO in P023.",
      "(output [7:0] id);\n  assign id = 8'hA5;\nendmodule",
      "    #1; if(id!==8'hA5) $fatal;\n",
      "", "wire [7:0] id;", ".id(id)",
      clk="No clock. ID is metal/const in GDS.")

    S("Debounce (2-sample)", "intermediate", "blink",
      "clk,rst,noisy", "clean", "clean updates if two samples agree",
      "Buttons on a TT board. Not a 2FF CDC (that's P039) — it's a filter.",
      CLK_FLOP + " 2 clocks of agreement.",
      "Too fast clk → still bounces (need longer N). Mixing debounce with CDC incorrectly.",
      "N is in cycles — retune per clk (node/board).",
      """(input clk, input rst, input noisy, output reg clean);
  reg s0;
  always @(posedge clk) begin
    if (rst) begin s0<=0; clean<=0; end
    else begin
      s0<=noisy;
      if (s0==noisy) clean<=s0;
    end
  end
endmodule""",
      "    rst=1; noisy=0; @(posedge clk); rst=0; noisy=1; @(posedge clk); @(posedge clk); @(negedge clk); if(clean!==1) $fatal;\n",
      "reg rst,noisy;", "wire clean;", ".clk(clk),.rst(rst),.noisy(noisy),.clean(clean)")

    S("One-hot check flop (safety)", "advanced", "blink",
      "clk,rst,oh[3:0]", "err", "err if not one-hot",
      "FSM encoding check. Formal in industry; this is a runtime bit.",
      CLK_FLOP,
      "0 is not one-hot (err=1) — may false-fire in reset if you sample too early (we rst err=0).",
      "Combo is_one_hot into a flop. Small.",
      """(input clk, input rst, input [3:0] oh, output reg err);
  wire one = (oh!=0) && ((oh & (oh-4'd1))==0);
  always @(posedge clk) if (rst) err<=0; else err<=~one;
endmodule""",
      "    rst=1; oh=4'b0001; @(posedge clk); rst=0; oh=4'b0011; @(posedge clk); @(negedge clk); if(err!==1) $fatal;\n",
      "reg rst; reg [3:0] oh;", "wire err;", ".clk(clk),.rst(rst),.oh(oh),.err(err)")

    S("NMI latch", "advanced", "wishbone",
      "clk,rst,nmi,ack", "pending", "sticky interrupt",
      "Non-maskable. Sticky until ack.",
      CLK_FLOP,
      "ack never → stuck. nmi pulse shorter than a cycle missed if not captured (we flop it).",
      "1 flop. Route nmi from a pad through P039 first.",
      """(input clk, input rst, input nmi, input ack, output reg pending);
  always @(posedge clk) begin
    if (rst) pending<=0;
    else if (ack) pending<=0;
    else if (nmi) pending<=1;
  end
endmodule""",
      "    rst=1; nmi=0; ack=0; @(posedge clk); rst=0; nmi=1; @(posedge clk); nmi=0; @(negedge clk); if(pending!==1) $fatal;\n",
      "reg rst,nmi,ack;", "wire pending;", ".clk(clk),.rst(rst),.nmi(nmi),.ack(ack),.pending(pending)")

    S("Halt latch (CPU)", "advanced", "pico",
      "clk,rst,halt_req", "halted", "sticky halt",
      "WFI/HALT. PicoSoC F op.",
      CLK_FLOP,
      "halted but PC still increments if the CPU ignores this pin (integrate with P051).",
      "1 flop to freeze enables.",
      """(input clk, input rst, input halt_req, output reg halted);
  always @(posedge clk) if (rst) halted<=0; else if (halt_req) halted<=1;
endmodule""",
      "    rst=1; halt_req=0; @(posedge clk); rst=0; halt_req=1; @(posedge clk); @(negedge clk); if(halted!==1) $fatal;\n",
      "reg rst,halt_req;", "wire halted;", ".clk(clk),.rst(rst),.halt_req(halt_req),.halted(halted)")

    C("Byte swap / endian helper", "beginner", "alu",
      "a[15:0]", "y[15:0]", "y={a[7:0],a[15:8]}",
      "Bus bridges. NVIDIA PCIe endpoint cousins.",
      "Doing it on 8-bit by mistake. No clock.",
      "Wires only.",
      "(input [15:0] a, output [15:0] y);\n  assign y = {a[7:0], a[15:8]};\nendmodule",
      "    a=16'hA5C3; #1; if(y!==16'hC3A5) $fatal;\n",
      "reg [15:0] a;", "wire [15:0] y;", ".a(a),.y(y)")

    C("Mask-and-OR (atomic set bits toy, combo)", "beginner", "alu",
      "old,setm", "y", "y=old|setm",
      "MMIO set-bits. CPU would register this (P023).",
      "Using XOR instead of OR. Combo only — no atomicity without a bus lock.",
      "Wires. Real atomic is a bus cycle (P034).",
      "(input [7:0] old, input [7:0] setm, output [7:0] y);\n  assign y = old | setm;\nendmodule",
      "    old=8'h01; setm=8'h80; #1; if(y!==8'h81) $fatal;\n",
      "reg [7:0] old,setm;", "wire [7:0] y;", ".old(old),.setm(setm),.y(y)")

    S("Pipeline bubble (valid bit)", "advanced", "pico",
      "clk,rst,in_v,in_d", "out_v,out_d", "valid marches with data",
      "GPU/TPU pipelines always carry valid. Drop bubbles.",
      CLK_FLOP,
      "Data without valid. Valid without resetting data (X to ALU).",
      "Two flops (data+valid). STA both.",
      """(input clk, input rst, input in_v, input [7:0] in_d, output reg out_v, output reg [7:0] out_d);
  always @(posedge clk) begin
    if (rst) begin out_v<=0; out_d<=0; end
    else begin out_v<=in_v; if (in_v) out_d<=in_d; end
  end
endmodule""",
      "    rst=1; in_v=0; in_d=8'hEE; @(posedge clk); rst=0; in_v=1; @(posedge clk); @(negedge clk); if(out_v!==1||out_d!==8'hEE) $fatal;\n",
      "reg rst,in_v; reg [7:0] in_d;", "wire out_v; wire [7:0] out_d;",
      ".clk(clk),.rst(rst),.in_v(in_v),.in_d(in_d),.out_v(out_v),.out_d(out_d)")

    S("Fence / drain counter", "advanced", "pico",
      "clk,rst,issue,drain", "busy_n", "count in-flight; drain when 0",
      "GPU warp drain / TPU MXU drain. busy_n=1 when empty.",
      CLK_FLOP,
      "issue and drain same cycle: cnt must +1-1. Underflow if drain when 0 (we guard).",
      "4-bit cnt. Spec the simultaneous case (we allow both).",
      """(input clk, input rst, input issue, input drain, output busy_n);
  reg [3:0] c;
  assign busy_n = (c==0);
  always @(posedge clk) begin
    if (rst) c<=0;
    else begin
      case ({issue,drain})
        2'b10: if (c!=4'hF) c<=c+1'b1;
        2'b01: if (c!=0) c<=c-1'b1;
        default: c<=c;
      endcase
    end
  end
endmodule""",
      "    rst=1; issue=0; drain=0; @(posedge clk); rst=0; issue=1; @(posedge clk); issue=0; drain=1; @(posedge clk);\n",
      "reg rst,issue,drain;", "wire busy_n;",
      ".clk(clk),.rst(rst),.issue(issue),.drain(drain),.busy_n(busy_n)")

    C("One-bit ECC odd parity on 4-bit nibble", "intermediate", "alu",
      "d[3:0]", "p", "odd parity",
      "SEC Hamming would be P096-class; this is the bit.",
      "Even vs odd. Using on a clock.",
      "Xor tree.",
      "(input [3:0] d, output p);\n  assign p = ~^d;\nendmodule",
      "    d=4'b0000; #1; if(p!==1) $fatal;\n",
      "reg [3:0] d;", "wire p;", ".d(d),.p(p)")

    S("Power-on counter (trim cycles)", "advanced", "blink",
      "clk,rst", "ready", "ready after 8 clocks from rst release",
      "PLL lock stand-in. Don't start UART before ready.",
      CLK_FLOP + " ready is 0 during rst and 8 cycles after.",
      "Firmware ignoring ready. Count too small at slow boards / too big at GHz (cycles ≠ seconds).",
      "Again: cycle counts are clock-dependent — retune per node target freq.",
      """(input clk, input rst, output ready);
  reg [3:0] c;
  assign ready = (c==4'd8);
  always @(posedge clk) if (rst) c<=0; else if (c!=4'd8) c<=c+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(8) @(posedge clk); @(negedge clk); if(ready!==1) $fatal;\n",
      "reg rst;", "wire ready;", ".clk(clk),.rst(rst),.ready(ready)")

    S("Lockstep compare (dual flop)", "advanced", "no",
      "clk,rst,d", "q,mismatch", "two FFs; mismatch if they disagree (SEU toy)",
      "Safety CPUs / NVIDIA ECC-on-RF cousin. Both should match.",
      CLK_FLOP,
      "Sim never flips one FF — mismatch stays 0. In silicon SEU can set it. Don't treat sim PASS as radiation proof.",
      "Duplicate flops + xor. Place apart (not done automatically).",
      """(input clk, input rst, input d, output q, output mismatch);
  reg q0,q1; assign q=q0; assign mismatch=q0^q1;
  always @(posedge clk) if (rst) begin q0<=0; q1<=0; end else begin q0<=d; q1<=d; end
endmodule""",
      "    rst=1; d=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1||mismatch!==0) $fatal;\n",
      "reg rst,d;", "wire q,mismatch;", ".clk(clk),.rst(rst),.d(d),.q(q),.mismatch(mismatch)")

    S("Rising-edge pulse (0→1 detector)", "beginner", "blink",
      "clk,rst,d", "pulse", "pulse=1 for one cycle on 0→1 of d",
      "IRQ edge, UART start-bit cousin, button click. Built from L03 flops.",
      CLK_FLOP + " pulse is registered (no combo glitch on a pad).",
      "Using combo d&~prev as a clock. Missing rst so first cycle false-fires. Sampling pulse on the same posedge it is made (TB race).",
      "2 flops. Place pulse toward the IRQ/UART block, not as a clock.",
      """(input clk, input rst, input d, output reg pulse);
  reg prev;
  always @(posedge clk) begin
    if (rst) begin prev<=0; pulse<=0; end
    else begin pulse <= d & ~prev; prev <= d; end
  end
endmodule""",
      "    rst=1; d=0; @(posedge clk); rst=0; d=1; @(posedge clk); @(negedge clk); if(pulse!==1) $fatal;\n"
      "    @(posedge clk); @(negedge clk); if(pulse!==0) $fatal;\n",
      "reg rst,d;", "wire pulse;", ".clk(clk),.rst(rst),.d(d),.pulse(pulse)")

    C("4×4 combinational multiplier", "intermediate", "alu",
      "a[3:0],b[3:0]", "y[7:0]", "y=a*b unsigned",
      "Datapath leaf of a tiny TPU/ALU. L02 width. On 130 nm this is the STA poster child.",
      "Treating 4×4 as 4-bit result (truncation). Signed * on unsigned ports. Checking y the same delta as inputs with a flop in the way (there is none).",
      "Array of AND+adders. 50 MHz SKY130 usually OK. GHz N2: pipeline (P054) or DSP. TinyTapeout: fine.",
      "(input [3:0] a, input [3:0] b, output [7:0] y);\n  assign y = a * b;\nendmodule",
      "    a=4'd3; b=4'd5; #1; if(y!==8'd15) $fatal; a=4'd15; b=4'd15; #1; if(y!==8'd225) $fatal;\n",
      "reg [3:0] a,b;", "wire [7:0] y;", ".a(a),.b(b),.y(y)")

    S("UART RX 8N1 (1 clk/bit, Wafer cousin)", "intermediate", "uart",
      "clk,rst,rx", "data,stb", "start+8+stop; stb 1-cycle when byte landed",
      "Mate of P021 TX. Same oversampled-by-1 contract as Wafer UART (not 16× baud).",
      CLK_FLOP + " sample rx on posedge. start is 0. stop must be 1 or frame is dropped.",
      "Feeding TX bits on the wrong edge. Not waiting 10 clocks. Framing error silent (we drop). Wafer: paste DUT, toggle rx each Step.",
      "Shift reg + small FSM. Pad flop (P078) in front in a real chip. STA: shallow.",
      """(input clk, input rst, input rx, output reg [7:0] data, output reg stb);
  reg [3:0] bitn; reg [7:0] sh; reg busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; bitn<=0; sh<=0; data<=0; stb<=0; end
    else begin
      stb <= 1'b0;
      if (!busy) begin
        if (rx==1'b0) begin busy<=1; bitn<=0; end
      end else begin
        if (bitn<4'd8) begin sh <= {rx, sh[7:1]}; bitn<=bitn+1'b1; end
        else begin
          busy<=0;
          if (rx==1'b1) begin data<=sh; stb<=1; end
        end
      end
    end
  end
endmodule""",
      """    rst=1; rx=1; @(posedge clk); rst=0; @(posedge clk);
    rx=0; @(posedge clk);
    rx=1; @(posedge clk); rx=0; @(posedge clk); rx=1; @(posedge clk); rx=0; @(posedge clk);
    rx=1; @(posedge clk); rx=1; @(posedge clk); rx=0; @(posedge clk); rx=0; @(posedge clk);
    rx=1; @(posedge clk); @(negedge clk); if(data!==8'h35||stb!==1) $fatal;
""",
      "reg rst,rx;", "wire [7:0] data; wire stb;",
      ".clk(clk),.rst(rst),.rx(rx),.data(data),.stb(stb)")

    S("GPIO pad with output-enable (tri-state)", "intermediate", "wishbone",
      "clk,rst,oe,drv", "pad,sample", "oe=1 drives pad; oe=0 Hi-Z; sample<=pad",
      "How a real pin works. NVIDIA GPIO banks are this × hundreds + schmitt + pull.",
      CLK_FLOP + " TB must drive pad when oe=0 (pull-up model: we drive from TB).",
      "Two drivers (DUT+TB both driving). Leaving pad Z and expecting 1. Using pad as clock.",
      "Maps to a GPIO cell in the PDK, not a core AND. OpenLane: pin is inout. Don't STA the Z state.",
      """(input clk, input rst, input oe, input drv, inout pad, output reg sample);
  assign pad = oe ? drv : 1'bz;
  always @(posedge clk) if (rst) sample<=0; else sample<=pad;
endmodule""",
      """    rst=1; oe=0; drv=0; pad_drv=0; @(posedge clk); rst=0;
    oe=1; drv=1; @(posedge clk); @(negedge clk); if(pad!==1) $fatal;
    oe=0; pad_drv=1'b0; @(posedge clk); @(negedge clk); if(sample!==0) $fatal;
""",
      "reg rst,oe,drv,pad_drv;", "wire pad; wire sample; assign pad = oe ? 1'bz : pad_drv;",
      ".clk(clk),.rst(rst),.oe(oe),.drv(drv),.pad(pad),.sample(sample)")

    C("TMR majority voter (SEU)", "intermediate", "alu",
      "a,b,c", "y", "y=(a&b)|(b&c)|(a&c)",
      "Triple modular redundancy. Lockstep (P090) detects; TMR votes. Space/auto/NVIDIA RAS cousin.",
      "Two-input mux instead of majority. Using voter output as a clock. Combo glitch if a,b,c skew (register inputs).",
      "3-input combo. Place the three source flops apart (P090). STA trivial; the *policy* is the spec.",
      "(input a, input b, input c, output y);\n  assign y = (a&b) | (b&c) | (a&c);\nendmodule",
      "    a=1;b=1;c=0; #1; if(y!==1) $fatal; a=0;b=0;c=1; #1; if(y!==0) $fatal;\n",
      "reg a,b,c;", "wire y;", ".a(a),.b(b),.c(c),.y(y)")

    C("Hamming(7,4) encoder", "intermediate", "alu",
      "d[3:0]", "c[6:0]", "SEC code: 4 data + 3 parity",
      "ECC leaf before P075 memory. NVIDIA HBM ECC is the grown-up version.",
      "Parity equations swapped (won't decode). Checking 8-bit width. Using as a clock.",
      "Xor trees. Combo; register before SRAM write.",
      """(input [3:0] d, output [6:0] c);
  wire p0 = d[0]^d[1]^d[3];
  wire p1 = d[0]^d[2]^d[3];
  wire p2 = d[1]^d[2]^d[3];
  assign c = {d[3], d[2], d[1], p2, d[0], p1, p0};
endmodule""",
      "    d=4'b0000; #1; if(c!==7'b0000000) $fatal; d=4'b0001; #1; if(c[0]!==1) $fatal;\n",
      "reg [3:0] d;", "wire [6:0] c;", ".d(d),.c(c)")

    S("Power-domain isolation clamp", "advanced", "no",
      "clk,rst,iso,d", "q", "when iso=1 output clamps 0; else flop",
      "UPF cousin. NVIDIA/Google multi-rail chips clamp crossing nets so a powered-down island does not X-flood.",
      CLK_FLOP + " iso is a *level* from a controller, not a clock. Clamp is combo after the flop (or a dedicated ISO cell in the PDK).",
      "Forgetting iso on a real UPF flow → X in sim, sneak current in silicon. Using iso as reset (different spec). Combo AND on clk (that's P041, illegal).",
      "At 130 nm you may skip UPF. At N3 this cell is mandatory at island borders. Don't synthesize the AND; map don't-touch ISO in a real PDK.",
      """(input clk, input rst, input iso, input d, output q);
  reg f;
  assign q = iso ? 1'b0 : f;
  always @(posedge clk) if (rst) f<=0; else f<=d;
endmodule""",
      "    rst=1; iso=0; d=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1) $fatal;\n"
      "    iso=1; #1; if(q!==0) $fatal;\n",
      "reg rst,iso,d;", "wire q;", ".clk(clk),.rst(rst),.iso(iso),.d(d),.q(q)")

    S("JTAG TAP FSM (IEEE 1149.1 toy: TLR/RTI/Shift-DR)", "advanced", "no",
      "clk,rst,tms", "state[1:0],tdo", "0=reset 1=idle 2=shift-DR 3=update-DR",
      "Board test / DFT. NVIDIA ships a real TAP + scan (P064). This is the state machine only.",
      CLK_FLOP + " tck is clk. TMS sampled on posedge (1149.1). We collapse 16 states to 4 teaching states.",
      "Wrong TMS sequence (need 5×1 to reset in real TAP; we rst pin instead). Shifting on the wrong edge vs TDO.",
      "4 flops + combo next-state. STA easy. Don't use tck as data (it's the clock).",
      """(input clk, input rst, input tms, output [1:0] state, output tdo);
  reg [1:0] st; reg [3:0] dr;
  assign state=st; assign tdo=dr[0];
  always @(posedge clk) begin
    if (rst) begin st<=2'd0; dr<=4'hA; end
    else case (st)
      2'd0: st <= tms ? 2'd0 : 2'd1;
      2'd1: st <= tms ? 2'd2 : 2'd1;
      2'd2: begin dr<={1'b1, dr[3:1]}; st<= tms ? 2'd3 : 2'd2; end
      default: st <= tms ? 2'd0 : 2'd1;
    endcase
  end
endmodule""",
      "    rst=1; tms=1; @(posedge clk); rst=0; tms=0; @(posedge clk); @(negedge clk); if(state!==2'd1) $fatal;\n",
      "reg rst,tms;", "wire [1:0] state; wire tdo;",
      ".clk(clk),.rst(rst),.tms(tms),.state(state),.tdo(tdo)")

    S("SRAM BIST March-C toy (4×8)", "advanced", "wishbone",
      "clk,rst,go", "fail,done", "write 0.. then read 0; fail if mismatch",
      "Production test. NVIDIA BIST engines are this algorithm on compiled SRAMs. Teaching: 4 words, data 8'h00 then 8'hFF.",
      CLK_FLOP + " go is a pulse; done sticks until rst. Checker uses the same clock as the array (no CDC).",
      "Checking during the write cycle (data not yet in array). go level-held retriggering. Too few patterns (real March C- has ↑w0 ↑r0w1 …).",
      "RAM as FFs here (OpenRAM at 130 nm for density). At N3 this is a memory compiler + MBIST IP, same algorithm.",
      """(input clk, input rst, input go, output reg fail, output reg done);
  reg [7:0] mem [0:3];
  reg [2:0] ph; reg [1:0] idx; reg run;
  integer i;
  initial for(i=0;i<4;i=i+1) mem[i]=8'hXX;
  always @(posedge clk) begin
    if (rst) begin fail<=0; done<=0; ph<=0; idx<=0; run<=0; end
    else if (go) begin run<=1; fail<=0; done<=0; ph<=0; idx<=0; end
    else if (run) begin
      case (ph)
        3'd0: begin mem[idx]<=8'h00; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd1; end end
        3'd1: begin if (mem[idx]!==8'h00) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd2; end end
        3'd2: begin mem[idx]<=8'hFF; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd3; end end
        3'd3: begin if (mem[idx]!==8'hFF) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin ph<=3'd4; done<=1; run<=0; end end
        default: run<=0;
      endcase
    end
  end
endmodule""",
      """    rst=1; go=0; @(posedge clk); rst=0; go=1; @(posedge clk); go=0;
    repeat(20) @(posedge clk); @(negedge clk); if(done!==1 || fail!==0) $fatal;
""",
      "reg rst,go;", "wire fail,done;",
      ".clk(clk),.rst(rst),.go(go),.fail(fail),.done(done)")

    S("Final: blink+id+parity bring-up kit", "advanced", "blink",
      "clk,rst", "led,id,par", "counter + const ID + parity — suggested first GDS",
      "Combines P007+P079. Best first TinyTapeout: prove clk, rst, pads.",
      CLK_FLOP,
      "Any pad swapped on the board. rst tied wrong. This is the project you should actually harden first.",
      "OpenLane top=dut. period 20 ns. GDS → TT. Then grow P021 UART.",
      """(input clk, input rst, output [7:0] led, output [7:0] id, output par);
  reg [7:0] c;
  assign led=c; assign id=8'hA5; assign par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule""",
      "    rst=1; @(posedge clk); rst=0; repeat(4) @(posedge clk); @(negedge clk); if(id!==8'hA5) $fatal;\n",
      "reg rst;", "wire [7:0] led,id; wire par;",
      ".clk(clk),.rst(rst),.led(led),.id(id),.par(par)")

    return out


def main() -> None:
    PROJ.mkdir(parents=True, exist_ok=True)
    rows = []
    for i, spec in enumerate(specs(), 1):
        pid = f"P{i:03d}"
        spec["id"] = pid
        spec["tb"] = spec["tb"].replace("PID", pid)
        emit(spec)
        rows.append(spec)
        print(pid, spec["title"][:50])
    lines = [
        "# 100 VLSI projects (beginner → tape-out)",
        "",
        "Each folder: `rtl.v` + `tb.v` + README (why, clock, failures, OpenLane/NVIDIA mapping).",
        "Run: `./scripts/run_project.sh P001 icarus` · pipeline: [04-pipeline.md](04-pipeline.md).",
        "",
        "| ID | Title | Diff | Wafer | I → O |",
        "|---|---|---|---|---|",
    ]
    for r in rows:
        lines.append(
            f"| [{r['id']}](projects/{r['id']}/README.md) | {r['title']} | {r['diff']} | `{r['wafer']}` | {r['i']} → {r['o']} |"
        )
    lines += [
        "",
        "## Suggested order",
        "",
        "- **Beginner silicon:** P001–P020, then **P100** (heartbeat kit) as first GDS.",
        "- **SoC:** P021 UART TX + P093 UART RX + P023 GPIO + P051 CPU + P052 SoC stub.",
        "- **TPU cartoon:** P057 PE, P058 ReLU, P059 2×2, P060 quant, P061 acc.",
        "- **Industry hygiene:** P039–P040 CDC/reset, P041 illegal ICG, P064 scan, P076 multicycle SDC, P097 isolation, P098 JTAG, P099 BIST.",
        "",
        "## How every project is verified",
        "",
        "| Tool | Command | What it proves |",
        "|---|---|---|",
        "| Icarus | `./scripts/run_project.sh P0NN icarus` | Event-driven 4-state, NBA (same family as Wafer) |",
        "| Verilator | `./scripts/run_project.sh P0NN verilator` | Cycle-accurate C++, lint |",
        "| Wafer | paste `rtl.v` into the lab named in the README | Interactive NBA / waveform / die |",
        "",
        "`tb.v` is the self-checking bench (`$fatal` on mismatch, `PASS P0NN` on success). Wafer has no `module tb` — it is a lab, not a `$finish` runner.",
        "",
        "## VLSI process (all 100, same skeleton)",
        "",
        "See [04-pipeline.md](04-pipeline.md). NVIDIA/Google mapping: [02-nvidia-google.md](02-nvidia-google.md). "
        "Beginner GDS: [03-open-beginner-flow.md](03-open-beginner-flow.md). "
        "Nodes (N2/N3 vs SKY130): [01-nodes-2026.md](01-nodes-2026.md). "
        "Composing L01–L10 examples into a chip: [06-from-examples.md](06-from-examples.md).",
        "",
        "Each folder also has `sdc.tcl` (50 MHz or virtual clock) and `config.json` (LibreLane/OpenLane/TinyTapeout).",
        "",
        "## Nodes",
        "",
        "RTL does **not** encode 130 nm vs 2 nm. Beginner tape-out = SKY130 / IHP130 / GF180 via TinyTapeout. "
        "Industry retarget = swap Liberty/LEF (NDA) and re-STA; add pipeline flops if setup fails. "
        "There is no TSMC N2 PDK in this repo.",
        "",
    ]
    (ROOT / "PROJECTS.md").write_text("\n".join(lines))
    print("count", len(rows))


if __name__ == "__main__":
    main()
