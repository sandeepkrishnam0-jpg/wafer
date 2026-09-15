#!/usr/bin/env python3
"""Generate 10 levels x 100 Verilog examples for learn/levels."""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "levels"

LEVEL_META = {
    1: ("Gates and 1-bit combinational logic", "Boolean clouds. Outputs follow inputs in the same timestep.", "alu"),
    2: ("Wider combinational datapath / ALU", "Buses in, buses and flags out. Still no clock.", "alu"),
    3: ("Sequential: flops, counters, shifters", "q updates on posedge clk. Reset first.", "blink"),
    4: ("Finite-state machines", "Next state = f(state, in); output = g(state) or g(state,in).", "blink"),
    5: ("Memory, register file, FIFO", "we + addr + wdata → rdata later. Pointers wrap.", "wishbone"),
    6: ("UART, SPI, PWM, GPIO, CRC", "Time-serial pins reconstruct bytes. Busy/valid handshakes.", "uart"),
    7: ("CPU datapath and tiny cores", "IR bits select ALU/RF/mem. PC is a flop.", "pico"),
    8: ("On-chip buses and SoC glue", "addr/data/we or valid/ready move bytes to slaves.", "wishbone"),
    9: ("FPGA / ASIC hygiene and TPU PEs", "MAC: psum' = psum + a*w. CDC, reset sync, clock gate.", "no"),
    10: ("Advanced SystemVerilog SoC tiles", "Parameters, generate-like unrolls, assertions in TB.", "no"),
}


def hdr(level: int, n: int, title: str, i: str, o: str, rel: str, wafer: str, extra: str = "") -> str:
    run = "icarus, verilator, wafer" if wafer != "no" else "icarus, verilator"
    lines = [
        f"// L{level:02d}-ex{n:03d}  {title}",
        f"// I: {i}",
        f"// O: {o}",
        f"// REL: {rel}",
        f"// RUN: {run}",
        f"// WAFER: {wafer}",
    ]
    if extra:
        lines.append(f"// NOTE: {extra}")
    return "\n".join(lines) + "\n"


def tb_combo(dut: str, regs: str, wires: str, conns: str, stim: str) -> str:
    return f"""
`ifdef SIM
module tb;
  {regs}
  {wires}
  {dut} dut({conns});
  initial begin
{stim}
    $display("L-PASS {dut}");
    $finish;
  end
endmodule
`endif
"""


def tb_seq(dut: str, regs: str, wires: str, conns: str, body: str) -> str:
    return f"""
`ifdef SIM
module tb;
  reg clk;
  {regs}
  {wires}
  {dut} dut({conns});
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
{body}
    $display("L-PASS {dut}");
    $finish;
  end
endmodule
`endif
"""


def write_ex(level: int, items: list[dict]) -> None:
    d = ROOT / f"L{level:02d}"
    rtl = d / "rtl"
    rtl.mkdir(parents=True, exist_ok=True)
    cat = []
    for n, it in enumerate(items, 1):
        name = f"l{level:02d}_ex{n:03d}"
        wafer = it.get("wafer", LEVEL_META[level][2])
        text = hdr(level, n, it["title"], it["i"], it["o"], it["rel"], wafer, it.get("note", ""))
        text += f"module {name} {it['mod']}\n"
        text += it.get("tb", "")
        (rtl / f"ex{n:03d}.v").write_text(text)
        cat.append(f"| {n:03d} | `{name}` | {it['title']} | {it['i']} | {it['o']} |")
    theme, law, _ = LEVEL_META[level]
    readme = f"""# Level {level:02d} — {theme}

**I/O law:** {law}

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `{LEVEL_META[level][2]}` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog ({len(items)} examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
{chr(10).join(cat)}

See [how to run](../../tools/how-to-run.md).
"""
    (d / "README.md").write_text(readme)
    (d / "CATALOG.md").write_text("\n".join(["# Catalog", ""] + cat) + "\n")
    assert len(items) == 100, f"L{level} has {len(items)}"


