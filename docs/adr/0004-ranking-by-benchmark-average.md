# Ranking by benchmark average, missing-data policy

Context: the ranking view says "blended ELO + average" but code sorted by ELO only; six open grilling questions include which Ranking Signal is canonical and how to handle missing data.

Decision:
- Canonical Ranking Signal v1: **Average Benchmark** (arithmetic mean of Benchmark Scores). ELO remains on the model but is not the sort key.
- Missing Benchmarks: model shows "— / not rated", sorts last (no NaN).
- Missing ELO: shown as dash if displayed, does not affect rank.
- Scope: all notable models with Recency badge (frontier vs legacy), not frontier-only.
- Seed: manual curated v1 with citation, automated leaderboard sync v2.

Considered: ELO-only (rejected: inconsistent availability), blended 50/50 (rejected: heterogeneous scales need normalisation, premature), exclusion (rejected: hide models).

Consequences: RankingComponent must compute avg safely and sort by it; detail view shows not-rated state; recency is derived.
