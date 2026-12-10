# Split modality/capability and curated filters

Context: ModelModality mixed content types (text/image/audio/multimodal) with use-case (code); filter was hardcoded and omitted Other.

Decision:
- Split: `ModelModality = text|image|audio|multimodal` and new `ModelCapability = code|reasoning|...`; AiModel has `modalities` + `capabilities`.
- Filters remain hardcoded curated lists synced with type unions (include Other), not derived from data. Future change ships with client (ADR-0003).
- Derive recency badge from releaseDate + ranking standing.

Consequences: Core types extended; filter component updated to show both facets; curated list must be kept in sync.
