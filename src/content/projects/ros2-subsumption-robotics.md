---
title: "ROS 2 Subsumption Architecture for Autonomous Mobile Robotics"
summary: "Three-layer behavior-based Subsumption Architecture in ROS 2 Humble for TurtleBot3 Burger, expanding explored area by +122% with zero collisions."
year: "2026"
role: "Robotics Software Engineer"
category: "Robotics & Embedded"
status: "Benchmarked in Gazebo"
stack:
  - "ROS 2 Humble"
  - "Python"
  - "Gazebo"
  - "RViz2"
  - "rqt_graph"
  - "Docker"
  - "TurtleBot3"
  - "360° LiDAR"
metrics:
  - label: "Explored area"
    value: "+122% (4.69 m²)"
  - label: "Path length"
    value: "+35% (7.34 m)"
  - label: "Explore dominance"
    value: "78.4%"
  - label: "Min clearance"
    value: "0.260 m (0 hits)"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
gallery:
  - src: "../../assets/projects/subsumption/explore.png"
    title: "Gazebo & RViz2 live exploration"
    description: "Side-by-side TurtleBot3 Burger Gazebo simulation, live FSM arbitration logs, and RViz2 laser scan visualization running in Docker."
    alt: "Desktop screenshot showing Gazebo simulation, ROS 2 FSM logs, and RViz2"
  - src: "../../assets/projects/subsumption/trajectory_comparison.png"
    title: "Layer ablation trajectory comparison"
    description: "Comparison across Layer 0 (Avoid Only), Layer 0+1 (Avoid + Wander), and the full 3-layer Subsumption stack showing +122% explored area."
    alt: "Three trajectory plots comparing Avoid Only, Avoid plus Wander, and Full Subsumption"
  - src: "../../assets/projects/subsumption/rqt_graph.png"
    title: "ROS 2 node & arbitration graph"
    description: "Topology captured via rqt_graph showing avoid, wander, and explore FSM nodes arbitrated through timestamped inhibitor and suppressor topics."
    alt: "rqt_graph diagram of ROS 2 subsumption nodes and suppressor topics"
featured: false
order: 6
draft: false
---

## Problem & Constraints

Classic behavior-based robotics avoids brittle monolithic planners by composing simple reactive layers with clear arbitration rules. The goal was to translate Minglong Li et al. (IEEE 2016) into a reproducible, measurable ROS 2 Humble stack where higher-level exploration never compromises reactive collision safety.

## Architecture & Trade-offs

Implemented as independent Finite State Machine (FSM) nodes for **TurtleBot3 Burger** in Gazebo (`turtlebot3_world`), arbitrated by timestamped inhibitor and suppressor modules:

- **Layer 0 (`avoid_node`):** Reactive collision safety driven by virtual repulsive forces and emergency recovery with a **0.5 s** safety-suppressor override.
- **Layer 1 (`wander_node`):** Stochastic obstacle-unaware cruising providing baseline motion.
- **Layer 2 (`explore_node`):** Directed open-space navigation using 360° LiDAR sector scoring with **1.5 s** wander inhibition and **1.0 s** command suppression.
- **Reproducible packaging:** Containerized in Docker (`osrf/ros:humble-desktop-full`) with automated build scripts, RViz2 visualization, and `rqt_graph` topology verification.

## Verification & Results

Benchmarked incremental layer ablations across identical Gazebo runs:

| Metric | Full 3-Layer Stack Result |
| --- | --- |
| Traveled path length | **+35%** (`7.34 m`) |
| Explored bounding-box area | **+122%** (`4.69 m²`, >2.2× over Layer 0+1) |
| Active exploration dominance | **78.4%** |
| Collisions & minimum clearance | **0 collisions** (`0.260 m` min vs. `0.105 m` robot radius) |

## Takeaways

- **Explicit timestamped arbitration keeps layers decoupled:** Short suppressor/inhibitor timeouts allowed smooth handoff between reactive avoidance and directed exploration without shared global state.
- **Dockerized simulation makes ablations repeatable:** Locking the ROS 2 Humble stack in a container ensured topology checks and benchmark runs stayed consistent across environments.
