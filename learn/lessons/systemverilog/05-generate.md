# SystemVerilog 5 — generate

## Where

`generate` copies hardware at elaboration time. It is a loop the compiler unrolls into real instances before time 0.

## Why

`for (i = 0; i < 8; i++)` inside `generate` builds 8 adders. The same `for` inside `initial` runs in simulation only and usually disappears in synthesis. Mixing those two is a classic bug.

## The math

If each copy is a 1-bit full adder and you generate `N` of them, the carry chain is `N` bits deep. Delay grows with `N`. The value is still binary addition.

## Not in Wafer

`generate`, `genvar`, and `` `include `` are outside the subset. Write the instances out, or use a vector `assign y = a & b` which already applies bit by bit.

## Try this

L01’s 8-bit AND is the vector form. It is already in the level files. Do not wrap it in `generate`.
