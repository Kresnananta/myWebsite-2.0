---
title: "SARI — Sima Arome Resource Intelligence"
summary: "AI-powered operations platform for essential oil manufacturing uniting computer vision QC inspection, lot tracking, warehouse, and dispatch."
year: "2026"
role: "Frontend Developer"
category: "Full-Stack"
status: "Shipped"
stack:
  - "SvelteKit"
  - "Tailwind CSS"
  - "TypeScript"
  - "Go"
  - "REST APIs"
  - "Computer Vision"
metrics:
  - label: "Dashboard views"
    value: "7+ pages"
  - label: "Workflows"
    value: "QC · Warehouse · Dispatch"
  - label: "Stack"
    value: "SvelteKit + Go APIs"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
featured: true
order: 3
draft: false
---

## Problem & Constraints

Essential oil manufacturing operations rely on tight coordination between raw-material lots, quality control (QC) inspection, warehouse stock, and production dispatch. Splitting those workflows across disconnected views slows down status checks and makes audit trails hard to verify.

## Architecture & Trade-offs

Collaborating with Muhammad, Rahmat Maulana, and team, I owned the frontend operations dashboard while integrating with the Go backend and computer vision pipeline.

- **Unified multi-view console:** Built a **7+ page** SvelteKit and Tailwind CSS dashboard covering lot tracking, audit logs, operational reporting, and real-time status views.
- **API & CV workflow integration:** Wired frontend state and tables to Go REST APIs carrying computer vision inspection outputs, consolidating QC results, warehouse readiness, and production dispatch into one shared interface.

## Verification & Results

- Delivered **7+ responsive operational views** covering end-to-end lot lifecycle tracking from inspection through dispatch.
- Consolidated QC, warehouse, and dispatch reporting under a single consistent SvelteKit interface backed by live Go REST endpoints.

## Takeaways

- **Operational clarity beats dense visuals:** Structuring lot status, audit logs, and inspection outputs as predictable cross-linked views made it straightforward for operators to trace decisions across manufacturing stages.
