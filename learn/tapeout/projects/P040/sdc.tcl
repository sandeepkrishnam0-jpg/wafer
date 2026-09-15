# 50 MHz TinyTapeout-friendly. For an NDA N3/N2 liberty, lower -period until STA closes,
# or add pipeline flops (see P054 pipeline / P076 multicycle). Period is in ns, not a property of the RTL.
create_clock -name clk -period 20 [get_ports clk]
set_input_delay  2.0 -clock clk [remove_from_collection [all_inputs] [get_ports clk]]
set_output_delay 2.0 -clock clk [all_outputs]
set_false_path -from [get_ports rst_n_async]
