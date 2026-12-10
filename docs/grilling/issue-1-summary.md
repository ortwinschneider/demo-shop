## Grilling summary — AI models overview & ranking

**Scope reviewed:** issue #1, `README.md`, `AGENTS.md`, `docs/agents/`, the Angular scaffold
under `src/app/` (`core/models.ts`, `core/model-data.ts`, model list/detail, ranking), and
`.factory/factory.yaml`.

### Decisions captured

- **ADR-0001 — Angular standalone components.** v1 stays on Angular 17 standalone
  components with route-level lazy loading and no NgModules.
- **ADR-0002 — File-based seed catalog for v1.** The checked-in TypeScript seed is the
  catalog for v1; no backend, CMS, writes, or live provider APIs.
- **ADR-0003 — Client-side filtering and ranking.** Filtering and ordering are computed in
  the browser from the seed catalog; no server-side query or precomputed ranking artifact.

Domain vocabulary was captured in `GLOSSARY.md` (AI Model, Provider, Catalog, Context
Window, Modality, Benchmark, Benchmark Score, Average Benchmark, ELO, Ranking Signal,
Ranking, Rank, Filter, Frontier Model).

### Mismatches found between the issue/UI copy and the code

1. The ranking view says "Blended ranking by ELO + benchmark average", but the code sorts
   only by `elo`.
2. The model list says "Filter by provider or modality", but only a Provider filter is
   implemented.
3. `ModelModality` mixes content types (`text`, `image`, `audio`), a combination
   (`multimodal`), and a use-case (`code`).
4. The Provider filter is a hardcoded list that omits `Other`, and its order does not match
   the `ModelProvider` union.
5. `ELO` is optional; models without it sort as `0` (last) in the ranking.
6. `Average Benchmark` divides by `benchmarks.length`, so a model with no benchmarks would
   produce `NaN`.
7. The detail component reads `window.location.pathname` rather than the route `id` input.

### Open questions (not answered — for the human)

1. **Ranking formula:** Is the canonical ranking signal ELO alone, the benchmark average
   alone, or a blend? If blended, how are heterogeneous benchmark scales normalised?
2. **Modality model:** Should content modalities, multi-modality, and use-case tags such as
   `code` be one field or separate concepts? Which facets should the Filter expose?
3. **Filter source of truth:** Should filter options be derived from the catalog rather than
   hardcoded? How should `Other` providers be handled?
4. **Missing data:** How should models without ELO or without benchmarks be ranked and
   displayed — excluded, ranked last, or shown with an explicit "not rated" state?
5. **"Current"/"frontier" scope:** Does the catalog intend to contain only current frontier
   models, or all notable models with a recency indicator? Release date alone does not
   encode "current".
6. **Seed provenance:** Where do the seed values come from, and how are they kept credible
   as models are added?

### State

The issue remains at the `grilling` human gate. **No label change was made.** Once the open
questions above are resolved, the next state is `needs-spec`.
