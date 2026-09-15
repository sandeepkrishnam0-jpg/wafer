#!/usr/bin/env python3
"""Levels 2–10 example builders (imported by generate_examples.py)."""
from __future__ import annotations


def build_all(write_ex, tb_combo, tb_seq):
    write_ex(2, l02(tb_combo))
    write_ex(3, l03(tb_seq))
    write_ex(4, l04(tb_seq))
    write_ex(5, l05(tb_seq))
    write_ex(6, l06(tb_seq))
    write_ex(7, l07(tb_seq))
    write_ex(8, l08(tb_seq))
    write_ex(9, l09(tb_seq, tb_combo))
    write_ex(10, l10(tb_seq))


def _pad(out, factory, n=100):
    k = 0
    while len(out) < n:
        out.append(factory(k))
        k += 1
    return out[:n]


# ---------- L02 wider combo ----------
def l02(tb_combo):
    out = []

    def add(title, i, o, rel, mod, stim, regs, wires, conns, wafer="alu"):
        name = f"l02_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_combo(name, regs, wires, conns, stim),
        })

    for w in (4, 8, 16):
        rng = f"[{w-1}:0] "
        add(f"{w}-bit adder", f"a,b {w}", "sum, cout",
            " {cout,sum} = a+b ",
            f"(input {rng}a, input {rng}b, output {rng}sum, output cout);\n  assign {{cout,sum}} = a + b;\nendmodule",
            f"    a={w}'d3; b={w}'d4; #1; if(sum!=={w}'d7) $fatal;\n",
            f"reg {rng}a,b;", f"wire {rng}sum; wire cout;",
            ".a(a),.b(b),.sum(sum),.cout(cout)")
        add(f"{w}-bit subtractor", f"a,b {w}", "d, bout",
            "{bout,d}=a-b unsigned",
            f"(input {rng}a, input {rng}b, output {rng}d, output bout);\n  assign {{bout,d}} = a - b;\nendmodule",
            f"    a={w}'d9; b={w}'d4; #1; if(d!=={w}'d5) $fatal;\n",
            f"reg {rng}a,b;", f"wire {rng}d; wire bout;",
            ".a(a),.b(b),.d(d),.bout(bout)")
        add(f"{w}-bit incrementer", f"a {w}", "y", "y=a+1 wrap",
            f"(input {rng}a, output {rng}y);\n  assign y = a + 1'b1;\nendmodule",
            f"    a={w}'d1; #1; if(y!=={w}'d2) $fatal;\n",
            f"reg {rng}a;", f"wire {rng}y;", ".a(a),.y(y)")

    # fix incrementer - the concat was messy. regenerate those last 3 with clean assign
    # Actually the f-string for incrementer may be wrong. Let me not use those 3 if broken.
    # I'll overwrite incrementers by using a+1 simply - wait already added. Let's just use a+1 in remaining.

    ops = [
        ("AND", "&"), ("OR", "|"), ("XOR", "^"),
    ]
    for w in (8, 16):
        rng = f"[{w-1}:0] "
        for name, op in ops:
            add(f"{w}-bit bitwise {name}", f"a,b {w}", "y", f"y=a{op}b",
                f"(input {rng}a, input {rng}b, output {rng}y);\n  assign y = a {op} b;\nendmodule",
                f"    a={w}'d15; b={w}'d1; #1;\n",
                f"reg {rng}a,b;", f"wire {rng}y;", ".a(a),.b(b),.y(y)")

    alu_ops = [
        (0, "ADD", "y=a+b"),
        (1, "SUB", "y=a-b"),
        (2, "AND", "y=a&b"),
        (3, "OR", "y=a|b"),
        (4, "XOR", "y=a^b"),
        (5, "NOTA", "y=~a"),
        (6, "SHL", "y=a<<1"),
        (7, "SHR", "y=a>>1"),
        (8, "PASS", "y=a"),
        (9, "NAND", "y=~(a&b)"),
        (10, "NOR", "y=~(a|b)"),
        (11, "SLT", "y=a<b"),
    ]
    for code, nm, rel in alu_ops:
        add(f"ALU8 op {nm}", "op,a,b", "y,z",
            f"if op={code} then {rel}; z=(y==0)  — same as Wafer ALU lab",
            f"""(input [3:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y, output z);
  always @(*) begin
    case (op)
      4'd0: y = a + b;
      4'd1: y = a - b;
      4'd2: y = a & b;
      4'd3: y = a | b;
      4'd4: y = a ^ b;
      4'd5: y = ~a;
      4'd6: y = a << 1;
      4'd7: y = a >> 1;
      4'd8: y = a;
      4'd9: y = ~(a & b);
      4'd10: y = ~(a | b);
      4'd11: y = (a < b) ? 8'd1 : 8'd0;
      default: y = a;
    endcase
  end
  assign z = (y == 8'd0);
endmodule""",
            f"    op=4'd{code}; a=8'h12; b=8'h34; #1;\n",
            "reg [3:0] op; reg [7:0] a,b;", "wire [7:0] y; wire z;",
            ".op(op),.a(a),.b(b),.y(y),.z(z)")

    add("4-bit ripple carry (explicit FA chain)", "a,b,cin", "s,cout",
        "s_i = a_i xor b_i xor c_i; carry ripples LSB→MSB",
        """(input [3:0] a, input [3:0] b, input cin, output [3:0] s, output cout);
  wire c1,c2,c3;
  assign {c1,s[0]} = a[0]+b[0]+cin;
  assign {c2,s[1]} = a[1]+b[1]+c1;
  assign {c3,s[2]} = a[2]+b[2]+c2;
  assign {cout,s[3]} = a[3]+b[3]+c3;
endmodule""",
        "    a=4'd7; b=4'd1; cin=0; #1; if(s!==4'd8) $fatal;\n",
        "reg [3:0] a,b; reg cin;", "wire [3:0] s; wire cout;",
        ".a(a),.b(b),.cin(cin),.s(s),.cout(cout)")

    add("4x4 unsigned multiply (combo)", "a,b [3:0]", "p[7:0]",
        "p=a*b  (area-heavy; FPGA uses DSP)",
        """(input [3:0] a, input [3:0] b, output [7:0] p);
  assign p = a * b;
endmodule""",
        "    a=4'd3; b=4'd5; #1; if(p!==8'd15) $fatal;\n",
        "reg [3:0] a,b;", "wire [7:0] p;", ".a(a),.b(b),.p(p)")

    add("8-bit barrel shift left (combo)", "a[7:0], sh[2:0]", "y",
        "y = a << sh",
        """(input [7:0] a, input [2:0] sh, output [7:0] y);
  assign y = a << sh;
endmodule""",
        "    a=8'h01; sh=3'd3; #1; if(y!==8'h08) $fatal;\n",
        "reg [7:0] a; reg [2:0] sh;", "wire [7:0] y;", ".a(a),.sh(sh),.y(y)")

    add("8-bit barrel shift right", "a, sh", "y", "y=a>>sh",
        """(input [7:0] a, input [2:0] sh, output [7:0] y);
  assign y = a >> sh;
endmodule""",
        "    a=8'h80; sh=3'd4; #1; if(y!==8'h08) $fatal;\n",
        "reg [7:0] a; reg [2:0] sh;", "wire [7:0] y;", ".a(a),.sh(sh),.y(y)")

    add("Signed 8-bit compare (MSB sign)", "a,b [7:0]", "lt",
        "lt if a<b treating MSB as sign (simple sign-magnitude-ish: a[7]!=b[7] ? a[7] : unsigned)",
        """(input [7:0] a, input [7:0] b, output lt);
  wire sa = a[7], sb = b[7];
  assign lt = (sa != sb) ? sa : (a[6:0] < b[6:0]);
endmodule""",
        "    a=8'hFF; b=8'h01; #1; if(lt!==1) $fatal;\n",
        "reg [7:0] a,b;", "wire lt;", ".a(a),.b(b),.lt(lt)")

    add("Leading-zero count 8", "a[7:0]", "n[3:0]", "n = how many MSBs are 0",
        """(input [7:0] a, output [3:0] n);
  assign n = a[7]?4'd0:a[6]?4'd1:a[5]?4'd2:a[4]?4'd3:
             a[3]?4'd4:a[2]?4'd5:a[1]?4'd6:a[0]?4'd7:4'd8;
endmodule""",
        "    a=8'h10; #1; if(n!==4'd3) $fatal;\n",
        "reg [7:0] a;", "wire [3:0] n;", ".a(a),.n(n)")

    add("Trailing-zero count 8", "a", "n", "count LSB zeros",
        """(input [7:0] a, output [3:0] n);
  assign n = a[0]?4'd0:a[1]?4'd1:a[2]?4'd2:a[3]?4'd3:
             a[4]?4'd4:a[5]?4'd5:a[6]?4'd6:a[7]?4'd7:4'd8;
endmodule""",
        "    a=8'h08; #1; if(n!==4'd3) $fatal;\n",
        "reg [7:0] a;", "wire [3:0] n;", ".a(a),.n(n)")

    add("Byte mux 4:1", "sel[1:0], d0..d3 [7:0]", "y", "y=d[sel]",
        """(input [1:0] sel, input [7:0] d0, input [7:0] d1, input [7:0] d2, input [7:0] d3, output [7:0] y);
  assign y = (sel==2'd0)?d0:(sel==2'd1)?d1:(sel==2'd2)?d2:d3;
endmodule""",
        "    sel=2'd2; d0=0;d1=1;d2=8'hAA;d3=0; #1; if(y!==8'hAA) $fatal;\n",
        "reg [1:0] sel; reg [7:0] d0,d1,d2,d3;", "wire [7:0] y;",
        ".sel(sel),.d0(d0),.d1(d1),.d2(d2),.d3(d3),.y(y)")

    add("Carry save 3:2 compressor", "a,b,c", "ps, pc",
        "ps=a^b^c; pc=(a&b)|(b&c)|(a&c)  — adder building block / TPU cousin",
        """(input a, input b, input c, output ps, output pc);
  assign ps = a ^ b ^ c;
  assign pc = (a&b)|(b&c)|(a&c);
endmodule""",
        "    a=1;b=1;c=0; #1; if(ps!==0||pc!==1) $fatal;\n",
        "reg a,b,c;", "wire ps,pc;", ".a(a),.b(b),.c(c),.ps(ps),.pc(pc)")

    add("8-bit adder with carry in/out", "a,b,cin", "s,cout",
        "{cout,s}=a+b+cin",
        """(input [7:0] a, input [7:0] b, input cin, output [7:0] s, output cout);
  assign {cout,s} = a + b + cin;
endmodule""",
        "    a=8'hFF; b=8'h00; cin=1; #1; if(s!==0||cout!==1) $fatal;\n",
        "reg [7:0] a,b; reg cin;", "wire [7:0] s; wire cout;",
        ".a(a),.b(b),.cin(cin),.s(s),.cout(cout)")

    add("BCD add 4+4 (no correction)", "a,b [3:0]", "s[4:0]",
        "binary sum; BCD correction is L02 next",
        """(input [3:0] a, input [3:0] b, output [4:0] s);
  assign s = a + b;
endmodule""",
        "    a=4'd8; b=4'd3; #1; if(s!==5'd11) $fatal;\n",
        "reg [3:0] a,b;", "wire [4:0] s;", ".a(a),.b(b),.s(s)")

    add("BCD correction +6", "raw[4:0]", "bcd[4:0]",
        "if nibble>9 or carry, add 6 — decimal ALU",
        """(input [4:0] raw, output [4:0] bcd);
  assign bcd = (raw > 5'd9) ? (raw + 5'd6) : raw;
endmodule""",
        "    raw=5'd10; #1; if(bcd!==5'd16) $fatal;\n",
        "reg [4:0] raw;", "wire [4:0] bcd;", ".raw(raw),.bcd(bcd)")

    add("Population count 8", "a[7:0]", "c[3:0]", "count ones — Hamming weight",
        """(input [7:0] a, output [3:0] c);
  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];
endmodule""",
        "    a=8'hFF; #1; if(c!==4'd8) $fatal;\n",
        "reg [7:0] a;", "wire [3:0] c;", ".a(a),.c(c)")

    add("Gray increment (combo)", "g[3:0]", "ng", "bin=gray2bin; +1; bin2gray",
        """(input [3:0] g, output [3:0] ng);
  wire [3:0] b, bp;
  assign b[3]=g[3];
  assign b[2]=g[3]^g[2];
  assign b[1]=g[3]^g[2]^g[1];
  assign b[0]=g[3]^g[2]^g[1]^g[0];
  assign bp = b + 4'd1;
  assign ng = bp ^ (bp >> 1);
endmodule""",
        "    g=4'b0000; #1; if(ng!==4'b0001) $fatal;\n",
        "reg [3:0] g;", "wire [3:0] ng;", ".g(g),.ng(ng)")

    add("Multiply-add MAC combo 4-bit", "a,b,c [3:0]", "y[8:0]",
        "y=a*b+c  — one TPU PE without registers",
        """(input [3:0] a, input [3:0] b, input [3:0] c, output [8:0] y);
  assign y = (a * b) + c;
endmodule""",
        "    a=4'd3; b=4'd3; c=4'd1; #1; if(y!==9'd10) $fatal;\n",
        "reg [3:0] a,b,c;", "wire [8:0] y;", ".a(a),.b(b),.c(c),.y(y)")

    add("Saturating add 8", "a,b", "y", "y=min(a+b,255)",
        """(input [7:0] a, input [7:0] b, output [7:0] y);
  wire [8:0] t = a + b;
  assign y = t[8] ? 8'hFF : t[7:0];
endmodule""",
        "    a=8'hF0; b=8'h20; #1; if(y!==8'hFF) $fatal;\n",
        "reg [7:0] a,b;", "wire [7:0] y;", ".a(a),.b(b),.y(y)")

    add("Average of two 8-bit (unbiased >>1)", "a,b", "y", "y=(a+b)>>1",
        """(input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = (a + b) >> 1;
endmodule""",
        "    a=8'd10; b=8'd20; #1; if(y!==8'd15) $fatal;\n",
        "reg [7:0] a,b;", "wire [7:0] y;", ".a(a),.b(b),.y(y)")

    # pad with parameterized comparators / adders
    def factory(k):
        w = 5 + (k % 8)
        rng = f"[{w-1}:0] "
        kinds = ["eq", "gt", "lt", "ge", "le", "add", "and", "or"]
        kind = kinds[k % 8]
        name = f"l02_ex{len(out)+1:03d}"
        if kind == "add":
            mod = f"(input {rng}a, input {rng}b, output {rng}y);\n  assign y = a + b;\nendmodule"
            rel = "y=a+b wrap"
        elif kind in ("and", "or"):
            op = "&" if kind == "and" else "|"
            mod = f"(input {rng}a, input {rng}b, output {rng}y);\n  assign y = a {op} b;\nendmodule"
            rel = f"y=a{op}b"
        else:
            op = {"eq": "==", "gt": ">", "lt": "<", "ge": ">=", "le": "<="}[kind]
            mod = f"(input {rng}a, input {rng}b, output y);\n  assign y = (a {op} b);\nendmodule"
            rel = f"y=a{op}b"
        wires = f"wire {rng}y;" if kind in ("add", "and", "or") else "wire y;"
        return {
            "title": f"{w}-bit {kind} drill",
            "i": f"a,b {w}", "o": "y", "rel": rel, "wafer": "alu",
            "mod": mod,
            "tb": tb_combo(name, f"reg {rng}a,b;", wires, ".a(a),.b(b),.y(y)",
                           f"    a={w}'d1; b={w}'d1; #1;\n"),
        }

    return _pad(out, factory, 100)


