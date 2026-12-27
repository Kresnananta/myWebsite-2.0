---
title: "FlexiNode — Smart Last-Mile Delivery"
summary: "Last-mile delivery app that reroutes delayed packages to nearby partner nodes with live traffic-aware tracking, QR handoff, vouchers, and a Gemini AI workflow."
year: "2026"
role: "AI & Backend Engineer"
category: "AI & Vision"
status: "Prototype"
stack:
  - "Node.js"
  - "Gemini LLM"
  - "Firebase"
  - "Flutter"
  - "REST APIs"
metrics:
  - label: "Core flows"
    value: "Reroute · QR · Voucher"
  - label: "AI backend"
    value: "Structured Gemini outputs"
  - label: "Sync"
    value: "Firebase real-time"
# Uncomment and fill in your real URLs:
# links:
#   - label: "GitHub"
#     url: "https://github.com/Kresnananta/YOUR_REPO"
#   - label: "Live demo"
#     url: "https://YOUR_DEMO_URL"
featured: false
order: 7
draft: false
---

## Problem & Constraints

Delayed last-mile deliveries frustrate recipients when the only option is waiting without visibility or alternatives. FlexiNode explored how nearby partner drop-off nodes and structured LLM workflows could turn delays into actionable rerouting, handoff, and compensation options in real time.

## Architecture & Trade-offs

Working with Darren, I owned the Node.js backend and Gemini AI workflow connecting to the Flutter mobile client.

- **Structured LLM action pipeline:** Built Node.js workflows that translate structured **Gemini LLM** outputs into executable backend actions for ETA updates, rerouting delayed packages to nearby partner nodes, voucher compensation, and delivery status messages.
- **Real-time delivery state sync:** Used **Firebase** to keep mobile clients, backend routing logic, and user-facing assistant responses synchronized around live traffic-aware tracking and QR handoff states.

## Verification & Results

- Demonstrated the end-to-end delivery exception flow across Flutter client, Node.js orchestration, Gemini structured outputs, and Firebase state sync—covering rerouting, QR handoff, voucher issuance, and assistant status updates.

## Takeaways

- **Treat LLM outputs as typed contracts:** Constraining Gemini responses to structured actions let the Node.js backend execute deterministic state transitions instead of relying on free-form chat text.
