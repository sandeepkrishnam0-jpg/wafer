#!/usr/bin/env python3
"""Original CMOS-track problems for the Wafer Learn judge.

Companion to the public chapter outline of Weste & Harris,
CMOS VLSI Design, 4th ed. (2010). Not a reproduction of that book.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RTL = ROOT / "learn" / "cmos-vlsi-4e" / "rtl"
OUT = ROOT / "src" / "lib" / "learn"

# id, chapter, title, diff, tags, i, o, rel, why, clk, fail, body (inside module)
SPECS: list[dict] = []


def add(pid, ch, title, diff, tags, i, o, rel, why, clk, fail, ports, body):
    SPECS.append(
        dict(
            id=pid,
            chapter=ch,
            title=title,
            diff=diff,
            tags=tags,
            i=i,
            o=o,
            rel=rel,
            why=why,
            clk=clk,
            fail=fail,
            ports=ports,
            body=body,
        )
    )


add(
    "C01-001", 1, "CMOS inverter (logic)", "Easy", ["cmos", "combo"],
    "1-bit a", "1-bit y", "y = NOT a",
    "A CMOS inverter is a pMOS pull-up and nMOS pull-down. At the logic level that is a complement.",
    "No clock. y tracks a in the same timestep.",
    "Leaving y floating (no driver) is the switch-level equivalent of both transistors off.",
    "input a, output y", "  assign y = ~a;\n",
)
add(
    "C01-002", 1, "Restoring buffer", "Easy", ["cmos", "combo"],
    "1-bit a", "1-bit y", "y = a",
    "Two inverters restore a full level. One inverter does not.",
    "No clock.",
    "A single pass transistor does not restore; this problem is the restored case.",
    "input a, output y", "  assign y = a;\n",
)
add(
    "C09-001", 9, "NAND2", "Easy", ["cmos", "combo"],
    "a, b", "y", "y = ~(a & b)",
    "Series nMOS, parallel pMOS. Output falls only when both inputs are 1.",
    "No clock.",
    "Swapping to NOR changes the series stack and the truth table.",
    "input a, input b, output y", "  assign y = ~(a & b);\n",
)
add(
    "C09-002", 9, "NOR2", "Easy", ["cmos", "combo"],
    "a, b", "y", "y = ~(a | b)",
    "Parallel nMOS, series pMOS. Either input high pulls y down.",
    "No clock.",
    "NOR is slower to rise (series pMOS) than NAND is to fall. Logic still matches the table.",
    "input a, input b, output y", "  assign y = ~(a | b);\n",
)
add(
    "C09-003", 9, "AOI21", "Easy", ["cmos", "combo"],
    "a, b, c", "y", "y = ~((a & b) | c)",
    "And-or-invert is one complex gate: fewer stages than NAND+NOR.",
    "No clock.",
    "Forgetting the outer invert yields AO21, not AOI21.",
    "input a, input b, input c, output y", "  assign y = ~((a & b) | c);\n",
)
add(
    "C09-004", 9, "OAI21", "Easy", ["cmos", "combo"],
    "a, b, c", "y", "y = ~((a | b) & c)",
    "Or-and-invert is the dual complex gate.",
    "No clock.",
    "Dual of AOI is not the same Boolean function.",
    "input a, input b, input c, output y", "  assign y = ~((a | b) & c);\n",
)
add(
    "C09-005", 9, "2:1 mux", "Easy", ["cmos", "combo"],
    "sel, d0, d1", "y", "y = sel ? d1 : d0",
    "A mux is a transmission-gate or AOI network. Select must be a data input, never a clock.",
    "No clock.",
    "Using sel as a clock is a glitch hazard.",
    "input sel, input d0, input d1, output y", "  assign y = sel ? d1 : d0;\n",
)
add(
    "C09-006", 9, "Full adder", "Medium", ["cmos", "datapath"],
    "a, b, cin", "sum, cout", "{cout,sum} = a+b+cin",
    "Mirror adder / majority carry. Sum is the odd parity of three bits.",
    "No clock. Carry is combo — a ripple chain is a long path.",
    "Dropping cin makes a half adder. STA will miss a 32-bit ripple.",
    "input a, input b, input cin, output sum, output cout",
    "  assign {cout, sum} = a + b + cin;\n",
)
add(
    "C09-007", 9, "4-bit ripple sum", "Medium", ["cmos", "datapath"],
    "a[3:0], b[3:0]", "sum[3:0], cout", "{cout,sum} = a+b",
    "Each bit is a full adder. Delay grows with N (logical effort of the carry chain).",
    "No clock. This is the unpipelined critical path.",
    "An 8-bit result assigned to 4 bits silently drops cout.",
    "input [3:0] a, input [3:0] b, output [3:0] sum, output cout",
    "  assign {cout, sum} = a + b;\n",
)
add(
    "C09-008", 9, "Majority of 3", "Easy", ["cmos", "combo"],
    "a, b, c", "y", "y = 1 if at least two inputs are 1",
    "Carry of a full adder is a majority gate.",
    "No clock.",
    "XOR is not majority.",
    "input a, input b, input c, output y",
    "  assign y = (a & b) | (b & c) | (a & c);\n",
)
add(
    "C09-009", 9, "Even parity of 4", "Easy", ["cmos", "combo"],
    "d[3:0]", "p", "p = d[3]^d[2]^d[1]^d[0]",
    "Parity is an XOR tree. Used for cheap error detection, not correction.",
    "No clock.",
    "Odd vs even: forgetting one bit flips the check.",
    "input [3:0] d, output p", "  assign p = ^d;\n",
)
add(
    "C10-001", 10, "D flip-flop", "Medium", ["cmos", "seq"],
    "clk, d", "q", "q <= d on posedge",
    "A flip-flop is two latches (master-slave) or a pulse-triggered register. Sample on the edge.",
    "q changes only on posedge. Hold d stable for setup/hold around that edge.",
    "Blocking = inside the edge races with other flops. No reset means X until the first edge.",
    "input clk, input d, output reg q",
    "  always @(posedge clk) q <= d;\n",
)
add(
    "C10-002", 10, "DFF, sync reset", "Medium", ["cmos", "seq"],
    "clk, rst, d", "q", "on posedge, q<=0 if rst else q<=d",
    "Synchronous reset is just a mux in front of the slave. It needs a clock edge.",
    "rst is sampled on posedge. It is not an async clear pin.",
    "Expecting q to fall the moment rst rises, with no clock, fails.",
    "input clk, input rst, input d, output reg q",
    "  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else q <= d;\n  end\n",
)
add(
    "C10-003", 10, "DFF, async reset", "Medium", ["cmos", "seq"],
    "clk, rst, d", "q", "q<=0 if rst else q<=d on posedge",
    "Async reset is a transistor path that clears the latch without a clock. Release it synchronously.",
    "q clears immediately when rst is 1, and captures d only on posedge when rst is 0.",
    "Deasserting rst near a clock edge is a recovery/removal violation.",
    "input clk, input rst, input d, output reg q",
    "  always @(posedge clk or posedge rst) begin\n    if (rst) q <= 1'b0;\n    else q <= d;\n  end\n",
)
add(
    "C10-004", 10, "Enabled flop", "Medium", ["cmos", "seq"],
    "clk, rst, en, d", "q", "if rst q<=0 else if en q<=d else hold",
    "Clock-enable is a feedback mux. Do not AND the clock.",
    "en is sampled on the edge. Gating clk with en glitches.",
    "Illegal ICG: assign gclk = clk & en.",
    "input clk, input rst, input en, input d, output reg q",
    "  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else if (en) q <= d;\n  end\n",
)
add(
    "C10-005", 10, "Toggle flop", "Medium", ["cmos", "seq"],
    "clk, rst, t", "q", "if rst q<=0 else if t q<=~q",
    "A T flop is a D flop with d = q ^ t. Divides the clock when t is held 1.",
    "Toggles on posedge only while t is 1.",
    "Using clk as data into an XOR of q is not a clean divider if t glitches.",
    "input clk, input rst, input t, output reg q",
    "  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else if (t) q <= ~q;\n  end\n",
)
add(
    "C10-006", 10, "4-bit shift register", "Medium", ["cmos", "seq"],
    "clk, rst, sin", "q[3:0]", "q <= {q[2:0], sin} after reset 0",
    "A shift register is N flops in series. Scan chains are this structure.",
    "One bit moves per posedge.",
    "Shifting the wrong direction breaks scan-out order.",
    "input clk, input rst, input sin, output reg [3:0] q",
    "  always @(posedge clk) begin\n    if (rst) q <= 4'b0;\n    else q <= {q[2:0], sin};\n  end\n",
)
add(
    "C10-007", 10, "4-bit counter", "Medium", ["cmos", "seq"],
    "clk, rst", "q[3:0]", "q <= 0 if rst else q+1",
    "A binary counter is an incrementer in front of a register.",
    "Counts on posedge. Reset is synchronous here.",
    "A combo incrementer without the flop is not a counter.",
    "input clk, input rst, output reg [3:0] q",
    "  always @(posedge clk) begin\n    if (rst) q <= 4'b0;\n    else q <= q + 4'd1;\n  end\n",
)
add(
    "C10-008", 10, "2-flop synchronizer", "Hard", ["cmos", "cdc"],
    "clk, rst, async_in", "q", "q is async_in delayed two posedges",
    "Two flops cut the metastability window for a single-bit CDC. Not a bus synchronizer.",
    "q updates on posedge of the destination clock only.",
    "One flop is not enough. A 2FF does not make a multi-bit bus coherent.",
    "input clk, input rst, input async_in, output q",
    "  reg s0, s1;\n  always @(posedge clk) begin\n    if (rst) begin s0 <= 1'b0; s1 <= 1'b0; end\n    else begin s0 <= async_in; s1 <= s0; end\n  end\n  assign q = s1;\n",
)
add(
    "C11-001", 11, "8-bit adder", "Medium", ["cmos", "datapath"],
    "a[7:0], b[7:0]", "sum[7:0], cout", "{cout,sum}=a+b",
    "Datapath add. A prefix/carry-lookahead adder cuts the log-N delay; this problem is the function.",
    "No clock.",
    "Signed compare on an unsigned sum is a separate bug.",
    "input [7:0] a, input [7:0] b, output [7:0] sum, output cout",
    "  assign {cout, sum} = a + b;\n",
)
add(
    "C11-002", 11, "Equality and greater", "Medium", ["cmos", "datapath"],
    "a[7:0], b[7:0]", "eq, gt", "eq=(a==b), gt=(a>b) unsigned",
    "A magnitude comparator is a chain of bitwise tests.",
    "No clock.",
    "Signed > needs a different circuit. This one is unsigned.",
    "input [7:0] a, input [7:0] b, output eq, output gt",
    "  assign eq = (a == b);\n  assign gt = (a > b);\n",
)
add(
    "C11-003", 11, "Logical left shift by 1", "Easy", ["cmos", "datapath"],
    "a[7:0]", "y[7:0]", "y = {a[6:0], 1'b0}",
    "A shifter is a mux network (barrel) or wiring. Multiply-by-2 unsigned.",
    "No clock.",
    "Arithmetic right shift sign-extends; this problem does not.",
    "input [7:0] a, output [7:0] y", "  assign y = {a[6:0], 1'b0};\n",
)
add(
    "C11-004", 11, "ALU slice", "Hard", ["cmos", "datapath"],
    "op[1:0], a[7:0], b[7:0]", "y[7:0]", "0 add, 1 and, 2 or, 3 xor",
    "An ALU is a function unit selected by an opcode, the heart of a datapath.",
    "No clock. Missing default infers a latch.",
    "A latch here fails synthesis and holds a stale y.",
    "input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y",
    "  always @(*) begin\n    case (op)\n      2'd0: y = a + b;\n      2'd1: y = a & b;\n      2'd2: y = a | b;\n      default: y = a ^ b;\n    endcase\n  end\n",
)
add(
    "C12-001", 12, "16x8 ROM", "Medium", ["cmos", "array"],
    "addr[3:0]", "dout[7:0]", "dout = addr * 3 (constant table)",
    "A ROM is a decoder plus pull-downs. Here the table is addr*3 so the function is obvious.",
    "No clock. Combinational read.",
    "An address outside 0..15 wraps in 4 bits; do not expect an error flag.",
    "input [3:0] addr, output [7:0] dout",
    "  assign dout = {4'b0, addr} * 8'd3;\n",
)
add(
    "C12-002", 12, "16x8 RAM", "Hard", ["cmos", "array"],
    "clk, we, addr[3:0], din[7:0]", "dout[7:0]", "sync write, combo read of mem[addr]",
    "SRAM array: wordline, bitlines, sense amp. This model is the RTL contract of that array.",
    "Write commits on posedge when we=1. Read is the current word.",
    "Reading the address you just wrote in the same cycle is a race if the write is NBA and the read is combo of the old value until the edge.",
    "input clk, input we, input [3:0] addr, input [7:0] din, output [7:0] dout",
    "  reg [7:0] mem [0:15];\n  assign dout = mem[addr];\n  always @(posedge clk) if (we) mem[addr] <= din;\n",
)
add(
    "C12-003", 12, "4x8 register file", "Hard", ["cmos", "array"],
    "clk, we, wa[1:0], ra[1:0], wd[7:0]", "rd[7:0]", "sync write port, combo read port",
    "A register file is a small multiport SRAM. One write, one read.",
    "Write on posedge. Read is combo.",
    "Same-port write/read conflict: read sees old data until the edge settles.",
    "input clk, input we, input [1:0] wa, input [1:0] ra, input [7:0] wd, output [7:0] rd",
    "  reg [7:0] rf [0:3];\n  assign rd = rf[ra];\n  always @(posedge clk) if (we) rf[wa] <= wd;\n",
)
add(
    "C13-001", 13, "Multiply-accumulate", "Hard", ["cmos", "tpu"],
    "clk, rst, en, a[7:0], b[7:0]", "y[15:0]", "if rst y<=0 else if en y<=y+a*b",
    "A processing element: psum' = psum + a*w. Stationary data cuts SRAM energy.",
    "MAC commits on posedge when en=1.",
    "A combo multiply without the accumulator is not a MAC. Overflow of 16 bits wraps.",
    "input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [15:0] y",
    "  always @(posedge clk) begin\n    if (rst) y <= 16'd0;\n    else if (en) y <= y + a * b;\n  end\n",
)
add(
    "C13-002", 13, "CRC-style running xor", "Medium", ["cmos", "serial"],
    "clk, rst, din", "crc", "crc <= 0 if rst else crc ^ din",
    "A cheap serial checksum. A real CRC uses a polynomial; this problem is the register form.",
    "One bit XORs in per clock.",
    "Forgetting reset makes the signature depend on X.",
    "input clk, input rst, input din, output reg crc",
    "  always @(posedge clk) begin\n    if (rst) crc <= 1'b0;\n    else crc <= crc ^ din;\n  end\n",
)
add(
    "C15-001", 15, "Scan flop", "Hard", ["cmos", "dft"],
    "clk, rst, se, d, si", "q", "if rst q<=0 else q<= se?si:d",
    "Mux-D scan: se selects scan-in. ATPG then treats logic between flops as combinational.",
    "Shift when se=1, capture when se=0, both on posedge.",
    "The scan path is short and usually fails hold, not setup.",
    "input clk, input rst, input se, input d, input si, output reg q",
    "  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else if (se) q <= si;\n    else q <= d;\n  end\n",
)
add(
    "C15-002", 15, "Parity check", "Easy", ["cmos", "dft"],
    "data[7:0], parity", "err", "err = (^data) ^ parity",
    "A parity checker flags odd disagreement. It does not locate the bit.",
    "No clock. Combo checker.",
    "Even-parity convention must match the generator or every word looks bad.",
    "input [7:0] data, input parity, output err",
    "  assign err = (^data) ^ parity;\n",
)
add(
    "C15-003", 15, "Sticky error latch", "Medium", ["cmos", "dft"],
    "clk, rst, err_in", "err", "set on err_in, clear only on rst",
    "Once a checker fires, hold the flag until reset so a one-cycle pulse is not missed.",
    "Sets on the posedge when err_in is 1. rst clears.",
    "A combo err_in that drops before you sample looks like a pass.",
    "input clk, input rst, input err_in, output reg err",
    "  always @(posedge clk) begin\n    if (rst) err <= 1'b0;\n    else if (err_in) err <= 1'b1;\n  end\n",
)
add(
    "C05-001", 5, "Activity-gated datapath", "Hard", ["cmos", "power"],
    "clk, rst, en, a[7:0], b[7:0]", "y[7:0]", "if rst y<=0 else if en y<=a+b else hold",
    "Operand isolation / clock enable: do not toggle the adder result into the register when en=0. Power is alpha*C*V^2*f.",
    "en gates the register, not the clock pin.",
    "AND-gating clk creates a glitch and an untimed clock.",
    "input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [7:0] y",
    "  always @(posedge clk) begin\n    if (rst) y <= 8'd0;\n    else if (en) y <= a + b;\n  end\n",
)


def main() -> None:
    RTL.mkdir(parents=True, exist_ok=True)
    meta = []
    pack = {}
    for s in SPECS:
        top = "cmos_" + s["id"].lower().replace("-", "_")
        golden = (
            f"// {s['id']}  {s['title']}\n"
            f"// I: {s['i']}\n// O: {s['o']}\n// REL: {s['rel']}\n"
            f"module {top} ({s['ports']});\n{s['body']}endmodule\n"
        )
        stub = f"module {top} ({s['ports']});\n  // TODO: {s['rel']}\nendmodule\n"
        (RTL / f"{s['id']}.v").write_text(golden)
        seq = "clk" in s["ports"]
        ports = parse_ports(s["ports"])
        meta.append(
            {
                "id": s["id"],
                "level": s["chapter"],
                "n": int(s["id"].split("-")[1]),
                "title": s["title"],
                "diff": s["diff"],
                "tags": s["tags"],
                "i": s["i"],
                "o": s["o"],
                "rel": s["rel"],
                "top": top,
                "ports": ports,
                "seq": seq,
            }
        )
        pack[s["id"]] = {
            "golden": golden,
            "stub": stub,
            "why": s["why"],
            "clk": s["clk"],
            "fail": s["fail"],
        }
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "cmos-meta.json").write_text(json.dumps({"count": len(meta), "problems": meta}))
    (OUT / "cmos.json").write_text(json.dumps(pack))
    lines = [
        "# CMOS track — code problems",
        "",
        "Original problems. Solutions are the `.v` files next door and the in-app **Solution** button.",
        "",
        "| Id | Chapter | Title | I | O |",
        "|---|---|---|---|---|",
    ]
    for s in SPECS:
        lines.append(
            f"| `{s['id']}` | {s['chapter']} | {s['title']} | {s['i']} | {s['o']} |"
        )
    lines.append("")
    lines.append("Open **Learn → CMOS 4e** in the app. Submit compares your RTL to the golden on the same vectors.")
    lines.append("")
    (ROOT / "learn" / "cmos-vlsi-4e" / "PROBLEMS.md").write_text("\n".join(lines) + "\n")
    print(f"wrote {len(SPECS)} CMOS problems")


def parse_ports(sig: str) -> list[dict]:
    import re

    ports = []
    re_p = re.compile(
        r"\b(input|output|inout)\s+(?:wire\s+|reg\s+)?(?:signed\s+)?(?:\[(\d+)\s*:\s*(\d+)\]\s+)?([A-Za-z_]\w*)"
    )
    for m in re_p.finditer(sig):
        msb = int(m.group(2)) if m.group(2) else 0
        lsb = int(m.group(3)) if m.group(3) else 0
        ports.append({"name": m.group(4), "dir": m.group(1), "width": abs(msb - lsb) + 1})
    return ports


if __name__ == "__main__":
    main()
