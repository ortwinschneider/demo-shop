export type ModelProvider = 'OpenAI' | 'Anthropic' | 'Google' | 'Meta' | 'Mistral' | 'DeepSeek' | 'xAI' | 'Other';
export type ModelModality = 'text' | 'multimodal' | 'image' | 'audio';
export type ModelCapability = 'code' | 'reasoning' | 'vision' | 'tool-use';

export interface BenchmarkScore {
  benchmark: string;
  score: number;
  unit?: string;
}

export interface AiModel {
  id: string;
  name: string;
  provider: ModelProvider;
  releaseDate: string;
  contextWindow: number;
  modalities: ModelModality[];
  capabilities: ModelCapability[];
  benchmarks: BenchmarkScore[];
  elo?: number;
  recency?: 'frontier' | 'legacy';
  description: string;
}

export interface RankingEntry {
  rank: number;
  modelId: string;
  score: number;
  delta?: number;
}
