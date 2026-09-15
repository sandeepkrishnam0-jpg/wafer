# Combinational DUT — virtual clock for OpenSTA. Do NOT create_clock on data named clk
# (illegal ICG in P041 is a data AND, not a tree).
create_clock -name vclk -period 20
set_input_delay  2.0 -clock vclk [all_inputs]
set_output_delay 2.0 -clock vclk [all_outputs]
