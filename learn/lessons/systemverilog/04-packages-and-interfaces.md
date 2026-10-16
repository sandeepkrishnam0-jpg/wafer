# SystemVerilog 4 — Packages and interfaces

## Where

A package is a shared dictionary (types, parameters). An interface is a bundle of wires plus a port you connect once.

## Why

A Wishbone bus is `cyc`, `stb`, `we`, `addr`, and `data`. Repeating that list on every module is how a width gets out of date. An interface names the bundle one time. Wafer has no interfaces. The Wishbone lab already shows the same wires as plain ports.

## The math

Nothing new numerically. An interface does not add delay. It is still the same nets.

## Try this

Open the Wishbone lab (`soc`). Read `cyc`, `we`, `addr`, and `data` as the bundle an interface would have wrapped. Do not edit that module to add `interface`.

## Not in Wafer

`package`, `import`, `interface`, `modport`. Use Icarus or Verilator for those files.
