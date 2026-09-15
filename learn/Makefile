# make L=01 N=001 icarus
# make L=03 N=007 verilator
# make P=100 tapeout-icarus
L ?= 01
N ?= 001
P ?= 001
SRC := levels/L$(L)/rtl/ex$(N).v

.PHONY: icarus verilator lint catalog tapeout-icarus tapeout-verilator tapeout-lint

icarus:
	@bash scripts/run_icarus.sh $(SRC)

verilator:
	@bash scripts/run_verilator.sh $(SRC)

lint:
	verilator --lint-only -Wall -Wno-DECLFILENAME $(SRC)

catalog:
	@ls levels/L$(L)/rtl | wc -l

tapeout-icarus:
	@bash tapeout/scripts/run_project.sh P$(P) icarus

tapeout-verilator:
	@bash tapeout/scripts/run_project.sh P$(P) verilator

tapeout-lint:
	@bash tapeout/scripts/run_project.sh P$(P) lint
