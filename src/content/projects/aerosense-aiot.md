---
title: "AEROSENSE: AIoT Air Quality Monitoring & Early Warning System"
summary: "KiCad-designed ESP32-S3 LoRa air quality node with field-calibrated sensors and a 5.5 ms pure-NumPy GRU fault detector on Raspberry Pi 4."
year: "2026"
role: "Electrical, Embedded & AI Engineer"
category: "Robotics & Embedded"
status: "Finalist · GEMASTIK XIX IoT"
stack:
  - "KiCad PCB"
  - "ESP32-S3"
  - "C / C++"
  - "PlatformIO"
  - "LoRa 915 MHz"
  - "MQTT"
  - "PyTorch"
  - "NumPy"
  - "Raspberry Pi 4"
metrics:
  - label: "PM2.5 MAE drop"
    value: "~91% (1.05 µg/m³)"
  - label: "Fault macro F1"
    value: "0.917 (97.9% acc)"
  - label: "Edge inference"
    value: "5.50 ms mean"
  - label: "LoRa range"
    value: "Up to 1 km"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
featured: true
order: 2
draft: false
---

## Problem & Constraints

Low-cost outdoor air quality nodes suffer from sensor drift, zero-point bias, and transient faults (spikes, stuck values, noise bursts, dropouts, and step shifts) that corrupt early warning alerts. The system needed reliable long-range campus telemetry, repeatable hardware assembly, and fast fault detection running locally on edge hardware without a heavyweight runtime.

## Architecture & Trade-offs

Working alongside Azfarafi Gustiar and Ilan, I served as Electrical, Embedded, and AI Engineer across PCB design, firmware, calibration, and edge deployment.

- **Custom sensor node PCB:** Designed schematics and a DRC-verified KiCad PCB around an ESP32-S3 integrating a Sharp GP2Y1010AU0F particulate sensor (with pulsed IR LED driver), SGP30 gas sensor, AM2302/DHT22, 1.3" OLED display, and Ebyte 915 MHz LoRa module.
- **Telemetry & actuation firmware:** Built C/C++ firmware (PlatformIO/Arduino) for periodic 1-minute LoRa transmissions validated up to 1 km on campus, plus MQTT/PWM control for local pump actuation.
- **Pure-NumPy GRU fault detector:** Trained a 2-layer, 48-unit GRU (24,682 parameters, PyTorch) over 30,000 multi-channel windows to classify five fault modes (`spike`, `stuck`, `noise`, `zero`, `step`) and impute replacement readings. Exported weights to a pure-NumPy inference engine on Raspberry Pi 4 to remove PyTorch overhead at runtime.

## Verification & Results

Outdoor co-location calibration was performed over **n = 115 matched LoRa pairs** against UNI-T UT333S and Hti HT-9600 reference instruments.

| Metric / Benchmark | Result | Notes |
| --- | --- | --- |
| Temperature (DHT22) | 0.11 °C MAE (r = 0.9777) | vs. UNI-T UT333S reference |
| Humidity (DHT22) | 0.69 %RH MAE (r = 0.9461) | vs. UNI-T UT333S reference |
| PM2.5 (Sharp GP2Y1010AU0F) | 11.66 → 1.05 µg/m³ MAE (~91% drop) | Zero-point recalibrated (0.280 V → 0.338 V) |
| Fault detection (GRU) | 0.917 macro F1 · 97.9% accuracy | vs. MA-residual (0.793) and Hampel filter (0.842) |
| Edge runtime (NumPy, RPi 4) | 5.50 ms mean · 5.56 ms p99 | 1,000 runs; max drift 9.2 × 10⁻⁷ vs. PyTorch |

## Takeaways

- **Calibration before modeling:** Simple physical zero-point recalibration removed ~91% of PM2.5 error before any ML logic ever touched the stream.
- **Small exported models pay off on the edge:** Porting a 24.7k-parameter GRU to pure NumPy preserved numerical parity (`9.2 × 10⁻⁷` max drift) while delivering deterministic sub-6 ms p99 latency on a Raspberry Pi 4.
