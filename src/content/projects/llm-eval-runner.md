---
# Sample template — replace with your actual project details.
title: "Automated LLM Eval & Regression Runner"
summary: "CLI and CI benchmark runner for catching prompt and retrieval regressions."
year: "2025"
role: "AI Systems Engineer"
category: "Systems"
status: "Internal tool"
stack: ["Python", "TypeScript", "SQLite", "GitHub Actions", "OpenAI API"]
metrics:
  - label: "PR eval runtime"
    value: "-60%"
  - label: "Schema valid"
    value: "100%"
  - label: "Cache store"
    value: "SQLite"
# links:
#   - label: "GitHub"
#     url: "https://github.com/username/repo"
featured: false
order: 4
draft: false
---

## Problem & Constraints

Prompt edits and model version swaps often fix one edge case while quietly degrading JSON validity, latency, or accuracy on earlier scenarios.

- **CI budget**: Must run fast enough on every pull request without spiking API token spend.
- **Comparability**: Produce diffable baseline vs. candidate metrics tied directly to each commit.

## Architecture & Trade-offs

1. **Deterministic + Rubric Assertions**: Paired fast structural checks (schema compliance, latency budget, citation presence) with graded checks only where outputs are open-ended.
2. **Content-Addressed Response Cache**: Hashed `(model, temperature, prompt_hash, input_hash)` in SQLite so unchanged cases return instantaneously.
3. **Markdown PR Diff Reports**: Emitted compact tables summarizing pass rates, p95 latency, and token cost deltas directly inside pull requests.

```yaml
# Example CI threshold gate
thresholds:
  schema_valid_rate: 1.00
  groundedness_min: 0.96
  p95_latency_ms: 1400
```

## Verification & Results

- **Runtime & cost**: Cut average per-PR evaluation runtime by 60% via content-addressed caching.
- **Release safety**: Blocked silent formatting and groundedness regressions before merging prompt or retriever updates.

## Takeaways

- Separating deterministic structural assertions from LLM-graded checks makes CI failures immediately actionable.
- Replace this sample file with your real tooling project in `src/content/projects/llm-eval-runner.md`.
