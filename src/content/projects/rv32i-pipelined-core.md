---
# Sample Chip Design template — replace with your actual RTL/ASIC/FPGA project.
title: "RV32I 5-Stage Pipelined Core"
summary: "Synthesizable RISC-V processor with hazard forwarding and AXI4-Lite memory bus."
year: "2026"
role: "RTL Design & Verification"
category: "Chip Design"
status: "FPGA verified"
stack: ["SystemVerilog", "Verilator", "Cocotb", "Vivado", "AXI4-Lite", "RISC-V"]
metrics:
  - label: "Target"
    value: "Artix-7"
  - label: "Clock"
    value: "100 MHz"
  - label: "WNS"
    value: "+0.42 ns"
  - label: "LUTs"
    value: "19.2%"
# links:
#   - label: "GitHub"
#     url: "https://github.com/username/rv32i-core"
#   - label: "Architecture spec (PDF)"
#     url: "https://example.com/rv32i-spec.pdf"
featured: true
order: 1
gallery:
  - src: "../../assets/projects/rv32i-core/pipeline-arch.svg"
    title: "5-stage pipeline datapath"
    description: "Classic IF/ID/EX/MEM/WB pipeline with EX/MEM and MEM/WB bypass paths feeding the ALU operands, paired with a load-use stall detector and 2-cycle branch flush."
  - src: "../../assets/projects/rv32i-core/hazard-waveform.svg"
    title: "Hazard forwarding waveform"
    description: "Captured trace showing single-cycle EX/MEM bypass followed by a load-use stall cycle on PC 0x0018 before forwarding the loaded value from MEM/WB."
  - src: "../../assets/projects/rv32i-core/fpga-floorplan.svg"
    title: "Post-route utilization & timing"
    description: "Vivado implementation on XC7A35T closes timing at 100 MHz with +0.42 ns Worst Negative Slack while keeping LUT utilization under 20%."
draft: false
---

## Problem & Constraints

Most educational soft cores skip memory backpressure and realistic hazard forwarding, making them difficult to pair with standard peripheral buses or run cleanly above 50 MHz on entry-level FPGAs.

- **Target device**: Xilinx Artix-7 (`XC7A35T-1CPG236C`) with a 100 MHz clock constraint (`10.0 ns` period).
- **ISA scope**: Full RV32I base integer instruction set including byte/halfword loads and stores.
- **Bus interface**: Single-master AXI4-Lite data port handling arbitrary `RVALID`/`WREADY` wait states.

## Architecture & Trade-offs

1. **Predict-Not-Taken Branches**: Kept branch resolution inside the `EX` stage with a 2-cycle flush penalty rather than adding a BTB, shortening the `ID` critical path and saving BRAM.
2. **Full ALU Forwarding + Minimal Stall**: Bypassed `EX/MEM` and `MEM/WB` results straight into `ALU` operands and reserved stalls strictly for load-use dependencies and AXI wait states.
3. **Synchronous BRAM Fetch**: Aligned instruction memory reads with `IF/ID` registers so Vivado infers Block RAM cleanly without combinational read loops.

```verilog
always_comb begin
  fwd_a = 2'b00;
  if (ex_mem_reg_write && (ex_mem_rd != 5'd0) && (ex_mem_rd == id_ex_rs1)) begin
    fwd_a = 2'b10; // EX/MEM bypass
  end else if (mem_wb_reg_write && (mem_wb_rd != 5'd0) && (mem_wb_rd == id_ex_rs1)) begin
    fwd_a = 2'b01; // MEM/WB bypass
  end
end
```

## Verification & Results

Verified pre-synthesis using **Verilator + Cocotb** against the official `riscv-tests` (`rv32ui`) compliance suite plus randomized AXI4-Lite backpressure latency injection.

| Resource | Used | Available | Utilization |
| :--- | :--- | :--- | :--- |
| Slice LUTs | 3,994 | 20,800 | 19.2% |
| Flip-Flops | 4,940 | 41,600 | 11.9% |
| BRAM Tiles | 8 | 50 | 16.0% |
| DSP48E1 | 0 | 90 | 0.0% |

- **Timing closure**: Worst Negative Slack (WNS) `+0.42 ns`, Total Negative Slack (TNS) `0.00 ns` at `100 MHz`.
- **Compliance**: 40 / 40 `rv32ui` architectural tests passing with zero mismatches against a golden instruction trace.

## Takeaways

- **AXI stall ordering**: Early board runs dropped writebacks when an AXI wait state overlapped a branch flush; gating `EX/MEM` updates before `IF/ID` redirect logic resolved the race cleanly.
- **Next revision**: Add compressed (`RVC`) decode support and a direct-mapped instruction cache to evaluate code-density vs. critical-path trade-offs.
