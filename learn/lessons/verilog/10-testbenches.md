# Verilog 10 — Testbenches (Icarus, not Wafer)

## Where

A testbench is not a chip. It has no ports you ship. It pokes the design and checks outputs.

## Why

Wafer’s toolbar is the testbench: Reset, Step, Run, and the probe fields. Icarus wants a second file that toggles the clock with `#` delays and dumps a VCD.

## The math

A typical clock is period 20 time units: high for 10, low for 10. Sample outputs away from the exact edge if you use blocking assignments. With nonblocking flops, the value after the edge is the one to check, once the NBA region has run.

## Shape (do not paste this into Wafer)

```verilog
module tb;
  reg clk = 0, a = 0, b = 0;
  wire y;
  and2 dut (.a(a), .b(b), .y(y));
  always #10 clk = ~clk;
  initial begin
    a = 1; b = 1;
    #1;
    if (y !== 1'b1) $display("FAIL");
    else $display("PASS");
    $finish;
  end
endmodule
```

## Run

`iverilog -o sim tb.v and2.v && vvp sim`

Wafer ignores `#` delays. `$dumpfile` is not accepted. Use the wave pane instead.
