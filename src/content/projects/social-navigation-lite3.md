---
title: "Social Navigation on Lite 3 Quadruped Robot"
summary: "Onboard human-aware navigation stack for the DEEP Robotics Lite 3 quadruped with ~94 FPS TensorRT perception, custom C++ social costmap, and zero collisions."
year: "2026"
role: "Robotics & Perception Engineer"
category: "Robotics & Embedded"
status: "Validated on Hardware"
stack:
  - "ROS 1 Noetic"
  - "C++"
  - "move_base"
  - "costmap_2d"
  - "Jetson Orin NX"
  - "YOLOv8n (TensorRT FP16)"
  - "ByteTrack"
  - "Kalman Filter"
  - "RealSense RGB-D"
  - "2D LiDAR"
metrics:
  - label: "Perception"
    value: "~94 FPS (FP16)"
  - label: "Real trials"
    value: "36 lab runs"
  - label: "Collisions"
    value: "0"
  - label: "SFM freezes"
    value: "0"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
gallery:
  - src: "../../assets/projects/social-nav/action.jpeg"
    title: "Lite 3 lab navigation trial"
    description: "DEEP Robotics Jueying Lite 3 quadruped equipped with 2D LiDAR and RealSense RGB-D navigating around a pedestrian during indoor lab trials."
    alt: "Lite 3 quadruped robot walking beside a pedestrian in the lab"
  - src: "../../assets/projects/social-nav/rvis.png"
    title: "RViz asymmetric social costmap"
    description: "Real-time RViz visualization showing the RealSense feed alongside the custom AsymmetricSocialLayer personal-space inflation around a tracked pedestrian."
    alt: "RViz visualization showing pedestrian camera feed and asymmetric social costmap layers"
featured: false
order: 4
draft: false
---

## Problem & Constraints

Standard autonomous navigation stacks treat pedestrians as static obstacles, causing uncomfortable close passes or corridor freezes when sharing indoor spaces with people. Everything had to run fully onboard the quadruped's compute budget without offloading perception or planning off-robot.

## Architecture & Trade-offs

I built a fully onboard human-aware navigation stack for the **DEEP Robotics Jueying Lite 3** running **ROS 1 Noetic** and `move_base` on a **Jetson Orin NX** with 2D LiDAR and a RealSense RGB-D camera.

- **Real-time perception pipeline:** Combined **YOLOv8n (TensorRT FP16)**, **ByteTrack**, and a **3D Kalman filter** to estimate pedestrian positions and velocities in real time.
- **Custom C++ costmap plugin (`AsymmetricSocialLayer`):** Extended `costmap_2d` to model asymmetric personal space and passing-side bias without deadlocking narrow corridors.
- **Social Force Model (SFM) & safety guard:** Added an SFM velocity modifier wrapped in a deterministic safety filter to smooth motion around moving people while enforcing hard clearance constraints.

## Verification & Results

- Validated across **36 real-robot lab trials** on the Lite 3 quadruped.
- Ran onboard perception at **~94 FPS** using TensorRT FP16 on Jetson Orin NX.
- Achieved **zero collisions** across all social-navigation runs and **zero freezes** in full SFM mode, outperforming the baseline planner in both safety and smoothness.

## Takeaways

- **Static inflation cannot solve dynamic spaces:** Asymmetric social costs combined with trajectory prediction prevent the robot from treating passing pedestrians like walls in narrow hallways.
- **Deterministic wrappers keep learned/reactive control safe:** Separating velocity shaping (SFM) from the safety filter made tuning social behavior possible without risking collision margins.
