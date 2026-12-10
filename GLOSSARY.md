# AI Models Overview

The single bounded context for browsing a curated catalog of AI models, comparing them by
benchmark results, and viewing a ranking.

## Language

**AI Model**:
A named, released model from a **Provider**, characterised by its **Context Window**,
**Modalities**, **Benchmark Scores**, and **ELO**.
_Avoid_: LLM, model (when ambiguous), engine

**Provider**:
The organisation that releases an **AI Model**.
_Avoid_: vendor, company, lab

**Catalog**:
The complete curated collection of **AI Models** available for browsing in this context.
_Avoid_: database, dataset, inventory

**Context Window**:
The maximum amount of text, measured in tokens, that an **AI Model** can consider at once.
_Avoid_: token limit, max tokens, memory

**Modality**:
A kind of content or usage an **AI Model** supports, such as text, image, audio, or code;
`multimodal` denotes support for more than one content kind.
_Avoid_: capability, feature, input type

**Benchmark**:
A standardised evaluation used to measure an **AI Model**'s capability.
_Avoid_: test, eval, suite

**Benchmark Score**:
A single numeric result that an **AI Model** achieves on a **Benchmark**, optionally
carrying a unit.
_Avoid_: metric, result, measurement

**Average Benchmark**:
The arithmetic mean of an **AI Model**'s **Benchmark Scores**, used as a comparison signal.
_Avoid_: mean score, aggregate score

**ELO**:
A relative skill rating for an **AI Model**, derived from pairwise comparisons, used as a
ranking signal.
_Avoid_: score, rating, points

**Ranking Signal**:
A value used to order a **Ranking**, such as **ELO** or **Average Benchmark**.
_Avoid_: blended score, composite score

**Ranking**:
An ordered list of **AI Models** by a **Ranking Signal**.
_Avoid_: leaderboard, standings, table

**Rank**:
An **AI Model**'s position within a **Ranking**.
_Avoid_: place, position, spot

**Filter**:
A constraint that narrows the **Catalog** to **AI Models** matching a facet such as
**Provider** or **Modality**.
_Avoid_: search, query

**Frontier Model**:
A loosely defined label for the most capable current **AI Models**; it is not a stored
attribute in the **Catalog**. Prefer **AI Model** unless a capability claim is backed by a
**Benchmark Score** or **ELO**.
_Avoid_: top model, best model
