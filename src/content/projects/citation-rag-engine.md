---
# Sample template — replace with your actual project details.
title: "Citation-Grounded RAG Engine"
summary: "Hybrid lexical and dense document retrieval pipeline that enforces sentence-level source attribution and rejects ungrounded answers."
year: "2026"
role: "Lead AI & Backend Engineer"
category: "AI / LLM"
stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "TypeScript", "Svelte"]
outcome: "Cut ungrounded responses below 2% across a 400-query golden evaluation set while keeping median time-to-first-token under 900ms."
featured: true
order: 1
# liveUrl: "https://example.com"
# repoUrl: "https://github.com/username/repo"
draft: false
---

## Context

Internal knowledge assistants often fail in production because dense vector similarity alone misses exact identifiers, policy codes, and table rows, while unconstrained generation produces confident hallucinations.

This project was designed to replace ad-hoc prompt wrappers with a deterministic retrieval and verification workflow suitable for technical documentation and compliance-heavy teams.

## Architecture & Key Decisions

1. **Hybrid Retrieval (`BM25 + pgvector`)**: Combined Postgres full-text search with dense embeddings using Reciprocal Rank Fusion (RRF) so exact error codes and semantic queries reinforce each other.
2. **Typed Citation Contract**: Constrained model output to a structured schema where every claim must reference an explicit chunk ID from the retrieved context.
3. **Abstention Gate**: When reranked evidence falls below a calibrated threshold, the pipeline declines to guess and surfaces the closest matching source documents instead.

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

## Outcome

- **Retrieval precision**: Improved top-5 recall by pairing lexical rank with semantic similarity and lightweight cross-encoder reranking.
- **Auditability**: Reviewers can inspect the exact source span behind any generated claim in a single click.
- **Template note**: Replace this sample entry in `src/content/projects/citation-rag-engine.md` with your real case study and links.
