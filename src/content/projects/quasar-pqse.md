---
title: "QUASAR: Post-Quantum Secure Element"
summary: "Open-RTL post-quantum secure element IP core for passive ISO/IEC 14443 contactless identity cards under a 5–10 mA power budget."
year: "2026"
role: "Team Lead & Hardware Architecture"
category: "Chip Design"
status: "Honorable Mention · PERURI Chip Hackathon"
stack:
  - "Verilog / RTL"
  - "Verilator"
  - "Intel Quartus Prime"
  - "DE10-Nano"
  - "Gowin Tang Nano 20K"
  - "Yosys"
  - "ML-KEM"
  - "ML-DSA"
  - "AES-256-GCM"
metrics:
  - label: "Power budget"
    value: "5–10 mA"
  - label: "DE10-Nano area"
    value: "24% ALM"
  - label: "e-Passport flow"
    value: "~1.35 s"
  - label: "NIST tests"
    value: "100% pass"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
gallery:
  - src: "../../assets/projects/quasar/Cover.png"
    title: "PERURI Chip Hackathon 2026"
    description: "Title slide for QUASAR, a post-quantum secure element architecture developed by Team QuantumLeap for contactless identity cards."
    alt: "QUASAR title slide for PERURI Chip Hackathon 2026 by Team QuantumLeap"
  - src: "../../assets/projects/quasar/fpga-board.jpeg"
    title: "DE10-Nano FPGA prototype"
    description: "Live hardware demonstration board running the QUASAR design during the PERURI Digital Summit 2026 showcase."
    alt: "Intel DE10-Nano FPGA board set up on demo table"
  - src: "../../assets/projects/quasar/podium.jpg"
    title: "Honorable Mention award"
    description: "Team QuantumLeap (Agung Kresna, Dharon Yusuf, and Rayhan Purwadi) receiving Juara Harapan at PERURI Digital Summit 2026."
    alt: "Team QuantumLeap holding Juara Harapan award on stage at PERURI Digital Summit 2026"
  - src: "../../assets/projects/quasar/Problem statement.png"
    title: "Problem statement & PQC context"
    description: "Overview of domestic semiconductor independence challenges and post-quantum cryptography adoption timelines driving QUASAR."
    alt: "Slide showing semiconductor import statistics and post-quantum secure element market growth"
featured: true
order: 1
draft: false
---

## Problem & Constraints

Passive contactless identity cards (ISO/IEC 14443 e-KTP and e-Passport) must transition toward post-quantum cryptography while operating strictly inside a 5–10 mA RF energy-harvesting power budget. Running multiple post-quantum and symmetric engines concurrently exceeds both silicon area and peak-current limits, while physical deployment exposes cards to fault-injection and side-channel attacks.

## Architecture & Trade-offs

Leading Team QuantumLeap (with dharon and Rayhan), I authored the system architecture specification, technical datasheet, and hardware resource, power, and physical-security trade-off analyses.

- **Microcode-sequenced single-active engine:** Schedules ML-KEM, ML-DSA, and AES-256-GCM one engine at a time over shared resources to respect strict peak-current and area budgets rather than duplicating parallel datapaths.
- **Physical-security hardening:** Reinforced the core with Domain-Oriented Masking (DOM) against first-order side-channel leakage and anti-fault zeroize redundancy to scrub secrets on tampering.
- **NVM-free key derivation:** Integrated a Ring Oscillator PUF to derive silicon-bound keys without relying on external non-volatile memory storage.

## Verification & Results

- Verified across a multi-tool flow spanning **Verilator**, **Intel Quartus Prime (DE10-Nano)**, **Gowin (Tang Nano 20K)**, and **Yosys**.
- Passed **100%** of NIST-aligned functional test suites.
- Recorded **zero fault-injection bypasses** and no confirmed first-order side-channel leakage.
- Synthesized within **24% ALM** on the DE10-Nano, completing a full e-Passport verification flow in **~1.35 s** within international ICAO limits.

## Takeaways

- **Time-multiplexing beats raw parallelism on passive cards:** Sequencing engines via microcode keeps power envelopes predictable while still meeting end-to-end protocol latency limits.
- **Security has to be budgeted alongside area:** Defining masking, zeroize, and PUF trade-offs early in the architecture datasheet prevented late RTL rework across FPGA toolchains.
