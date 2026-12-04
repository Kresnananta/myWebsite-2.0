---
# Sample template — replace with your actual project details.
title: "Operations Workflow & Queue Console"
summary: "Multi-tenant web console and typed background worker system for monitoring high-volume ingestion jobs, retries, and webhook delivery."
year: "2025"
role: "Full-Stack Developer"
category: "Full-Stack"
stack: ["TypeScript", "Svelte", "Node.js", "PostgreSQL", "Redis", "Docker"]
outcome: "Replaced fragmented manual scripts with a unified job dashboard, cutting incident triage time from ~30 minutes to under 3 minutes."
featured: true
order: 2
# liveUrl: "https://example.com"
# repoUrl: "https://github.com/username/repo"
draft: false
---

## Context

Operations teams needed visibility into failing webhook deliveries and stalled data imports without SSH access or ad-hoc database queries.

The goal was a compact, keyboard-friendly interface backed by predictable idempotent workers and strict audit logs.

## Architecture & Key Decisions

1. **Idempotent Job State Machine**: Enforced explicit state transitions (`queued → running → failed | completed`) in PostgreSQL so manual replays never create duplicate side effects.
2. **Server-Driven Filtering & Streaming Logs**: Cursor-based pagination and incremental status updates keep the console responsive even with tens of thousands of historical runs.
3. **Shared Validation Contracts**: Request payloads, worker schemas, and UI form states share a single TypeScript schema definition to eliminate drift.

```ts
export type JobStatus = 'queued' | 'running' | 'completed' | 'failed';

export interface ReplayRequest {
  jobId: string;
  idempotencyKey: string;
  requestedBy: string;
}
```

## Outcome

- **Reliability**: Zero duplicate webhook dispatches after introducing transactional outbox + idempotency keys.
- **Operator clarity**: Consolidated payload inspection, error traces, and one-click replay into a single screen.
- **Template note**: Replace this sample entry in `src/content/projects/ops-workflow-platform.md` with your real project.
