# Verilog 10 — The testbench is not the chip

I clock the lab for you. Reset, Step, Run, and the probe fields are the testbench. You do not paste `#10` here. The delay is ignored.

Icarus wants a second file:

```verilog
module tb;
  reg a = 0, b = 0;
  wire y;
  and2 dut (.a(a), .b(b), .y(y));
  initial begin
    a = 1; b = 1;
    #1;
    if (y !== 1'b1) $display("FAIL");
    else $display("PASS");
    $finish;
  end
endmodule
```

Run that with `iverilog`, not in this editor. `$dumpfile` is for GTKWave.

Keep the chip and the test apart. A professional flow keeps that test, then later checks the same contract after place-and-route adds real wire delay. The equation must still hold. The delay must still fit in the clock.
