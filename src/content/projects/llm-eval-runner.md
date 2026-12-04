---
# Sample template — replace with your actual project details.
title: "Automated LLM Eval & Regression Runner"
summary: "CLI and CI pipeline that benchmarks prompt, model, and retrieval changes against versioned test suites before deployment."
year: "2025"
role: "AI Systems Engineer"
category: "Systems"
stack: ["Python", "TypeScript", "SQLite", "GitHub Actions", "OpenAI API"]
outcome: "Prevented silent quality regressions across model upgrades and cut per-PR evaluation runtime by 60% via response caching."
featured: true
order: 3
# liveUrl: "https://example.com"
# repoUrl: "https://github.com/username/repo"
draft: false
---

## Context

Prompt edits and model version swaps frequently fix one edge case while quietly degrading latency, JSON validity, or accuracy on earlier scenarios.

This runner integrates directly into pull requests so AI behavior changes are measured with the same rigor as unit tests.

## Architecture & Key Decisions

1. **Deterministic & Graded Assertions**: Combined fast structural assertions (schema compliance, latency budget, citation presence) with calibrated rubric checks for open-ended outputs.
2. **Content-Addressed Response Cache**: Hashed `(model, temperature, prompt_hash, input_hash)` into local SQLite storage so unchanged cases re-run instantaneously.
3. **Diffable Markdown Reports**: Emits concise PR summaries comparing baseline vs. candidate pass rates, p95 latency, and token cost deltas.

```yaml
# Example CI threshold gate
thresholds:
  schema_valid_rate: 1.00
  groundedness_min: 0.96
  p95_latency_ms: 1400
```

## Outcome

- **Predictable releases**: Every prompt or retriever change ships with verifiable regression metrics attached to the commit.
- **Cost control**: Caching unchanged prompts keeps continuous evaluation affordable on every pull request.
- **Template note**: Replace this sample entry in `src/content/projects/llm-eval-runner.md` with your real system or tooling project.