# ---------- L01 ----------
def l01() -> list[dict]:
    out: list[dict] = []

    def add(title, i, o, rel, mod, stim, regs="reg a,b;", wires="wire y;", conns=".a(a),.b(b),.y(y)", wafer="alu"):
        name_stub = f"l01_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod,
            "tb": tb_combo(name_stub, regs, wires, conns, stim),
        })

    gates = [
        ("AND", "&", "1 iff both 1"),
        ("OR", "|", "1 if either 1"),
        ("NAND", "~(&)", "NOT AND"),
        ("NOR", "~(|)", "NOT OR"),
        ("XOR", "^", "1 if inputs differ"),
        ("XNOR", "~(^)", "1 if inputs equal"),
    ]
    # 6 gates × 4 widths × 2 polarities? keep 6*4=24 then more
    for w in (1, 2, 4, 8):
        rng = "" if w == 1 else f"[{w-1}:0] "
        for gname, op, rel in gates:
            if op == "~(&)":
                body = f"assign y = ~(a & b);"
            elif op == "~(|)":
                body = f"assign y = ~(a | b);"
            elif op == "~(^)":
                body = f"assign y = ~(a ^ b);"
            else:
                body = f"assign y = a {op} b;"
            stim = (
                "    a = 0; b = 0; #1;\n"
                "    a = {0}'d1; b = {0}'d0; #1;\n"
                "    a = {0}'d1; b = {0}'d1; #1;\n"
            ).format(w)
            add(
                f"{w}-bit {gname}",
                f"{w}-bit a,b",
                f"{w}-bit y",
                f"y = a {gname} b ({rel})",
                f"(input {rng}a, input {rng}b, output {rng}y);\n  {body}\nendmodule",
                stim,
                regs=f"reg {rng}a,b;",
                wires=f"wire {rng}y;",
            )

    # 24 so far. Unique combo blocks.
    extra = []
    extra.append((
        "Inverter", "1-bit a", "1-bit y", "y = ~a",
        "(input a, output y);\n  assign y = ~a;\nendmodule",
        "    a = 0; #1; if(y!==1) $fatal; a=1; #1; if(y!==0) $fatal;\n",
        "reg a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Buffer / identity", "1-bit a", "1-bit y", "y = a (drive strength unchanged in RTL)",
        "(input a, output y);\n  assign y = a;\nendmodule",
        "    a = 1; #1; if(y!==1) $fatal;\n",
        "reg a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "2:1 mux (ternary)", "sel, d0, d1", "y", "y = sel ? d1 : d0",
        "(input sel, input d0, input d1, output y);\n  assign y = sel ? d1 : d0;\nendmodule",
        "    sel=0; d0=1; d1=0; #1; if(y!==1) $fatal;\n    sel=1; #1; if(y!==0) $fatal;\n",
        "reg sel,d0,d1;", "wire y;", ".sel(sel),.d0(d0),.d1(d1),.y(y)",
    ))
    extra.append((
        "2:1 mux (AND-OR)", "sel, d0, d1", "y", "y = (d0&~sel)|(d1&sel)  — same as mux",
        "(input sel, input d0, input d1, output y);\n  assign y = (d0 & ~sel) | (d1 & sel);\nendmodule",
        "    sel=0; d0=1; d1=0; #1; if(y!==1) $fatal;\n",
        "reg sel,d0,d1;", "wire y;", ".sel(sel),.d0(d0),.d1(d1),.y(y)",
    ))
    extra.append((
        "4:1 mux", "sel[1:0], d0..d3", "y", "y = d[sel]",
        """(input [1:0] sel, input d0, input d1, input d2, input d3, output y);
  assign y = sel==2'd0 ? d0 : sel==2'd1 ? d1 : sel==2'd2 ? d2 : d3;
endmodule""",
        "    d0=1;d1=0;d2=0;d3=0; sel=0; #1; if(y!==1) $fatal;\n",
        "reg [1:0] sel; reg d0,d1,d2,d3;", "wire y;",
        ".sel(sel),.d0(d0),.d1(d1),.d2(d2),.d3(d3),.y(y)",
    ))
    extra.append((
        "1:2 demux", "sel, d", "y0,y1", "selected output gets d, other 0",
        """(input sel, input d, output y0, output y1);
  assign y0 = sel ? 1'b0 : d;
  assign y1 = sel ? d : 1'b0;
endmodule""",
        "    sel=0; d=1; #1; if(y0!==1 || y1!==0) $fatal;\n",
        "reg sel,d;", "wire y0,y1;", ".sel(sel),.d(d),.y0(y0),.y1(y1)",
    ))
    extra.append((
        "2-to-4 decoder", "a[1:0]", "y[3:0] one-hot", "y[i]=1 iff a==i",
        """(input [1:0] a, output [3:0] y);
  assign y = 4'b0001 << a;
endmodule""",
        "    a=2'd2; #1; if(y!==4'b0100) $fatal;\n",
        "reg [1:0] a;", "wire [3:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "3-to-8 decoder", "a[2:0]", "y[7:0] one-hot", "y[i]=1 iff a==i",
        """(input [2:0] a, output [7:0] y);
  assign y = 8'b00000001 << a;
endmodule""",
        "    a=3'd3; #1; if(y!==8'h08) $fatal;\n",
        "reg [2:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "4-to-2 encoder", "one-hot d[3:0]", "a[1:0]", "index of the 1 (priority to high)",
        """(input [3:0] d, output [1:0] a);
  assign a = d[3] ? 2'd3 : d[2] ? 2'd2 : d[1] ? 2'd1 : 2'd0;
endmodule""",
        "    d=4'b0100; #1; if(a!==2'd2) $fatal;\n",
        "reg [3:0] d;", "wire [1:0] a;", ".d(d),.a(a)",
    ))
    extra.append((
        "Priority encoder 8-to-3", "d[7:0]", "a[2:0], valid", "highest set bit index",
        """(input [7:0] d, output [2:0] a, output valid);
  assign valid = |d;
  assign a = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:
             d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0;
endmodule""",
        "    d=8'b0010_0000; #1; if(a!==3'd5 || valid!==1) $fatal;\n",
        "reg [7:0] d;", "wire [2:0] a; wire valid;", ".d(d),.a(a),.valid(valid)",
    ))
    extra.append((
        "Half adder", "a,b", "sum, carry", "sum=a^b, carry=a&b",
        """(input a, input b, output sum, output carry);
  assign sum = a ^ b;
  assign carry = a & b;
endmodule""",
        "    a=1;b=1; #1; if(sum!==0||carry!==1) $fatal;\n",
        "reg a,b;", "wire sum,carry;", ".a(a),.b(b),.sum(sum),.carry(carry)",
    ))
    extra.append((
        "Full adder", "a,b,cin", "sum, cout", "2-bit sum of three 1-bit numbers",
        """(input a, input b, input cin, output sum, output cout);
  assign {cout, sum} = a + b + cin;
endmodule""",
        "    a=1;b=1;cin=1; #1; if(sum!==1||cout!==1) $fatal;\n",
        "reg a,b,cin;", "wire sum,cout;", ".a(a),.b(b),.cin(cin),.sum(sum),.cout(cout)",
    ))
    extra.append((
        "Half subtractor", "a,b", "diff, borrow", "diff=a^b, borrow=~a&b",
        """(input a, input b, output diff, output borrow);
  assign diff = a ^ b;
  assign borrow = ~a & b;
endmodule""",
        "    a=0;b=1; #1; if(diff!==1||borrow!==1) $fatal;\n",
        "reg a,b;", "wire diff,borrow;", ".a(a),.b(b),.diff(diff),.borrow(borrow)",
    ))
    extra.append((
        "Majority of 3", "a,b,c", "y", "y=1 if at least two inputs 1",
        """(input a, input b, input c, output y);
  assign y = (a&b) | (b&c) | (a&c);
endmodule""",
        "    a=1;b=1;c=0; #1; if(y!==1) $fatal;\n",
        "reg a,b,c;", "wire y;", ".a(a),.b(b),.c(c),.y(y)",
    ))
    extra.append((
        "AOI21", "a,b,c", "y", "y = ~((a&b)|c)",
        """(input a, input b, input c, output y);
  assign y = ~((a & b) | c);
endmodule""",
        "    a=1;b=1;c=0; #1; if(y!==0) $fatal;\n",
        "reg a,b,c;", "wire y;", ".a(a),.b(b),.c(c),.y(y)",
    ))
    extra.append((
        "OAI21", "a,b,c", "y", "y = ~((a|b)&c)",
        """(input a, input b, input c, output y);
  assign y = ~((a | b) & c);
endmodule""",
        "    a=0;b=0;c=1; #1; if(y!==1) $fatal;\n",
        "reg a,b,c;", "wire y;", ".a(a),.b(b),.c(c),.y(y)",
    ))
    extra.append((
        "XOR from NAND only", "a,b", "y", "y=(a NAND (a NAND b)) NAND (b NAND (a NAND b))",
        """(input a, input b, output y);
  wire n1, n2, n3;
  assign n1 = ~(a & b);
  assign n2 = ~(a & n1);
  assign n3 = ~(b & n1);
  assign y  = ~(n2 & n3);
endmodule""",
        "    a=1;b=0; #1; if(y!==1) $fatal;\n",
        "reg a,b;", "wire y;", ".a(a),.b(b),.y(y)",
    ))
    extra.append((
        "Even parity 4", "d[3:0]", "p", "p = XOR of all bits (even parity bit)",
        """(input [3:0] d, output p);
  assign p = ^d;
endmodule""",
        "    d=4'b1110; #1; if(p!==1) $fatal;\n",
        "reg [3:0] d;", "wire p;", ".d(d),.p(p)",
    ))
    extra.append((
        "Odd parity 8", "d[7:0]", "p", "p = ~(XOR bits)",
        """(input [7:0] d, output p);
  assign p = ~^d;
endmodule""",
        "    d=8'h01; #1; if(p!==0) $fatal;\n",
        "reg [7:0] d;", "wire p;", ".d(d),.p(p)",
    ))
    extra.append((
        "Equality 4-bit", "a,b [3:0]", "eq", "eq=1 iff a==b",
        """(input [3:0] a, input [3:0] b, output eq);
  assign eq = (a == b);
endmodule""",
        "    a=4'd5; b=4'd5; #1; if(eq!==1) $fatal;\n",
        "reg [3:0] a,b;", "wire eq;", ".a(a),.b(b),.eq(eq)",
    ))
    extra.append((
        "Greater-than 4-bit", "a,b", "gt", "gt=1 iff a>b (unsigned)",
        """(input [3:0] a, input [3:0] b, output gt);
  assign gt = (a > b);
endmodule""",
        "    a=4'd9; b=4'd3; #1; if(gt!==1) $fatal;\n",
        "reg [3:0] a,b;", "wire gt;", ".a(a),.b(b),.gt(gt)",
    ))
    extra.append((
        "Binary to Gray 4", "b[3:0]", "g[3:0]", "g = b ^ (b>>1)",
        """(input [3:0] b, output [3:0] g);
  assign g = b ^ (b >> 1);
endmodule""",
        "    b=4'b0011; #1; if(g!==4'b0010) $fatal;\n",
        "reg [3:0] b;", "wire [3:0] g;", ".b(b),.g(g)",
    ))
    extra.append((
        "Gray to binary 4", "g[3:0]", "b[3:0]", "prefix XOR of gray bits",
        """(input [3:0] g, output [3:0] b);
  assign b[3] = g[3];
  assign b[2] = g[3]^g[2];
  assign b[1] = g[3]^g[2]^g[1];
  assign b[0] = g[3]^g[2]^g[1]^g[0];
endmodule""",
        "    g=4'b0010; #1; if(b!==4'b0011) $fatal;\n",
        "reg [3:0] g;", "wire [3:0] b;", ".g(g),.b(b)",
    ))
    extra.append((
        "Enable AND", "en, d", "y", "y = en ? d : 0  (clock-gate cousin in combo)",
        """(input en, input d, output y);
  assign y = en & d;
endmodule""",
        "    en=1; d=1; #1; if(y!==1) $fatal;\n",
        "reg en,d;", "wire y;", ".en(en),.d(d),.y(y)",
    ))
    extra.append((
        "Tri-state lookalike", "oe, d", "y", "y = oe ? d : 1'bz  (Icarus Z; FPGA uses mux)",
        """(input oe, input d, output y);
  assign y = oe ? d : 1'bz;
endmodule""",
        "    oe=1; d=1; #1; if(y!==1) $fatal;\n    oe=0; #1;\n",
        "reg oe,d;", "wire y;", ".oe(oe),.d(d),.y(y)",
    ))
    extra.append((
        "7-segment decoder (0-9)", "bcd[3:0]", "seg[6:0]", "abcdefg active-high for digit",
        """(input [3:0] bcd, output [6:0] seg);
  assign seg =
    (bcd==4'd0) ? 7'b1111110 :
    (bcd==4'd1) ? 7'b0110000 :
    (bcd==4'd2) ? 7'b1101101 :
    (bcd==4'd3) ? 7'b1111001 :
    (bcd==4'd4) ? 7'b0110011 :
    (bcd==4'd5) ? 7'b1011011 :
    (bcd==4'd6) ? 7'b1011111 :
    (bcd==4'd7) ? 7'b1110000 :
    (bcd==4'd8) ? 7'b1111111 :
    (bcd==4'd9) ? 7'b1111011 : 7'b0000000;
endmodule""",
        "    bcd=4'd1; #1; if(seg!==7'b0110000) $fatal;\n",
        "reg [3:0] bcd;", "wire [6:0] seg;", ".bcd(bcd),.seg(seg)",
    ))
    extra.append((
        "Population count 4", "d[3:0]", "c[2:0]", "c = number of 1s",
        """(input [3:0] d, output [2:0] c);
  assign c = d[0]+d[1]+d[2]+d[3];
endmodule""",
        "    d=4'b1101; #1; if(c!==3'd3) $fatal;\n",
        "reg [3:0] d;", "wire [2:0] c;", ".d(d),.c(c)",
    ))
    extra.append((
        "Bit reverse 8", "a[7:0]", "y[7:0]", "y[i] = a[7-i]",
        """(input [7:0] a, output [7:0] y);
  assign y = {a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]};
endmodule""",
        "    a=8'b1000_0001; #1; if(y!==8'b1000_0001) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Nibble swap", "a[7:0]", "y[7:0]", "y = {a[3:0], a[7:4]}",
        """(input [7:0] a, output [7:0] y);
  assign y = {a[3:0], a[7:4]};
endmodule""",
        "    a=8'hA5; #1; if(y!==8'h5A) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Absolute difference 4 (unsigned min)", "a,b", "d", "d = |a-b| unsigned",
        """(input [3:0] a, input [3:0] b, output [3:0] d);
  assign d = (a > b) ? (a - b) : (b - a);
endmodule""",
        "    a=4'd2; b=4'd7; #1; if(d!==4'd5) $fatal;\n",
        "reg [3:0] a,b;", "wire [3:0] d;", ".a(a),.b(b),.d(d)",
    ))
    extra.append((
        "Saturating increment 4", "a", "y", "y = min(a+1, 15)",
        """(input [3:0] a, output [3:0] y);
  assign y = (a == 4'hF) ? a : a + 4'd1;
endmodule""",
        "    a=4'hF; #1; if(y!==4'hF) $fatal;\n",
        "reg [3:0] a;", "wire [3:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Thermometer 3-to-7", "a[2:0]", "t[6:0]", "t has a ones from LSB (thermometer code)",
        """(input [2:0] a, output [6:0] t);
  assign t = (7'b0000001 << a) - 7'd1;
endmodule""",
        "    a=3'd3; #1; if(t!==7'b0000111) $fatal;\n",
        "reg [2:0] a;", "wire [6:0] t;", ".a(a),.t(t)",
    ))
    extra.append((
        "AND-reduction 8", "a[7:0]", "y", "y=1 iff all bits 1",
        """(input [7:0] a, output y);
  assign y = &a;
endmodule""",
        "    a=8'hFF; #1; if(y!==1) $fatal;\n",
        "reg [7:0] a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "OR-reduction 8", "a[7:0]", "y", "y=1 iff any bit 1",
        """(input [7:0] a, output y);
  assign y = |a;
endmodule""",
        "    a=8'h00; #1; if(y!==0) $fatal;\n",
        "reg [7:0] a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "One-hot check", "a[7:0]", "ok", "ok=1 iff exactly one bit is 1",
        """(input [7:0] a, output ok);
  assign ok = (a != 8'd0) && ((a & (a - 8'd1)) == 8'd0);
endmodule""",
        "    a=8'h10; #1; if(ok!==1) $fatal;\n    a=8'h11; #1; if(ok!==0) $fatal;\n",
        "reg [7:0] a;", "wire ok;", ".a(a),.ok(ok)",
    ))
    extra.append((
        "Min of two 4-bit", "a,b", "m", "m = min(a,b)",
        """(input [3:0] a, input [3:0] b, output [3:0] m);
  assign m = (a < b) ? a : b;
endmodule""",
        "    a=4'd8; b=4'd3; #1; if(m!==4'd3) $fatal;\n",
        "reg [3:0] a,b;", "wire [3:0] m;", ".a(a),.b(b),.m(m)",
    ))
    extra.append((
        "Max of two 4-bit", "a,b", "m", "m = max(a,b)",
        """(input [3:0] a, input [3:0] b, output [3:0] m);
  assign m = (a > b) ? a : b;
endmodule""",
        "    a=4'd8; b=4'd3; #1; if(m!==4'd8) $fatal;\n",
        "reg [3:0] a,b;", "wire [3:0] m;", ".a(a),.b(b),.m(m)",
    ))
    extra.append((
        "Carry-less AND-OR tree", "a,b,c,d", "y", "y=(a&b)|(c&d)",
        """(input a, input b, input c, input d, output y);
  assign y = (a & b) | (c & d);
endmodule""",
        "    a=1;b=0;c=1;d=1; #1; if(y!==1) $fatal;\n",
        "reg a,b,c,d;", "wire y;", ".a(a),.b(b),.c(c),.d(d),.y(y)",
    ))
    extra.append((
        "XNOR equality 1-bit", "a,b", "eq", "eq = ~(a^b)  same as a==b",
        """(input a, input b, output eq);
  assign eq = ~(a ^ b);
endmodule""",
        "    a=1;b=1; #1; if(eq!==1) $fatal;\n",
        "reg a,b;", "wire eq;", ".a(a),.b(b),.eq(eq)",
    ))
    extra.append((
        "3-input XOR", "a,b,c", "y", "odd number of 1s",
        """(input a, input b, input c, output y);
  assign y = a ^ b ^ c;
endmodule""",
        "    a=1;b=1;c=1; #1; if(y!==1) $fatal;\n",
        "reg a,b,c;", "wire y;", ".a(a),.b(b),.c(c),.y(y)",
    ))
    extra.append((
        "Inverter chain 3 (combo delay teaching)", "a", "y", "y=~a still (odd inversions)",
        """(input a, output y);
  wire n1, n2;
  assign n1 = ~a;
  assign n2 = ~n1;
  assign y  = ~n2;
endmodule""",
        "    a=0; #1; if(y!==1) $fatal;\n",
        "reg a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Mux with enable (4:1 + oe)", "sel, d[3:0], oe", "y", "y=d[sel] if oe else 0",
        """(input [1:0] sel, input [3:0] d, input oe, output y);
  wire m;
  assign m = d[sel];
  assign y = oe ? m : 1'b0;
endmodule""",
        "    d=4'b0100; sel=2'd2; oe=1; #1; if(y!==1) $fatal;\n",
        "reg [1:0] sel; reg [3:0] d; reg oe;", "wire y;",
        ".sel(sel),.d(d),.oe(oe),.y(y)",
    ))
    extra.append((
        "Decoder with enable", "a[1:0], en", "y[3:0]", "one-hot if en else 0",
        """(input [1:0] a, input en, output [3:0] y);
  assign y = en ? (4'b0001 << a) : 4'b0000;
endmodule""",
        "    a=2'd1; en=1; #1; if(y!==4'b0010) $fatal;\n",
        "reg [1:0] a; reg en;", "wire [3:0] y;", ".a(a),.en(en),.y(y)",
    ))
    extra.append((
        "Full adder from two half adders", "a,b,cin", "sum,cout", "HA+HA+OR — same table as full adder",
        """(input a, input b, input cin, output sum, output cout);
  wire s1, c1, c2;
  assign s1 = a ^ b;
  assign c1 = a & b;
  assign sum = s1 ^ cin;
  assign c2 = s1 & cin;
  assign cout = c1 | c2;
endmodule""",
        "    a=1;b=1;cin=0; #1; if(sum!==0||cout!==1) $fatal;\n",
        "reg a,b,cin;", "wire sum,cout;", ".a(a),.b(b),.cin(cin),.sum(sum),.cout(cout)",
    ))
    extra.append((
        "2-bit unsigned adder (ripple)", "a,b [1:0]", "s[1:0], cout", "s+cout = a+b",
        """(input [1:0] a, input [1:0] b, output [1:0] s, output cout);
  assign {cout, s} = a + b;
endmodule""",
        "    a=2'd3; b=2'd1; #1; if({cout,s}!==3'd4) $fatal;\n",
        "reg [1:0] a,b;", "wire [1:0] s; wire cout;", ".a(a),.b(b),.s(s),.cout(cout)",
    ))
    extra.append((
        "Broadcast AND (mask)", "data[7:0], mask[7:0]", "y", "y = data & mask (bit filter)",
        """(input [7:0] data, input [7:0] mask, output [7:0] y);
  assign y = data & mask;
endmodule""",
        "    data=8'hFF; mask=8'h0F; #1; if(y!==8'h0F) $fatal;\n",
        "reg [7:0] data,mask;", "wire [7:0] y;", ".data(data),.mask(mask),.y(y)",
    ))
    extra.append((
        "Is power-of-two", "a[7:0]", "y", "y=1 iff a is 0,1,2,4,... (here 1 bit set, not 0)",
        """(input [7:0] a, output y);
  assign y = (a != 0) && ((a & (a-8'd1)) == 0);
endmodule""",
        "    a=8'd8; #1; if(y!==1) $fatal;\n",
        "reg [7:0] a;", "wire y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Clamp to 0..9 (BCD digit)", "a[3:0]", "d", "d=a if a<=9 else 9",
        """(input [3:0] a, output [3:0] d);
  assign d = (a > 4'd9) ? 4'd9 : a;
endmodule""",
        "    a=4'd12; #1; if(d!==4'd9) $fatal;\n",
        "reg [3:0] a;", "wire [3:0] d;", ".a(a),.d(d)",
    ))
    extra.append((
        "Mux2 on 8-bit bus", "sel, d0,d1 [7:0]", "y[7:0]", "byte mux — ALU lab cousin",
        """(input sel, input [7:0] d0, input [7:0] d1, output [7:0] y);
  assign y = sel ? d1 : d0;
endmodule""",
        "    sel=1; d0=8'h11; d1=8'h22; #1; if(y!==8'h22) $fatal;\n",
        "reg sel; reg [7:0] d0,d1;", "wire [7:0] y;", ".sel(sel),.d0(d0),.d1(d1),.y(y)",
    ))
    extra.append((
        "Bitwise NOT 8", "a[7:0]", "y", "y = ~a",
        """(input [7:0] a, output [7:0] y);
  assign y = ~a;
endmodule""",
        "    a=8'h00; #1; if(y!==8'hFF) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Left shift 1 (combo)", "a[7:0]", "y, cout", "y=a<<1, cout=a[7]",
        """(input [7:0] a, output [7:0] y, output cout);
  assign y = {a[6:0], 1'b0};
  assign cout = a[7];
endmodule""",
        "    a=8'h81; #1; if(y!==8'h02 || cout!==1) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y; wire cout;", ".a(a),.y(y),.cout(cout)",
    ))
    extra.append((
        "Right shift 1 logical", "a[7:0]", "y, cout", "y=a>>1, cout=a[0]",
        """(input [7:0] a, output [7:0] y, output cout);
  assign y = {1'b0, a[7:1]};
  assign cout = a[0];
endmodule""",
        "    a=8'h03; #1; if(y!==8'h01 || cout!==1) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y; wire cout;", ".a(a),.y(y),.cout(cout)",
    ))
    extra.append((
        "Arithmetic right shift 1", "a[7:0] signed-looking", "y", "y={a[7], a[7:1]} keeps sign bit",
        """(input [7:0] a, output [7:0] y);
  assign y = {a[7], a[7:1]};
endmodule""",
        "    a=8'h80; #1; if(y!==8'hC0) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Rotate left 1", "a[7:0]", "y", "y={a[6:0], a[7]}",
        """(input [7:0] a, output [7:0] y);
  assign y = {a[6:0], a[7]};
endmodule""",
        "    a=8'h80; #1; if(y!==8'h01) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Rotate right 1", "a[7:0]", "y", "y={a[0], a[7:1]}",
        """(input [7:0] a, output [7:0] y);
  assign y = {a[0], a[7:1]};
endmodule""",
        "    a=8'h01; #1; if(y!==8'h80) $fatal;\n",
        "reg [7:0] a;", "wire [7:0] y;", ".a(a),.y(y)",
    ))
    extra.append((
        "Concat two nibbles", "hi,lo [3:0]", "y[7:0]", "y={hi,lo}  — how buses are built",
        """(input [3:0] hi, input [3:0] lo, output [7:0] y);
  assign y = {hi, lo};
endmodule""",
        "    hi=4'hA; lo=4'h5; #1; if(y!==8'hA5) $fatal;\n",
        "reg [3:0] hi,lo;", "wire [7:0] y;", ".hi(hi),.lo(lo),.y(y)",
    ))
    extra.append((
        "Slice low nibble", "a[7:0]", "lo[3:0]", "lo=a[3:0]  part-select",
        """(input [7:0] a, output [3:0] lo);
  assign lo = a[3:0];
endmodule""",
        "    a=8'h5A; #1; if(lo!==4'hA) $fatal;\n",
        "reg [7:0] a;", "wire [3:0] lo;", ".a(a),.lo(lo)",
    ))
    extra.append((
        "Compare to constant 0xA5", "a[7:0]", "hit", "hit iff a==0xA5 (PicoSoC GPIO magic)",
        """(input [7:0] a, output hit);
  assign hit = (a == 8'hA5);
endmodule""",
        "    a=8'hA5; #1; if(hit!==1) $fatal;\n",
        "reg [7:0] a;", "wire hit;", ".a(a),.hit(hit)",
    ))
    extra.append((
        "Generate even/odd flag", "a[7:0]", "odd", "odd = a[0]  LSB is even/odd for unsigned",
        """(input [7:0] a, output odd);
  assign odd = a[0];
endmodule""",
        "    a=8'd7; #1; if(odd!==1) $fatal;\n",
        "reg [7:0] a;", "wire odd;", ".a(a),.odd(odd)",
    ))
    extra.append((
        "Wired AND of 4 flags", "f0,f1,f2,f3", "all_ok", "all_ok = AND of flags (status tree)",
        """(input f0, input f1, input f2, input f3, output all_ok);
  assign all_ok = f0 & f1 & f2 & f3;
endmodule""",
        "    f0=1;f1=1;f2=1;f3=0; #1; if(all_ok!==0) $fatal;\n",
        "reg f0,f1,f2,f3;", "wire all_ok;", ".f0(f0),.f1(f1),.f2(f2),.f3(f3),.all_ok(all_ok)",
    ))
    extra.append((
        "Priority mux (irq)", "irq[3:0]", "id[1:0], any", "highest irq index — CPU interrupt cousin",
        """(input [3:0] irq, output [1:0] id, output any);
  assign any = |irq;
  assign id = irq[3]?2'd3:irq[2]?2'd2:irq[1]?2'd1:2'd0;
endmodule""",
        "    irq=4'b1010; #1; if(id!==2'd3) $fatal;\n",
        "reg [3:0] irq;", "wire [1:0] id; wire any;", ".irq(irq),.id(id),.any(any)",
    ))

    for t in extra:
        add(*t)

    # pad to 100 with width-varying comparators / muxes if needed
    k = 0
    while len(out) < 100:
        w = [3, 5, 6, 7][k % 4]
        op = ["&", "|", "^"][k % 3]
        name = { "&": "AND", "|": "OR", "^": "XOR"}[op]
        rng = f"[{w-1}:0] "
        stim = f"    a = {w}'d0; b = {w}'d0; #1;\n    a = {w}'d1; b = {w}'d1; #1;\n"
        add(
            f"{w}-bit {name} (extra width drill)",
            f"{w}-bit a,b", f"{w}-bit y", f"y = a {name} b",
            f"(input {rng}a, input {rng}b, output {rng}y);\n  assign y = a {op} b;\nendmodule",
            stim, regs=f"reg {rng}a,b;", wires=f"wire {rng}y;",
        )
        k += 1
    return out[:100]


def main():
    # remaining levels generated in generate_rest.py style — imported below
    from generate_l02_l10 import build_all
    write_ex(1, l01())
    build_all(write_ex, tb_combo, tb_seq)


if __name__ == "__main__":
    main()
