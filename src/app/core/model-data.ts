import { AiModel } from './models';

export const MODELS: AiModel[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    releaseDate: '2024-05-13',
    contextWindow: 128000,
    modalities: ['multimodal'],
    capabilities: ['reasoning', 'vision'],
    benchmarks: [{ benchmark: 'MMLU', score: 88.7 }, { benchmark: 'GPQA', score: 53.6 }, { benchmark: 'MATH', score: 76.6 }],
    elo: 1314,
    recency: 'frontier',
    description: 'Flagship multimodal model with strong reasoning and vision.'
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    releaseDate: '2024-06-20',
    contextWindow: 200000,
    modalities: ['multimodal'],
    capabilities: ['code', 'reasoning'],
    benchmarks: [{ benchmark: 'MMLU', score: 88.3 }, { benchmark: 'GPQA', score: 59.4 }, { benchmark: 'SWE-bench', score: 49 }],
    elo: 1305,
    recency: 'frontier',
    description: 'Balanced model excelling at coding and agentic tasks.'
  },
  {
    id: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    releaseDate: '2024-12-11',
    contextWindow: 1000000,
    modalities: ['multimodal'],
    capabilities: ['reasoning'],
    benchmarks: [{ benchmark: 'MMLU', score: 87.2 }, { benchmark: 'MMMU', score: 70.7 }],
    elo: 1288,
    recency: 'frontier',
    description: 'Fast, long-context multimodal model.'
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    releaseDate: '2024-12-26',
    contextWindow: 128000,
    modalities: ['text'],
    capabilities: ['code', 'reasoning'],
    benchmarks: [{ benchmark: 'MMLU', score: 88.5 }, { benchmark: 'MATH', score: 90.2 }],
    elo: 1295,
    recency: 'frontier',
    description: 'Open MoE model with strong math and code performance.'
  }
];
