# Verilog 9 — Memories

## Where

A memory is many registers selected by an address.

## Why

`reg [7:0] mem [0:63];` is 64 boxes of 8 bits. `mem[addr]` picks one box. Synthesis may turn a simple pattern into a RAM. A loop that touches every address on one clock builds 64 writers, which is usually not what you wanted.

## The math

Address width `6` selects `2^6 = 64` rows. Data width `8` stores 0…255 in the chosen row. A write on posedge stores `wdata` into `mem[addr]` when `we` is 1. A read can be combo (`assign rdata = mem[addr]`) or registered.

## Try this

PicoSoC already has `imem`, `dmem`, and `rf`. Open that lab and watch PC and the register file. Leave the ROM table alone.

## Not the same as a pad

A memory is inside the chip. It is not a port unless you explicitly wire a port to it.
