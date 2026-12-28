---
title: "Two-Wheeled Self-Balancing Robot"
summary: "Dual-core FreeRTOS ESP32 self-balancing robot isolating a deterministic 500 Hz Madgwick/PID control loop from WiFi WebSocket tuning and a 3D digital twin."
year: "2026"
role: "Embedded & Control Systems Engineer"
category: "Robotics & Embedded"
status: "Validated on Hardware"
stack:
  - "ESP32"
  - "FreeRTOS"
  - "C / C++"
  - "MPU-6050"
  - "Madgwick AHRS"
  - "PID Control"
  - "TB6612FNG"
  - "WebSockets"
metrics:
  - label: "Control loop"
    value: "500 Hz (Core 1)"
  - label: "Upright recovery"
    value: "< 0.5 s"
  - label: "Challenge course"
    value: "6 / 6 segments"
  - label: "Partitioning"
    value: "Dual-core FreeRTOS"
links:
  - label: "GitHub"
    url: "https://github.com/Kresnananta/Self-Balancing-Robot"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
gallery:
  - src: "../../assets/projects/self-balance-robot/robot.jpg"
    title: "Modular 3D-printed hardware"
    description: "Stacked chassis housing the battery pack, ESP32 and TB6612FNG perfboard electronics, bottom-mounted MPU-6050 IMU, and dual TT geared motors."
    alt: "Two-wheeled self-balancing robot with 3D-printed frame, ESP32 electronics deck, MPU-6050 IMU, and dual geared motors"
  - src: "../../assets/projects/self-balance-robot/team.jpg"
    title: "Team & live wireless controller"
    description: "Lab showcase of the assembled ESP32 self-balancing robot alongside the smartphone browser interface for wireless control and live PID tuning."
    alt: "Three team members in the lab holding the self-balancing robot and a smartphone displaying the wireless controller UI"
featured: false
order: 5
draft: false
---

## Problem & Constraints

Building a responsive two-wheeled self-balancing robot on a budget microcontroller requires strict real-time isolation so WiFi networking, live tuning, and telemetry never introduce jitter into the balance control loop.

## Architecture & Trade-offs

I engineered a modular 3D-printed ESP32 self-balancing robot using **FreeRTOS dual-core partitioning** to separate hard timing from UI and networking:

- **Core 1 (deterministic control):** Executes a steady **500 Hz** balancing loop backed by a direct-register MPU-6050 driver, adaptive quaternion **Madgwick AHRS**, and a PID controller with anti-windup, deadzone compensation, and fall-cutoff recovery driving TT geared motors through a **TB6612FNG** MOSFET H-bridge.
- **Core 0 (networking & tuning):** Hosts a WiFi SoftAP, WebSocket live-tuning interface, NVS parameter storage, and a browser-based **3D digital twin** for real-time attitude inspection and parameter adjustments without reflashing firmware.

## Verification & Results

- Maintained a steady **500 Hz** control loop on Core 1 with **sub-half-second** upright recovery.
- Completed **all 6 segments** of the Challenge course at both test speeds.

## Takeaways

- **Core pinning removes unpredictable tail latency:** Keeping networking strictly on Core 0 eliminated control-loop stutters during active WebSocket telemetry and live PID updates.
- **Browser-based tuning speeds iteration:** Persisting live gains in NVS paired with a 3D digital twin made diagnosing drift and deadzone response dramatically faster than compile-flash cycles.
