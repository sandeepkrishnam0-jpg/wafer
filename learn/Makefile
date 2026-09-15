# make L=01 N=001 icarus
# make L=03 N=007 verilator
L ?= 01
N ?= 001
SRC := levels/L$(L)/rtl/ex$(N).v

.PHONY: icarus verilator lint catalog

icarus:
	@bash scripts/run_icarus.sh $(SRC)

verilator:
	@bash scripts/run_verilator.sh $(SRC)

lint:
	verilator --lint-only -Wall -Wno-DECLFILENAME $(SRC)

catalog:
	@ls levels/L$(L)/rtl | wc -l
