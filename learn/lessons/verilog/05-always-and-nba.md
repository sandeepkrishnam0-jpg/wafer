# Verilog 5 — Two ways to write, and only one belongs on a clock

Sit with the two equals signs.

`=` is blocking. The next line in this process sees the new value immediately.

`<=` is nonblocking. Every right-hand side is read from the old values. Then the left-hand sides update together. The last write to one name wins.

Clocked state uses `<=` only.

This kills a jump, because both writes fire and the add is last:

```verilog
if (load) pc <= tgt;
pc <= pc + 1;
```

This is the one you want:

```verilog
if (load) pc <= tgt;
else pc <= pc + 1;
```

Step blink. After reset, `led` is 00. One step, it is 01. The add saw the old value. PicoSoC’s `pc` is the same habit. Neither file was edited for this lesson.

A race that one simulator forgives will not match another simulator, and it will not match the netlist. Catch it here, before anyone draws metal.
