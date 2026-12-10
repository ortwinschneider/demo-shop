# Client-side filtering and ranking

Filtering the **Catalog** and ordering the **Ranking** are computed in the browser from the
in-memory seed data; v1 has no server-side query and no precomputed ranking artifact. With
a small, static **Catalog** this gives instant interaction and keeps the whole comparison
surface deployable as a static bundle. The trade-off is that changes to facets or ranking
logic ship with the client, and catalog growth is bounded by bundle size.

**Considered Options**: a precomputed ranking file (rejected for v1: the ranking inputs are
already static); server-side filtering (rejected: there is no backend in v1).

**Consequences**: The ranking logic is part of the client build. If the **Catalog** grows
large or ranking needs historical snapshots, revisit this decision and move the computation
behind a data source.
