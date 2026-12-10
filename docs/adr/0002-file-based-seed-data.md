# File-based seed catalog for v1

v1 reads its **Catalog** from a checked-in TypeScript seed file
(`src/app/core/model-data.ts`) rather than a backend, CMS, or live provider APIs. The goal
is to validate browsing, filtering, and ranking without auth, writes, or network
dependencies, which matches the v1 scope. Changing catalog data therefore requires a code
change and a deploy.

**Considered Options**: static JSON fetched at runtime (rejected: adds loading and error
states without a second source of truth); live provider APIs (rejected: out of scope, plus
keys and rate limits); a CMS (rejected: operational overhead for four seed models).

**Consequences**: The **Catalog** is a build-time artifact. Historical snapshots, editorial
workflow, and per-environment data are deferred until a real data source is introduced.
