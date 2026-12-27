---
# Sample template — replace with your actual project details.
title: "Citation-Grounded RAG Engine"
summary: "Hybrid BM25 and vector retrieval with enforced sentence-level citations."
year: "2026"
role: "Lead AI & Backend Engineer"
category: "AI / LLM"
status: "Production"
stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "TypeScript", "Svelte"]
metrics:
  - label: "Ungrounded"
    value: "< 2%"
  - label: "Median TTFT"
    value: "860 ms"
  - label: "Eval set"
    value: "400 queries"
# links:
#   - label: "Live demo"
#     url: "https://example.com"
#   - label: "GitHub"
#     url: "https://github.com/username/repo"
featured: true
order: 2
gallery:
  - src: "../../assets/projects/citation-rag/hybrid-retrieval.svg"
    title: "Hybrid retrieval pipeline"
    description: "Combines Postgres BM25 full-text search with pgvector cosine similarity via Reciprocal Rank Fusion, then filters candidates through a calibrated abstention gate before synthesis."
  - src: "../../assets/projects/citation-rag/citation-inspector.svg"
    title: "Claim-to-chunk verification"
    description: "Each generated sentence is constrained to cite explicit chunk IDs so reviewers can inspect the exact source span side-by-side without hunting through full documents."
  - src: "../../assets/projects/citation-rag/eval-benchmark.svg"
    title: "Golden set regression benchmark"
    description: "Evaluated across 400 domain queries, pairing hybrid retrieval with an abstention gate reduced ungrounded responses from 16.2% to 1.8% while holding median TTFT at 860ms."
draft: false
---

## Problem & Constraints

Dense vector similarity alone misses exact identifiers, policy codes, and table rows, while unconstrained generation produces confident hallucinations unsuitable for compliance-heavy documentation.

- **Latency budget**: Keep median time-to-first-token (TTFT) under `900 ms`.
- **Auditability**: Every factual claim must map to an inspectable source chunk ID.
- **Infrastructure**: Reuse existing PostgreSQL storage instead of operating a separate vector cluster.

## Architecture & Trade-offs

1. **Hybrid Retrieval (`BM25 + pgvector`)**: Fused Postgres full-text search with dense embeddings using Reciprocal Rank Fusion (RRF) so exact error codes and semantic queries reinforce each other.
2. **Typed Citation Contract**: Constrained LLM output to a strict JSON schema requiring explicit `chunk_ids` per claim.
3. **Abstention Gate**: Declines to guess when reranked evidence falls below threshold `0.62`, surfacing the closest matching documents instead.

```python
from pydantic import BaseModel

class GroundedClaim(BaseModel):
    statement: str
    chunk_ids: list[str]

class AnswerPayload(BaseModel):
    claims: list[GroundedClaim]
    abstained: bool
    reason: str | None = None
```

## Verification & Results

Benchmarked against a curated 400-query golden evaluation set mixing policy lookups, table references, and unanswerable adversarial questions.

| Strategy | Ungrounded Rate | Top-5 Recall | Median TTFT |
| :--- | :--- | :--- | :--- |
| Dense only | 16.2% | 78.5% | 620 ms |
| Hybrid RRF | 7.1% | 91.0% | 790 ms |
| RRF + Abstention gate | 1.8% | 91.0% | 860 ms |

## Takeaways

- Adding a lightweight abstention gate eliminated most hallucinations at only `+70 ms` over pure hybrid retrieval.
- Replace this sample file with your real case study in `src/content/projects/citation-rag-engine.md`.
