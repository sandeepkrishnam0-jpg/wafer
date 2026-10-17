# SystemVerilog 4 — One dictionary, one plug

A package is where the types live so every file imports the same enum. An interface is one plug for `cyc`, `we`, `addr`, and `data` so the widths cannot drift apart between blocks.

This lab has no packages and no interfaces. Open the Wishbone lab instead. Those port names are the bundle. A master writes. The GPIO slave holds the pins. Do not edit that RTL to add `interface`.

When you join a team, you will wrap that bundle. The hardware is the same hallway. Signoff still times the wires, not the keyword `interface`.
