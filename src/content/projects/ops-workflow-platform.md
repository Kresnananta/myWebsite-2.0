---
# Sample template — replace with your actual project details.
title: "Operations Workflow & Queue Console"
summary: "Multi-tenant web console and idempotent worker queue for ingestion jobs."
year: "2025"
role: "Full-Stack Developer"
category: "Full-Stack"
status: "Shipped"
stack: ["TypeScript", "Svelte", "Node.js", "PostgreSQL", "Redis", "Docker"]
metrics:
  - label: "Triage time"
    value: "30m → 3m"
  - label: "Duplicate webhooks"
    value: "0"
  - label: "Pagination"
    value: "Cursor-based"
# links:
#   - label: "Live demo"
#     url: "https://example.com"
#   - label: "GitHub"
#     url: "https://github.com/username/repo"
featured: true
order: 3
draft: false
---

## Problem & Constraints

Operations teams lacked visibility into failing webhook deliveries and stalled ingestion jobs without SSH access or manual SQL queries.

- **Safety**: Manual replays must never trigger duplicate webhook side effects.
- **Scale**: Responsive filtering across tens of thousands of historical job runs.
- **Consistency**: Eliminate payload drift between API handlers, background workers, and UI forms.

## Architecture & Trade-offs

1. **Idempotent Job State Machine**: Enforced explicit PostgreSQL state transitions (`queued → running → failed | completed`) with transactional outbox + idempotency keys.
2. **Cursor-Based Filtering**: Replaced offset pagination with indexed `(created_at, id)` cursors so deep log scans stay flat.
3. **Shared Contracts**: Reused one TypeScript schema definition across queue workers, REST routes, and client forms.

```ts
export type JobStatus = 'queued' | 'running' | 'completed' | 'failed';

export interface ReplayRequest {
  jobId: string;
  idempotencyKey: string;
  requestedBy: string;
}
```

## Verification & Results

- **Incident triage**: Cut mean diagnosis and replay time from ~30 minutes to under 3 minutes by consolidating payload diffs, error traces, and one-click replay.
- **Reliability**: Zero duplicate webhook dispatches observed after introducing idempotency keys and transactional outbox writes.

## Takeaways

- Investing early in explicit state-transition constraints saved far more debugging time than building retry heuristics after incidents.
- Replace this sample file with your real project in `src/content/projects/ops-workflow-platform.md`.
