# Verilog 8 — State machines

## Where

You are in the controller. Data moves in the datapath. The state machine picks the step.

## Why

A state is a register. The next state is a function of this state and the inputs. The output is either a function of state only (Moore) or of state and inputs (Mealy).

## The math

Two states, `S0=0` and `S1=1`. Input `go`. Next state is `S1` when `state==S0 && go`, else `S0` when `state==S1`, else stay. That is one bit of memory plus a mux.

## Example

[examples/moore_go.v](../examples/moore_go.v). Output `busy` is 1 only in `S1`.

## Try this

The UART lab is a bigger machine: idle, then shift 10 bits, then idle. Step it. Do not edit `uart_tx` to learn the two-state toy.

## Coding rule

One `always @(posedge clk)` updates `state`. A separate `assign` or `always @(*)` computes outputs if they are combo. See the HDL coding track.
