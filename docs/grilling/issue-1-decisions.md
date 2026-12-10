## Decisions on grilling open questions — issue #1

Resolved 2026-12-10 via interactive grilling:

1. **Ranking formula:** Benchmark average (not ELO, not blended). ELO field remains but is not the ranking signal v1.
2. **Modality model:** Split fields — `modalities: (text|image|audio|multimodal)[]` + `capabilities: (code|reasoning|...)[]` — instead of one mixed array.
3. **Filter source of truth:** Hardcoded curated list synced with type unions (include `Other`), not derived from data.
4. **Missing data:** Rank last, display dash / not rated. No exclusion or estimation.
5. **Current/frontier scope:** All notable models with recency indicator (frontier badge vs legacy), not frontier-only.
6. **Seed provenance:** Manual curated v1 (cited), automated leaderboard sync planned for v2.

These update ADR-0003 scope and inform spec.