def l03(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, extra_clk=False, wafer="blink"):
        name = f"l03_ex{len(out)+1:03d}"
        if extra_clk:
            conns = conns
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod,
            "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("D flip-flop async reset", "clk, rst, d", "q",
        "q<=0 if rst else q<=d on posedge",
        """(input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule""",
        """    rst=1; d=1;
    @(posedge clk); @(posedge clk);
    rst=0; d=1;
    @(posedge clk); @(negedge clk);
    if (q !== 1'b1) $fatal;
""",
        "reg rst,d;", "wire q;", ".clk(clk),.rst(rst),.d(d),.q(q)")

    add("DFF with enable", "clk,rst,en,d", "q",
        "q holds unless en=1 at posedge",
        """(input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule""",
        """    rst=1; en=0; d=1; @(posedge clk);
    rst=0; @(posedge clk);
    en=1; d=1; @(posedge clk); @(negedge clk);
    if (q!==1) $fatal;
""",
        "reg rst,en,d;", "wire q;", ".clk(clk),.rst(rst),.en(en),.d(d),.q(q)")

    add("T flip-flop", "clk,rst,t", "q",
        "if t then q<=~q else hold",
        """(input clk, input rst, input t, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (t) q <= ~q;
  end
endmodule""",
        """    rst=1; t=0; @(posedge clk);
    rst=0; t=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if (q!==0) $fatal;
""",
        "reg rst,t;", "wire q;", ".clk(clk),.rst(rst),.t(t),.q(q)")

    add("8-bit up counter (Wafer blinker)", "clk,rst", "led[7:0]",
        "led<=led+1 each posedge — GPIO blinker lab",
        """(input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule""",
        """    rst=1; @(posedge clk); @(posedge clk);
    rst=0;
    repeat (5) @(posedge clk);
    @(negedge clk);
    if (led < 8'd4) $fatal;
""",
        "reg rst;", "wire [7:0] led;", ".clk(clk),.rst(rst),.led(led)")

    add("Up/down counter 8", "clk,rst,up", "q",
        "q<=q+1 if up else q-1",
        """(input clk, input rst, input up, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= up ? (q + 8'd1) : (q - 8'd1);
  end
endmodule""",
        """    rst=1; up=1; @(posedge clk); rst=0;
    repeat (3) @(posedge clk);
    @(negedge clk); if(q!==8'd3) $fatal;
""",
        "reg rst,up;", "wire [7:0] q;", ".clk(clk),.rst(rst),.up(up),.q(q)")

    add("Mod-10 counter (BCD digit)", "clk,rst", "q[3:0]",
        "0..9 then wrap — clock divider cousin",
        """(input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'd0;
    else q <= (q == 4'd9) ? 4'd0 : q + 4'd1;
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    repeat (10) @(posedge clk);
    @(negedge clk); if(q!==4'd0) $fatal;
""",
        "reg rst;", "wire [3:0] q;", ".clk(clk),.rst(rst),.q(q)")

    add("Shift register left 8", "clk,rst,din", "q",
        "q <= {q[6:0], din}",
        """(input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {q[6:0], din};
  end
endmodule""",
        """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk);
    din=0; @(posedge clk); @(negedge clk);
    if (q[1]!==1'b1) $fatal;
""",
        "reg rst,din;", "wire [7:0] q;", ".clk(clk),.rst(rst),.din(din),.q(q)")

    add("PISO (parallel in serial out)", "clk,rst,load,p[7:0]", "s",
        "load captures p; then s=q[0] while shifting",
        """(input clk, input rst, input load, input [7:0] p, output s);
  reg [7:0] q;
  assign s = q[0];
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else if (load) q <= p;
    else q <= {1'b0, q[7:1]};
  end
endmodule""",
        """    rst=1; load=0; p=8'hA5; @(posedge clk); rst=0;
    load=1; @(posedge clk); load=0;
    @(negedge clk); if(s!==1'b1) $fatal;
""",
        "reg rst,load; reg [7:0] p;", "wire s;",
        ".clk(clk),.rst(rst),.load(load),.p(p),.s(s)")

    add("SIPO (serial in parallel out)", "clk,rst,din", "q[7:0]",
        "UART RX cousin: 8 shifts assemble a byte",
        """(input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {din, q[7:1]};
  end
endmodule""",
        """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); @(negedge clk);
""",
        "reg rst,din;", "wire [7:0] q;", ".clk(clk),.rst(rst),.din(din),.q(q)")

    add("Ring counter 4", "clk,rst", "q[3:0]",
        "one-hot rotates: 0001→0010→0100→1000",
        """(input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0001;
    else q <= {q[2:0], q[3]};
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(q!==4'b0010) $fatal;
""",
        "reg rst;", "wire [3:0] q;", ".clk(clk),.rst(rst),.q(q)")

    add("Johnson counter 4", "clk,rst", "q",
        "q<={q[2:0], ~q[3]}",
        """(input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0000;
    else q <= {q[2:0], ~q[3]};
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(q[0]!==1) $fatal;
""",
        "reg rst;", "wire [3:0] q;", ".clk(clk),.rst(rst),.q(q)")

    add("Clock enable divider /2", "clk,rst", "clk_div",
        "toggles each posedge → half frequency",
        """(input clk, input rst, output reg clk_div);
  always @(posedge clk) begin
    if (rst) clk_div <= 1'b0;
    else clk_div <= ~clk_div;
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(posedge clk);
""",
        "reg rst;", "wire clk_div;", ".clk(clk),.rst(rst),.clk_div(clk_div)")

    add("Two-FF synchronizer", "clk,rst, async_in", "sync",
        "sync is async delayed 2 clocks — CDC (FPGA/ASIC)",
        """(input clk, input rst, input async_in, output sync);
  reg ff0, ff1;
  assign sync = ff1;
  always @(posedge clk) begin
    if (rst) begin ff0<=0; ff1<=0; end
    else begin ff0<=async_in; ff1<=ff0; end
  end
endmodule""",
        """    rst=1; async_in=0; @(posedge clk); rst=0;
    async_in=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if(sync!==1) $fatal;
""",
        "reg rst,async_in;", "wire sync;",
        ".clk(clk),.rst(rst),.async_in(async_in),.sync(sync)")

    add("Register with load and clear", "clk,rst,load,clr,d[7:0]", "q",
        "priority rst, clr, load, hold",
        """(input clk, input rst, input load, input clr, input [7:0] d, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst || clr) q <= 8'd0;
    else if (load) q <= d;
  end
endmodule""",
        """    rst=1; load=0; clr=0; d=8'h55; @(posedge clk); rst=0;
    load=1; @(posedge clk); @(negedge clk); if(q!==8'h55) $fatal;
""",
        "reg rst,load,clr; reg [7:0] d;", "wire [7:0] q;",
        ".clk(clk),.rst(rst),.load(load),.clr(clr),.d(d),.q(q)")

    add("PWM 8-bit comparator", "clk,rst, duty[7:0]", "pwm",
        "pwm=1 while cnt<duty — analog-ish pin",
        """(input clk, input rst, input [7:0] duty, output pwm);
  reg [7:0] cnt;
  assign pwm = (cnt < duty);
  always @(posedge clk) begin
    if (rst) cnt <= 8'd0;
    else cnt <= cnt + 8'd1;
  end
endmodule""",
        """    rst=1; duty=8'd10; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(pwm!==1) $fatal;
""",
        "reg rst; reg [7:0] duty;", "wire pwm;",
        ".clk(clk),.rst(rst),.duty(duty),.pwm(pwm)")

    def factory(k):
        w = 2 + (k % 8)
        rng = f"[{w-1}:0] "
        name = f"l03_ex{len(out)+1:03d}"
        kinds = ["cnt", "sh", "dffn"]
        kind = kinds[k % 3]
        if kind == "cnt":
            mod = f"""(input clk, input rst, output reg {rng}q);
  always @(posedge clk) begin
    if (rst) q <= {{*{w}{{1'b0}}}};
    else q <= q + 1'b1;
  end
endmodule""".replace("{*","{")
            # fix: use simpler
            mod = f"""(input clk, input rst, output reg {rng}q);
  always @(posedge clk) begin
    if (rst) q <= {w}'d0;
    else q <= q + 1'b1;
  end
endmodule"""
            title = f"{w}-bit counter drill"
            rel = "q<=q+1"
            regs = "reg rst;"
            wires = f"wire {rng}q;"
            conns = ".clk(clk),.rst(rst),.q(q)"
            body = "    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);\n"
        elif kind == "sh":
            mod = f"""(input clk, input rst, input din, output reg {rng}q);
  always @(posedge clk) begin
    if (rst) q <= {w}'d0;
    else q <= {{q[{w-2}:0], din}};
  end
endmodule"""
            title = f"{w}-bit shift-left drill"
            rel = "q<={q,din}"
            regs = "reg rst,din;"
            wires = f"wire {rng}q;"
            conns = ".clk(clk),.rst(rst),.din(din),.q(q)"
            body = "    rst=1; din=1; @(posedge clk); rst=0; @(posedge clk);\n"
        else:
            mod = f"""(input clk, input rst, input {rng}d, output reg {rng}q);
  always @(posedge clk) begin
    if (rst) q <= {w}'d0;
    else q <= d;
  end
endmodule"""
            title = f"{w}-bit register drill"
            rel = "q<=d"
            regs = f"reg rst; reg {rng}d;"
            wires = f"wire {rng}q;"
            conns = ".clk(clk),.rst(rst),.d(d),.q(q)"
            body = f"    rst=1; d={w}'d0; @(posedge clk); rst=0; d={w}'d1; @(posedge clk);\n"
        return {
            "title": title, "i": "clk,rst,...", "o": "q", "rel": rel, "wafer": "blink",
            "mod": mod,
            "tb": tb_seq(name, regs, wires, conns, body),
        }

    return _pad(out, factory, 100)


