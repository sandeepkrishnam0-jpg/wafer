# Verilog 4 — Continuous assign

## Where

You are drawing a cloud of gates with no memory.

## Why

`assign y = a & b;` means: whenever `a` or `b` changes, recompute `y` before time moves on. That is the Boolean equation, not a stored result.

## The math

| Operator | Gate |
|---|---|
| `&` | AND |
| `|` | OR |
| `^` | XOR |
| `~` | NOT |
| `==` | equal, 1 bit |
| `?:` | mux |

`y = s ? d1 : d0` is a 2-to-1 mux. If `s` is 1, the output copies `d1`. If `s` is 0, it copies `d0`.

## Example

See [examples/mux2.v](../examples/mux2.v).

## Try this

Learn level L01 example 001 is a 1-bit AND. Leave that file as it is. Paste `mux2` if you want a fresh sheet.

## Failure

`assign q = ~q` is a loop. The simulator never goes quiet. Do not “fix” it with a delay. Use a flip-flop.
