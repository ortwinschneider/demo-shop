export type ModelProvider = 'OpenAI' | 'Anthropic' | 'Google' | 'Meta' | 'Mistral' | 'DeepSeek' | 'xAI' | 'Other';
export type ModelModality = 'text' | 'multimodal' | 'code' | 'image' | 'audio';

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
  benchmarks: BenchmarkScore[];
  elo?: number;
  description: string;
}

export interface RankingEntry {
  rank: number;
  modelId: string;
  score: number;
  delta?: number;
}