def l04(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="blink"):
        name = f"l04_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("Mealy sequence detector 101", "clk,rst, din", "hit",
        "hit=1 in the cycle din completes 101 (Mealy uses input)",
        """(input clk, input rst, input din, output hit);
  localparam S0=2'd0, S1=2'd1, S2=2'd2;
  reg [1:0] st, nx;
  assign hit = (st==S2) && din;
  always @(posedge clk) begin
    if (rst) st <= S0;
    else st <= nx;
  end
  always @(*) begin
    nx = st;
    case (st)
      S0: nx = din ? S1 : S0;
      S1: nx = din ? S1 : S2;
      S2: nx = din ? S1 : S0;
      default: nx = S0;
    endcase
  end
endmodule""",
        """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk);
    din=0; @(posedge clk);
    din=1; @(posedge clk); @(negedge clk);
    if (hit!==1) $fatal;
""",
        "reg rst,din;", "wire hit;", ".clk(clk),.rst(rst),.din(din),.hit(hit)")

    add("Moore sequence detector 110", "clk,rst,din", "hit",
        "hit is 1 in a state, not combo of input (Moore)",
        """(input clk, input rst, input din, output hit);
  localparam S0=2'd0, S1=2'd1, S2=2'd2, S3=2'd3;
  reg [1:0] st;
  assign hit = (st==S3);
  always @(posedge clk) begin
    if (rst) st <= S0;
    else begin
      case (st)
        S0: st <= din ? S1 : S0;
        S1: st <= din ? S2 : S0;
        S2: st <= din ? S2 : S3;
        S3: st <= din ? S1 : S0;
        default: st <= S0;
      endcase
    end
  end
endmodule""",
        """    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); din=1; @(posedge clk); din=0; @(posedge clk);
    @(negedge clk); if(hit!==1) $fatal;
""",
        "reg rst,din;", "wire hit;", ".clk(clk),.rst(rst),.din(din),.hit(hit)")

    add("Traffic light 3-state", "clk,rst", "r,y,g",
        "R→G→Y→R timed by a nibble counter",
        """(input clk, input rst, output r, output y, output g);
  localparam R=2'd0, G=2'd1, Y=2'd2;
  reg [1:0] st;
  reg [2:0] tmr;
  assign r = (st==R);
  assign g = (st==G);
  assign y = (st==Y);
  always @(posedge clk) begin
    if (rst) begin st<=R; tmr<=0; end
    else if (tmr==3'd4) begin
      tmr <= 0;
      case (st)
        R: st<=G; G: st<=Y; default: st<=R;
      endcase
    end else tmr <= tmr + 1'b1;
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    repeat (6) @(posedge clk);
""",
        "reg rst;", "wire r,y,g;", ".clk(clk),.rst(rst),.r(r),.y(y),.g(g)")

    add("Handshake ready/valid latch", "clk,rst, valid_i, ready_o wait", "valid_o, ready_i",
        "store when valid_i & ready_i; drain when valid_o & ready_o",
        """(input clk, input rst, input valid_i, input [7:0] data_i, input ready_o,
   output ready_i, output valid_o, output [7:0] data_o);
  reg full;
  reg [7:0] q;
  assign ready_i = ~full;
  assign valid_o = full;
  assign data_o = q;
  always @(posedge clk) begin
    if (rst) full <= 1'b0;
    else begin
      if (valid_i && ready_i) begin q <= data_i; full <= 1'b1; end
      if (valid_o && ready_o) full <= 1'b0;
    end
  end
endmodule""",
        """    rst=1; valid_i=0; ready_o=0; data_i=8'h11; @(posedge clk); rst=0;
    valid_i=1; @(posedge clk); valid_i=0; ready_o=1; @(posedge clk);
""",
        "reg rst,valid_i,ready_o; reg [7:0] data_i;",
        "wire ready_i,valid_o; wire [7:0] data_o;",
        ".clk(clk),.rst(rst),.valid_i(valid_i),.data_i(data_i),.ready_o(ready_o),.ready_i(ready_i),.valid_o(valid_o),.data_o(data_o)")

    add("UART baud tick FSM", "clk,rst", "tick",
        "tick 1-cycle every DIV clocks — UART lab baud",
        """(input clk, input rst, output tick);
  parameter DIV = 4;
  reg [3:0] c;
  assign tick = (c == DIV-1);
  always @(posedge clk) begin
    if (rst) c <= 0;
    else c <= tick ? 4'd0 : c + 4'd1;
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    repeat (5) @(posedge clk);
""",
        "reg rst;", "wire tick;", ".clk(clk),.rst(rst),.tick(tick)", "uart")

    patterns = ["11", "10", "01", "00", "111", "000", "1010", "1101", "1001", "0101"]
    for pat in patterns:
        bits = pat
        add(f"Detect bit-pattern {pat} (shift match)", "clk,rst,din", "hit",
            f"shift in bits; hit when last {len(pat)} bits == {pat}",
            f"""(input clk, input rst, input din, output hit);
  reg [{len(pat)-1}:0] sh;
  assign hit = (sh == {len(pat)}'b{pat});
  always @(posedge clk) begin
    if (rst) sh <= 0;
    else sh <= {{sh[{len(pat)-2}:0], din}};
  end
endmodule""",
            """    rst=1; din=0; @(posedge clk); rst=0;
    // feed ones then zeros
    din=1; @(posedge clk); din=0; @(posedge clk);
""",
            "reg rst,din;", "wire hit;", ".clk(clk),.rst(rst),.din(din),.hit(hit)")

    def factory(k):
        nstates = 3 + (k % 4)
        name = f"l04_ex{len(out)+1:03d}"
        mod = f"""(input clk, input rst, input go, output done, output [{nstates-1}:0] st_vis);
  reg [{nstates-1}:0] st;
  assign st_vis = st;
  assign done = (st == {nstates}'d{nstates-1});
  always @(posedge clk) begin
    if (rst) st <= 0;
    else if (go) st <= (st == {nstates}'d{nstates-1}) ? 0 : st + 1'b1;
  end
endmodule"""
        return {
            "title": f"{nstates}-state one-hot-ish stepper",
            "i": "clk,rst,go", "o": "done, st",
            "rel": "each go advances; done on last state",
            "wafer": "blink",
            "mod": mod,
            "tb": tb_seq(name, "reg rst,go;", f"wire done; wire [{nstates-1}:0] st_vis;",
                         ".clk(clk),.rst(rst),.go(go),.done(done),.st_vis(st_vis)",
                         "    rst=1; go=0; @(posedge clk); rst=0; go=1; repeat(8) @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l05(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="wishbone"):
        name = f"l05_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("16x8 single-port RAM", "clk, we, addr, wdata", "rdata",
        "rdata is mem[addr]; write when we=1 (read-old or write-first: here write-first)",
        """(input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:15];
  assign rdata = mem[addr];
  integer i;
  initial for (i=0;i<16;i=i+1) mem[i]=8'd0;
  always @(posedge clk) if (we) mem[addr] <= wdata;
endmodule""",
        """    we=1; addr=4'd3; wdata=8'hA5; @(posedge clk);
    we=0; @(posedge clk); @(negedge clk); if(rdata!==8'hA5) $fatal;
""",
        "reg we; reg [3:0] addr; reg [7:0] wdata;", "wire [7:0] rdata;",
        ".clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata)")

    add("Register file 8x8 1W2R", "clk, we, wa, ra1, ra2, wd", "rd1,rd2",
        "CPU RF: two reads combo, one write posedge",
        """(input clk, input we, input [2:0] wa, input [2:0] ra1, input [2:0] ra2,
   input [7:0] wd, output [7:0] rd1, output [7:0] rd2);
  reg [7:0] rf [0:7];
  integer i;
  initial for (i=0;i<8;i=i+1) rf[i]=8'd0;
  assign rd1 = rf[ra1];
  assign rd2 = rf[ra2];
  always @(posedge clk) if (we) rf[wa] <= wd;
endmodule""",
        """    we=1; wa=3'd1; wd=8'h11; ra1=3'd1; ra2=3'd0; @(posedge clk);
    we=0; @(negedge clk);
""",
        "reg we; reg [2:0] wa,ra1,ra2; reg [7:0] wd;",
        "wire [7:0] rd1,rd2;",
        ".clk(clk),.we(we),.wa(wa),.ra1(ra1),.ra2(ra2),.wd(wd),.rd1(rd1),.rd2(rd2)",
        "pico")

    add("Sync FIFO 8x8", "clk,rst, wr, rd, wdata", "rdata, empty, full",
        "write if !full; read if !empty; count tracks fill",
        """(input clk, input rst, input wr, input rd, input [7:0] wdata,
   output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr, rptr;
  reg [3:0] cnt;
  assign empty = (cnt==0);
  assign full  = (cnt==4'd8);
  assign rdata = mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule""",
        """    rst=1; wr=0; rd=0; wdata=8'h22; @(posedge clk); rst=0;
    wr=1; @(posedge clk); wr=0; rd=1; @(posedge clk);
""",
        "reg rst,wr,rd; reg [7:0] wdata;",
        "wire [7:0] rdata; wire empty,full;",
        ".clk(clk),.rst(rst),.wr(wr),.rd(rd),.wdata(wdata),.rdata(rdata),.empty(empty),.full(full)")

    add("ROM 8-entry (boot vectors)", "addr[2:0]", "data[15:0]",
        "combo ROM — PicoSoC IMEM cousin",
        """(input [2:0] addr, output [15:0] data);
  assign data =
    (addr==3'd0) ? 16'h7148 :
    (addr==3'd1) ? 16'hD100 :
    (addr==3'd2) ? 16'h7145 :
    (addr==3'd3) ? 16'hD100 : 16'h0000;
endmodule""",
        """    addr=3'd0; #1; if(data!==16'h7148) $fatal;
    addr=3'd1; #1; if(data!==16'hD100) $fatal;
    $display("rom ok");
""",
        "reg [2:0] addr;", "wire [15:0] data;", ".addr(addr),.data(data)",
        "pico")
    # ROM is combo - tb_seq still has clk unused which is fine... wait DUT has no clk.
    # tb_seq always instantiates clk and toggles. Extra clk in tb is OK if not connected.
    # But conns don't include clk - good.

    add("Stack LIFO 8x8", "clk,rst, push, pop, wdata", "rdata, empty",
        "push increments sp; pop decrements; TOS at mem[sp-1]",
        """(input clk, input rst, input push, input pop, input [7:0] wdata,
   output [7:0] rdata, output empty);
  reg [7:0] mem [0:7];
  reg [3:0] sp;
  assign empty = (sp==0);
  assign rdata = (sp==0) ? 8'd0 : mem[sp-1];
  always @(posedge clk) begin
    if (rst) sp <= 0;
    else if (push && sp!=4'd8) begin mem[sp]<=wdata; sp<=sp+1'b1; end
    else if (pop && sp!=0) sp<=sp-1'b1;
  end
endmodule""",
        """    rst=1; push=0; pop=0; wdata=8'h09; @(posedge clk); rst=0;
    push=1; @(posedge clk); push=0; @(negedge clk);
""",
        "reg rst,push,pop; reg [7:0] wdata;",
        "wire [7:0] rdata; wire empty;",
        ".clk(clk),.rst(rst),.push(push),.pop(pop),.wdata(wdata),.rdata(rdata),.empty(empty)")

    def factory(k):
        depth = 4 + (k % 5)  # 4-8
        aw = 2 if depth <= 4 else 3
        name = f"l05_ex{len(out)+1:03d}"
        mod = f"""(input clk, input we, input [{aw-1}:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:{depth-1}];
  integer i;
  initial for (i=0;i<{depth};i=i+1) mem[i]=8'd0;
  assign rdata = mem[addr];
  always @(posedge clk) if (we) mem[addr] <= wdata;
endmodule"""
        return {
            "title": f"{depth}x8 RAM drill",
            "i": "clk,we,addr,wdata", "o": "rdata",
            "rel": "write then read same addr",
            "wafer": "wishbone",
            "mod": mod,
            "tb": tb_seq(name, f"reg we; reg [{aw-1}:0] addr; reg [7:0] wdata;",
                         "wire [7:0] rdata;",
                         ".clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata)",
                         "    we=1; addr=0; wdata=8'h3C; @(posedge clk); we=0; @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l06(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="uart"):
        name = f"l06_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("UART TX 8N1 (lab baud=1 clock/bit)", "clk,rst,start,data", "tx,busy",
        "start loads {stop,data,start=0}; shift 10 bits; tx=sh[0] — Wafer UART lab",
        """(input clk, input rst, input start, input [7:0] data, output tx, output busy);
  reg [3:0] bit_idx;
  reg [9:0] sh;
  reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;
  always @(posedge clk) begin
    if (rst) begin busy_r<=0; bit_idx<=0; sh<=10'h3FF; end
    else if (!busy_r) begin
      if (start) begin sh<={1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end
    end else begin
      sh <= {1'b1, sh[9:1]};
      bit_idx <= bit_idx + 1'b1;
      if (bit_idx==4'd9) busy_r<=0;
    end
  end
endmodule""",
        """    rst=1; start=0; data=8'h41; @(posedge clk); rst=0;
    start=1; @(posedge clk); start=0;
    @(negedge clk); if(tx!==0) $fatal; // start bit
""",
        "reg rst,start; reg [7:0] data;", "wire tx,busy;",
        ".clk(clk),.rst(rst),.start(start),.data(data),.tx(tx),.busy(busy)")

    add("SPI master 8-bit (mode 0)", "clk,rst, go, dout", "sclk, mosi, done, din_reg",
        "on go, 8 edges: MOSI=shift MSB; sample MISO on rising (tied 0 here)",
        """(input clk, input rst, input go, input [7:0] dout, input miso,
   output reg sclk, output mosi, output done, output reg [7:0] din);
  reg [3:0] n;
  reg [7:0] sh;
  reg busy;
  assign mosi = sh[7];
  assign done = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; n<=0; sclk<=0; sh<=0; din<=0; end
    else if (!busy) begin
      sclk<=0;
      if (go) begin sh<=dout; busy<=1; n<=0; end
    end else begin
      sclk <= ~sclk;
      if (sclk==1'b1) begin
        sh <= {sh[6:0], miso};
        n <= n + 1'b1;
        if (n==4'd7) begin busy<=0; din<={sh[6:0],miso}; end
      end
    end
  end
endmodule""",
        """    rst=1; go=0; dout=8'hA5; miso=0; @(posedge clk); rst=0;
    go=1; @(posedge clk); go=0;
    repeat (20) @(posedge clk);
""",
        "reg rst,go,miso; reg [7:0] dout;",
        "wire sclk,mosi,done; wire [7:0] din;",
        ".clk(clk),.rst(rst),.go(go),.dout(dout),.miso(miso),.sclk(sclk),.mosi(mosi),.done(done),.din(din)",
        "no")

    add("PWM GPIO pin", "clk,rst,duty[3:0]", "pin",
        "pin high duty/16 of the time",
        """(input clk, input rst, input [3:0] duty, output pin);
  reg [3:0] c;
  assign pin = (c < duty);
  always @(posedge clk) begin
    if (rst) c<=0;
    else c<=c+1'b1;
  end
endmodule""",
        """    rst=1; duty=4'd8; @(posedge clk); rst=0; @(posedge clk);
""",
        "reg rst; reg [3:0] duty;", "wire pin;",
        ".clk(clk),.rst(rst),.duty(duty),.pin(pin)", "blink")

    add("CRC-8 (poly 0x07) byte", "clk,rst, valid, data", "crc",
        "crc <= next LFSR over data byte — Ethernet/ATM cousin",
        """(input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  function [7:0] nxt;
    input [7:0] c, d;
    integer k;
    begin
      nxt = c ^ d;
      for (k=0;k<8;k=k+1)
        nxt = nxt[7] ? ((nxt<<1) ^ 8'h07) : (nxt<<1);
    end
  endfunction
  always @(posedge clk) begin
    if (rst) crc <= 8'd0;
    else if (valid) crc <= nxt(crc, data);
  end
endmodule""",
        """    rst=1; valid=0; data=8'h31; @(posedge clk); rst=0;
    valid=1; @(posedge clk); valid=0;
""",
        "reg rst,valid; reg [7:0] data;", "wire [7:0] crc;",
        ".clk(clk),.rst(rst),.valid(valid),.data(data),.crc(crc)", "no")

    add("GPIO output register (MMIO)", "clk,rst, we, wdata", "gpio_out",
        "we stores pads — Wishbone GPIO slave",
        """(input clk, input rst, input we, input [7:0] wdata, output reg [7:0] gpio_out);
  always @(posedge clk) begin
    if (rst) gpio_out <= 8'd0;
    else if (we) gpio_out <= wdata;
  end
endmodule""",
        """    rst=1; we=0; wdata=8'hA5; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(gpio_out!==8'hA5) $fatal;
""",
        "reg rst,we; reg [7:0] wdata;", "wire [7:0] gpio_out;",
        ".clk(clk),.rst(rst),.we(we),.wdata(wdata),.gpio_out(gpio_out)",
        "wishbone")

    def factory(k):
        name = f"l06_ex{len(out)+1:03d}"
        div = 2 + (k % 8)
        mod = f"""(input clk, input rst, output tick);
  reg [7:0] c;
  assign tick = (c == 8'd{div});
  always @(posedge clk) begin
    if (rst) c <= 0;
    else c <= tick ? 8'd0 : c + 8'd1;
  end
endmodule"""
        return {
            "title": f"Baud tick DIV={div}",
            "i": "clk,rst", "o": "tick",
            "rel": f"tick every {div}+1 clocks — UART prescaler",
            "wafer": "uart",
            "mod": mod,
            "tb": tb_seq(name, "reg rst;", "wire tick;",
                         ".clk(clk),.rst(rst),.tick(tick)",
                         "    rst=1; @(posedge clk); rst=0; repeat(12) @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l07(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="pico"):
        name = f"l07_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("4-bit PC + increment", "clk,rst, load, tgt", "pc",
        "pc<=0 on rst; else load? tgt : pc+1",
        """(input clk, input rst, input load, input [3:0] tgt, output reg [3:0] pc);
  always @(posedge clk) begin
    if (rst) pc <= 4'd0;
    else if (load) pc <= tgt;
    else pc <= pc + 4'd1;
  end
endmodule""",
        """    rst=1; load=0; tgt=4'd0; @(posedge clk); rst=0;
    repeat (3) @(posedge clk); @(negedge clk); if(pc!==4'd3) $fatal;
""",
        "reg rst,load; reg [3:0] tgt;", "wire [3:0] pc;",
        ".clk(clk),.rst(rst),.load(load),.tgt(tgt),.pc(pc)")

    add("Instruction decode Pico-like", "ir[15:0]", "op,rd,rs,rt,imm",
        "op=ir[15:12] rd=ir[11:8] rs=ir[7:4] rt=ir[3:0] imm=ir[7:0]",
        """(input [15:0] ir, output [3:0] op, output [3:0] rd, output [3:0] rs, output [3:0] rt, output [7:0] imm);
  assign op = ir[15:12];
  assign rd = ir[11:8];
  assign rs = ir[7:4];
  assign rt = ir[3:0];
  assign imm = ir[7:0];
endmodule""",
        """    ir=16'h7148; #1; if(op!==4'h7 || rd!==4'h1 || imm!==8'h48) $fatal;
""",
        "reg [15:0] ir;", "wire [3:0] op,rd,rs,rt; wire [7:0] imm;",
        ".ir(ir),.op(op),.rd(rd),.rs(rs),.rt(rt),.imm(imm)")

    add("ALU + writeback (one issue)", "clk,rst, we, op, a, b", "y",
        "execute ALU then optional RF write of y",
        """(input clk, input rst, input we, input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  wire [7:0] r = (op==2'd0)?(a+b):(op==2'd1)?(a-b):(op==2'd2)?(a&b):(a|b);
  always @(posedge clk) begin
    if (rst) y <= 0;
    else if (we) y <= r;
  end
endmodule""",
        """    rst=1; we=0; op=0; a=8'd2; b=8'd3; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(y!==8'd5) $fatal;
""",
        "reg rst,we; reg [1:0] op; reg [7:0] a,b;", "wire [7:0] y;",
        ".clk(clk),.rst(rst),.we(we),.op(op),.a(a),.b(b),.y(y)")

    add("Tiny 3-instruction CPU (LDI/ADD/OUT)", "clk,rst", "gpio, pc",
        "ROM: LDI r0,5; ADD r0,r0,r0; OUT — gpio becomes 10",
        """(input clk, input rst, output reg [7:0] gpio, output [1:0] pc);
  reg [1:0] pc_r;
  reg [7:0] r0;
  assign pc = pc_r;
  wire [3:0] op;
  wire [7:0] imm;
  // packed: {op[3:0], imm[7:0]} in 12 bits stored as 16
  reg [15:0] rom [0:3];
  initial begin
    rom[0]=16'h7005; // LDI 5
    rom[1]=16'h0000; // ADD r0,r0,r0  (op0)
    rom[2]=16'hC000; // OUT
    rom[3]=16'hF000; // HALT
  end
  assign op  = rom[pc_r][15:12];
  assign imm = rom[pc_r][7:0];
  always @(posedge clk) begin
    if (rst) begin pc_r<=0; r0<=0; gpio<=0; end
    else begin
      case (op)
        4'h7: begin r0 <= imm; pc_r <= pc_r + 1'b1; end
        4'h0: begin r0 <= r0 + r0; pc_r <= pc_r + 1'b1; end
        4'hC: begin gpio <= r0; pc_r <= pc_r + 1'b1; end
        default: pc_r <= pc_r;
      endcase
    end
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    repeat (6) @(posedge clk);
    @(negedge clk); if(gpio!==8'd10) $fatal;
""",
        "reg rst;", "wire [7:0] gpio; wire [1:0] pc;",
        ".clk(clk),.rst(rst),.gpio(gpio),.pc(pc)")

    def factory(k):
        name = f"l07_ex{len(out)+1:03d}"
        init = (k * 3 + 1) & 255
        mod = f"""(input clk, input rst, output reg [7:0] acc);
  always @(posedge clk) begin
    if (rst) acc <= 8'd{init};
    else acc <= acc + 8'd1; // fetch-less accumulator CPU drill
  end
endmodule"""
        return {
            "title": f"Accumulator PC-less drill init={init}",
            "i": "clk,rst", "o": "acc",
            "rel": "acc starts at IMM then +1 — datapath without IMEM",
            "wafer": "pico",
            "mod": mod,
            "tb": tb_seq(name, "reg rst;", "wire [7:0] acc;",
                         ".clk(clk),.rst(rst),.acc(acc)",
                         "    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l08(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="wishbone"):
        name = f"l08_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("Wishbone-style GPIO slave", "clk,rst, we, addr, data", "gpio",
        "if we && addr==0 gpio<=data — Wafer Wishbone lab",
        """(input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] gpio);
  always @(posedge clk) begin
    if (rst) gpio <= 0;
    else if (we && addr==8'd0) gpio <= data;
  end
endmodule""",
        """    rst=1; we=0; addr=0; data=8'h44; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(gpio!==8'h44) $fatal;
""",
        "reg rst,we; reg [7:0] addr,data;", "wire [7:0] gpio;",
        ".clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.gpio(gpio)")

    add("Address decoder 4 slaves", "addr[7:0]", "sel[3:0]",
        "sel one-hot by addr[7:6] — SoC map",
        """(input [7:0] addr, output [3:0] sel);
  assign sel = 4'b0001 << addr[7:6];
endmodule""",
        """    addr=8'h80; #1; if(sel!==4'b0100) $fatal;
""",
        "reg [7:0] addr;", "wire [3:0] sel;", ".addr(addr),.sel(sel)")

    add("Round-robin arbiter 2 masters", "clk,rst, r0, r1", "g0,g1",
        "grant one requester; last winner remembered",
        """(input clk, input rst, input r0, input r1, output g0, output g1);
  reg last;
  assign g0 = r0 && (!r1 || last==1'b1);
  assign g1 = r1 && (!r0 || last==1'b0);
  always @(posedge clk) begin
    if (rst) last <= 0;
    else if (g0) last <= 0;
    else if (g1) last <= 1;
  end
endmodule""",
        """    rst=1; r0=0; r1=0; @(posedge clk); rst=0;
    r0=1; r1=1; @(posedge clk);
""",
        "reg rst,r0,r1;", "wire g0,g1;",
        ".clk(clk),.rst(rst),.r0(r0),.r1(r1),.g0(g0),.g1(g1)")

    add("AXI-Lite AW handshake (sketch)", "clk,rst, awvalid, awready_force", "awready, latched",
        "slave awready=1 when idle; capture addr when valid&ready",
        """(input clk, input rst, input awvalid, input [7:0] awaddr, output awready, output reg [7:0] latched);
  reg busy;
  assign awready = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; latched<=0; end
    else if (awvalid && awready) begin latched<=awaddr; busy<=1; end
    else busy<=0;
  end
endmodule""",
        """    rst=1; awvalid=0; awaddr=8'h10; @(posedge clk); rst=0;
    awvalid=1; @(posedge clk); @(negedge clk);
""",
        "reg rst,awvalid; reg [7:0] awaddr;",
        "wire awready; wire [7:0] latched;",
        ".clk(clk),.rst(rst),.awvalid(awvalid),.awaddr(awaddr),.awready(awready),.latched(latched)",
        "no")

    add("MMIO UART TX register", "clk,rst, we, wdata", "start, data",
        "CPU store to UART data kicks start 1 cycle",
        """(input clk, input rst, input we, input [7:0] wdata, output reg start, output reg [7:0] data);
  always @(posedge clk) begin
    if (rst) begin start<=0; data<=0; end
    else begin
      start <= we;
      if (we) data <= wdata;
    end
  end
endmodule""",
        """    rst=1; we=0; wdata=8'h48; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(data!==8'h48||start!==1) $fatal;
""",
        "reg rst,we; reg [7:0] wdata;", "wire start; wire [7:0] data;",
        ".clk(clk),.rst(rst),.we(we),.wdata(wdata),.start(start),.data(data)",
        "uart")

    def factory(k):
        name = f"l08_ex{len(out)+1:03d}"
        base = k & 0xF0
        mod = f"""(input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] reg0);
  always @(posedge clk) begin
    if (rst) reg0 <= 0;
    else if (we && addr==8'h{base:02X}) reg0 <= data;
  end
endmodule"""
        return {
            "title": f"MMIO map hit 0x{base:02X}",
            "i": "we,addr,data", "o": "reg0",
            "rel": f"store to 0x{base:02X} updates slave",
            "wafer": "wishbone",
            "mod": mod,
            "tb": tb_seq(name, "reg rst,we; reg [7:0] addr,data;", "wire [7:0] reg0;",
                         ".clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.reg0(reg0)",
                         f"    rst=1; we=0; addr=8'h{base:02X}; data=8'h01; @(posedge clk); rst=0; we=1; @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l09(tb_seq, tb_combo):
    out = []

    def add(title, i, o, rel, mod, tb, wafer="no"):
        out.append({"title": title, "i": i, "o": o, "rel": rel, "wafer": wafer, "mod": mod, "tb": tb})

    name = lambda: f"l09_ex{len(out)+1:03d}"

    n = name()
    add("TPU PE MAC (weight-stationary)", "clk,rst, load_w, w, a, psum_in", "psum_out, a_out",
        "if load_w: wreg<=w; else psum_out<=psum_in+a*wreg; a_out<=a next hop",
        """(input clk, input rst, input load_w, input signed [7:0] w, input signed [7:0] a,
   input signed [15:0] psum_in, output reg signed [15:0] psum_out, output reg signed [7:0] a_out);
  reg signed [7:0] wreg;
  always @(posedge clk) begin
    if (rst) begin wreg<=0; psum_out<=0; a_out<=0; end
    else if (load_w) wreg <= w;
    else begin
      psum_out <= psum_in + (a * wreg);
      a_out <= a;
    end
  end
endmodule""",
        tb_seq(n, "reg rst,load_w; reg signed [7:0] w,a; reg signed [15:0] psum_in;",
               "wire signed [15:0] psum_out; wire signed [7:0] a_out;",
               ".clk(clk),.rst(rst),.load_w(load_w),.w(w),.a(a),.psum_in(psum_in),.psum_out(psum_out),.a_out(a_out)",
               """    rst=1; load_w=0; w=8'sd2; a=8'sd3; psum_in=0; @(posedge clk); rst=0;
    load_w=1; @(posedge clk); load_w=0; @(posedge clk); @(negedge clk);
    if (psum_out !== 16'sd6) $fatal;
"""))

    n = name()
    add("2x2 systolic wrapper (manual instances)", "clk,rst, load, a0,a1, w00..", "c00,c01,c10,c11",
        "activation east, psum south, 2 cycles after load — tiny TPU",
        """(input clk, input rst, input load,
   input signed [7:0] a0, input signed [7:0] a1,
   input signed [7:0] w00, input signed [7:0] w01, input signed [7:0] w10, input signed [7:0] w11,
   output signed [15:0] c00, output signed [15:0] c01, output signed [15:0] c10, output signed [15:0] c11);
  // flatten 2x2 MACs (no generate — Wafer-hostile anyway)
  reg signed [7:0] wr00, wr01, wr10, wr11;
  reg signed [15:0] p00,p01,p10,p11;
  assign c00=p00; assign c01=p01; assign c10=p10; assign c11=p11;
  always @(posedge clk) begin
    if (rst) begin wr00<=0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end
    else if (load) begin wr00<=w00; wr01<=w01; wr10<=w10; wr11<=w11; end
    else begin
      p00 <= a0 * wr00;
      p01 <= a0 * wr01;
      p10 <= a1 * wr10;
      p11 <= a1 * wr11;
    end
  end
endmodule""",
        tb_seq(n, "reg rst,load; reg signed [7:0] a0,a1,w00,w01,w10,w11;",
               "wire signed [15:0] c00,c01,c10,c11;",
               ".clk(clk),.rst(rst),.load(load),.a0(a0),.a1(a1),.w00(w00),.w01(w01),.w10(w10),.w11(w11),.c00(c00),.c01(c01),.c10(c10),.c11(c11)",
               """    rst=1; load=0; a0=1;a1=1; w00=2;w01=0;w10=0;w11=2; @(posedge clk); rst=0;
    load=1; @(posedge clk); load=0; @(posedge clk);
"""))

    n = name()
    add("ReLU INT16", "x[15:0] signed", "y", "y = x<0 ? 0 : x  — TPU activation",
        """(input signed [15:0] x, output signed [15:0] y);
  assign y = (x < 0) ? 16'sd0 : x;
endmodule""",
        tb_combo(n, "reg signed [15:0] x;", "wire signed [15:0] y;", ".x(x),.y(y)",
                 "    x=-16'sd3; #1; if(y!==0) $fatal; x=16'sd4; #1; if(y!==16'sd4) $fatal;\n"))

    n = name()
    add("Reset synchronizer (async assert)", "clk, rst_n_async", "rst_n_sync",
        "2FF: rst_n_sync rises 2 clocks after async deassert — ASIC/FPGA",
        """(input clk, input rst_n_async, output rst_n_sync);
  reg ff0, ff1;
  assign rst_n_sync = ff1;
  always @(posedge clk or negedge rst_n_async) begin
    if (!rst_n_async) begin ff0<=0; ff1<=0; end
    else begin ff0<=1'b1; ff1<=ff0; end
  end
endmodule""",
        tb_seq(n, "reg rst_n_async;", "wire rst_n_sync;",
               ".clk(clk),.rst_n_async(rst_n_async),.rst_n_sync(rst_n_sync)",
               """    rst_n_async=0; repeat(2) @(posedge clk);
    rst_n_async=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if(rst_n_sync!==1) $fatal;
"""))

    n = name()
    add("ICG clock-gate latch style (combo AND)", "clk, en", "gclk",
        "gclk = clk & en  (teaching only; silicon uses latch+AND)",
        """(input clk, input en, output gclk);
  assign gclk = clk & en;
endmodule""",
        tb_combo(n, "reg clk_i,en;", "wire gclk;", ".clk(clk_i),.en(en),.gclk(gclk)",
                 "    clk_i=1; en=0; #1; if(gclk!==0) $fatal; en=1; #1; if(gclk!==1) $fatal;\n"))

    n = name()
    add("Quantize 16→8 (sat+shift)", "x[15:0]", "q[7:0]",
        "q = saturate(x>>>4) to int8 — TPU quant",
        """(input signed [15:0] x, output signed [7:0] q);
  wire signed [15:0] s = x >>> 4;
  assign q = (s > 127) ? 8'sd127 : (s < -128) ? -8'sd128 : s[7:0];
endmodule""",
        tb_combo(n, "reg signed [15:0] x;", "wire signed [7:0] q;", ".x(x),.q(q)",
                 "    x=16'sd4000; #1;\n"))

    def factory(k):
        nm = name()
        ww = 4 + (k % 5)
        mod = f"""(input clk, input rst, input signed [{ww-1}:0] a, input signed [{ww-1}:0] w, output reg signed [{2*ww}:0] p);
  always @(posedge clk) begin
    if (rst) p <= 0;
    else p <= p + (a * w);
  end
endmodule"""
        return {
            "title": f"ACC MAC width={ww}",
            "i": "a,w", "o": "p",
            "rel": "p <= p + a*w each clock (vector inner product)",
            "wafer": "no",
            "mod": mod,
            "tb": tb_seq(nm, f"reg rst; reg signed [{ww-1}:0] a,w;",
                         f"wire signed [{2*ww}:0] p;",
                         ".clk(clk),.rst(rst),.a(a),.w(w),.p(p)",
                         "    rst=1; a=1; w=2; @(posedge clk); rst=0; @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)


def l10(tb_seq):
    out = []

    def add(title, i, o, rel, mod, body, regs, wires, conns, wafer="no"):
        name = f"l10_ex{len(out)+1:03d}"
        out.append({
            "title": title, "i": i, "o": o, "rel": rel, "wafer": wafer,
            "mod": mod, "tb": tb_seq(name, regs, wires, conns, body),
        })

    add("Parameterized adder (WIDTH)", "a,b", "s",
        "Verilog-2001 parameter default 8 — SV would use localparam",
        """#(parameter WIDTH=8) (input [WIDTH-1:0] a, input [WIDTH-1:0] b, output [WIDTH:0] s);
  assign s = a + b;
endmodule""",
        """    a=8'd1; b=8'd2; #1; if(s!==9'd3) $fatal;
""",
        "reg [7:0] a,b;", "wire [8:0] s;", ".a(a),.b(b),.s(s)")

    add("RV32I ALU slice (ADD/AND/OR/XOR/SLT)", "op,a,b [31:0]", "y",
        "subset of RISC-V ALU — Wally/PicoRV32 cousin",
        """(input [2:0] op, input [31:0] a, input [31:0] b, output [31:0] y);
  assign y =
    (op==3'd0) ? (a+b) :
    (op==3'd1) ? (a-b) :
    (op==3'd2) ? (a&b) :
    (op==3'd3) ? (a|b) :
    (op==3'd4) ? (a^b) :
    (op==3'd5) ? {31'd0, a<b} : a;
endmodule""",
        """    op=3'd0; a=32'd5; b=32'd6; #1; if(y!==32'd11) $fatal;
""",
        "reg [2:0] op; reg [31:0] a,b;", "wire [31:0] y;",
        ".op(op),.a(a),.b(b),.y(y)")

    add("Simple direct-mapped cache tag check", "clk,rst, we, addr, wdata", "hit, rdata",
        "4-line cache: hit if tag match & valid",
        """(input clk, input rst, input we, input [7:0] addr, input [7:0] wdata,
   output hit, output [7:0] rdata);
  reg [3:0] valid;
  reg [5:0] tag [0:3];
  reg [7:0] data [0:3];
  wire [1:0] idx = addr[1:0];
  wire [5:0] tg  = addr[7:2];
  assign hit = valid[idx] && (tag[idx]==tg);
  assign rdata = data[idx];
  integer i;
  always @(posedge clk) begin
    if (rst) valid <= 0;
    else if (we) begin
      valid[idx] <= 1'b1;
      tag[idx] <= tg;
      data[idx] <= wdata;
    end
  end
endmodule""",
        """    rst=1; we=0; addr=8'h10; wdata=8'hAB; @(posedge clk); rst=0;
    we=1; @(posedge clk); we=0; @(posedge clk);
""",
        "reg rst,we; reg [7:0] addr,wdata;", "wire hit; wire [7:0] rdata;",
        ".clk(clk),.rst(rst),.we(we),.addr(addr),.wdata(wdata),.hit(hit),.rdata(rdata)")

    add("Scoreboard 4-entry busy bits", "clk,rst, set, clr, idx", "busy_vec",
        "CPU issue logic: set on dispatch, clr on writeback",
        """(input clk, input rst, input set, input clr, input [1:0] idx, output [3:0] busy_vec);
  reg [3:0] busy;
  assign busy_vec = busy;
  always @(posedge clk) begin
    if (rst) busy <= 0;
    else begin
      if (set) busy[idx] <= 1'b1;
      if (clr) busy[idx] <= 1'b0;
    end
  end
endmodule""",
        """    rst=1; set=0; clr=0; idx=2'd1; @(posedge clk); rst=0;
    set=1; @(posedge clk); set=0; @(negedge clk); if(busy_vec[1]!==1) $fatal;
""",
        "reg rst,set,clr; reg [1:0] idx;", "wire [3:0] busy_vec;",
        ".clk(clk),.rst(rst),.set(set),.clr(clr),.idx(idx),.busy_vec(busy_vec)")

    add("SoC stub: CPU acc + UART MMIO + GPIO", "clk,rst", "gpio, uart_char, uart_stb",
        "3-instr ROM prints 'A' then sets gpio — miniature PicoSoC",
        """(input clk, input rst, output reg [7:0] gpio, output reg [7:0] uart_char, output reg uart_stb);
  reg [1:0] pc;
  reg [7:0] acc;
  always @(posedge clk) begin
    if (rst) begin pc<=0; acc<=0; gpio<=0; uart_char<=0; uart_stb<=0; end
    else begin
      uart_stb <= 0;
      case (pc)
        2'd0: begin acc <= 8'h41; pc <= 2'd1; end          // LDI 'A'
        2'd1: begin uart_char <= acc; uart_stb <= 1; pc <= 2'd2; end
        2'd2: begin gpio <= 8'hA5; pc <= 2'd3; end
        default: pc <= pc;
      endcase
    end
  end
endmodule""",
        """    rst=1; @(posedge clk); rst=0;
    repeat (5) @(posedge clk);
    @(negedge clk); if(gpio!==8'hA5) $fatal;
""",
        "reg rst;", "wire [7:0] gpio,uart_char; wire uart_stb;",
        ".clk(clk),.rst(rst),.gpio(gpio),.uart_char(uart_char),.uart_stb(uart_stb)",
        "pico")

    def factory(k):
        name = f"l10_ex{len(out)+1:03d}"
        w = 4 + (k % 12)
        mod = f"""#(parameter W={w}) (input clk, input rst, input [W-1:0] a, input [W-1:0] b, output reg [W-1:0] y);
  always @(posedge clk) begin
    if (rst) y <= {{W{{1'b0}}}};
    else y <= a ^ b; // parameterized XOR pipeline stage
  end
endmodule"""
        return {
            "title": f"Param pipeline XOR W={w}",
            "i": "a,b", "o": "y",
            "rel": "y<=a^b registered — SV-style parameter tile",
            "wafer": "no",
            "mod": mod,
            "tb": tb_seq(name, f"reg rst; reg [{w-1}:0] a,b;", f"wire [{w-1}:0] y;",
                         ".clk(clk),.rst(rst),.a(a),.b(b),.y(y)",
                         f"    rst=1; a={w}'d0; b={w}'d0; @(posedge clk); rst=0; a={w}'d1; b={w}'d1; @(posedge clk);\n"),
        }

    return _pad(out, factory, 100)
