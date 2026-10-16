# HDL coding 1 — Name the contract first

## Where

Before any `assign`, write three lines: inputs, outputs, and the relation (when the output is allowed to change).

## Why

Most “simulator bugs” are two people reading different contracts. One thinks `y` updates now. The other thinks it updates on the next clock.

## The math

Combinational relation: `y(t) = f(inputs(t))`. Sequential relation: `q(t+1) = f(q(t), inputs(t))` where `t` counts rising edges after reset.

## Try this

Every tape-out card already has I / O / REL. The ALU blurb and the blink blurb are contracts too. Read them. Do not rename ports in those labs.

## Checklist line

If you cannot say I, O, and REL in one breath, you are not ready to type the module.
