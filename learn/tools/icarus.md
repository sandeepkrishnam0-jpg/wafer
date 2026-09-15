# 2. Icarus Verilog

Icarus ([`steveicarus/iverilog`](https://github.com/steveicarus/iverilog)) compiles IEEE Verilog (and a growing SV subset) to a **VVP** program, then the **Verilog Virtual Processor** runs an **event queue** — the same idea Wafer uses in the browser.

Official flow: [Simulation Using Icarus Verilog](https://steveicarus.github.io/iverilog/usage/simulation.html).

## 2.1 Install

```bash
sudo apt-get install -y iverilog gtkwave
iverilog -V
```

## 2.2 Two commands

```bash
iverilog -g2005 -Wall -o sim.vvp dut.v tb.v
vvp sim.vvp
gtkwave dump.vcd        # if the TB dumped waves
```

| Flag | Meaning |
|---|---|
| `-o sim.vvp` | Output VVP image |
| `-g2005` / `-g2012` | Language generation |
| `-Wall` | Extra warnings |
| `-s tb` | Explicit top (testbench) |
| `-I dir` | Include path |
| `-D SIM` | Define a macro (our examples use this) |

## 2.3 Hello world

```verilog
module main;
  initial begin
    $display("Hello World");
    $finish;
  end
endmodule
```

```bash
iverilog -o hello.vvp hello.v && vvp hello.vvp
```

## 2.4 DUT + testbench (the real pattern)

**DUT** = design under test (synthesizable).  
**TB** = not synthesizable: clocks, `$display`, `$dumpvars`, `#delays`.

```verilog
// dut: y is the Boolean of a,b (same instant)
module and2(input a, input b, output y);
  assign y = a & b;
endmodule

// tb: drive a,b over time, watch y
module tb;
  reg a, b;
  wire y;
  and2 dut(.a(a), .b(b), .y(y));
  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, tb);
    a=0; b=0; #10;
    a=1; b=1; #10;
    if (y !== 1'b1) $display("FAIL");
    else $display("PASS y=%b", y);
    $finish;
  end
endmodule
```

**I/O relation:** at every time slot after the assignments, `y` must equal `a AND b`. The `#10` only spaces the *stimulus*; the AND itself is zero-delay combo.

## 2.5 Clocked TB skeleton

```verilog
reg clk = 0, rst = 1;
always #5 clk = ~clk;          // 10-time-unit period
initial begin
  repeat (2) @(posedge clk);
  rst = 0;
end
```

**I/O relation for a flop:** `q` at posedge *n+1* equals `d` sampled at posedge *n* (unless `rst`).

## 2.6 GTKWave

1. TB must contain `$dumpfile("dump.vcd"); $dumpvars(0, tb);`
2. `gtkwave dump.vcd`
3. SST tree → click module → drag `clk`, `rst`, data to Signals

Same visual job as Wafer’s Waves pane, but off-line and for full IEEE Verilog.

## 2.7 When Icarus wins

- `#10` delays, `initial` sequences, `$dumpvars`
- Gate-level / X/Z debugging
- Matching Wafer’s event-queue mental model on the desktop
- Student labs (NPTEL-style: `iverilog` DUT+TB then `vvp`)

## 2.8 When to switch

Huge SoCs, lint, SystemVerilog assertions at speed → **Verilator**.  
Want to click a die and step one NBA → **Wafer**.
