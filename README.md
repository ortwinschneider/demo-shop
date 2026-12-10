# demo-shop — AI Models Overview

Angular application that gives an overview of current AI models, benchmarks, and rankings.

Epic: `ai-overview-v1` → integration branch `integration/ai-overview-v1`.

## Stack

- Angular (standalone, latest)
- TypeScript
- File-based data for models/benchmarks (seed → API later)

## Development

```sh
npm install
npm start        # ng serve
npm test
npm run build
```

## Factory

This repo is managed by the factory (`../factory`). See `AGENTS.md` for the state-machine protocol.

- Config: `.factory/factory.yaml` (`project.name: demo-shop`, `epic: ai-overview-v1`)
- Integration branch: `integration/ai-overview-v1`
- Labels: `sh scripts/init-labels.sh`
