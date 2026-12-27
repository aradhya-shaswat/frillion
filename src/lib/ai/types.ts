import type {
  AnswerEvaluation,
  CategoryId,
  GeneratedQuestion,
  JudgeErrorCode,
} from "../types";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type CompletionRequest = {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
};

export type CompletionResult = {
  content: string;
  model: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
};

export interface AIProviderClient {
  readonly name: string;
  readonly model: string;
  readonly isConfigured: boolean;
  complete(request: CompletionRequest): Promise<CompletionResult>;
}

export interface RuntimeJudgeProvider {
  readonly name: string;
  readonly model: string | null;
  readonly isConfigured: boolean;
  readonly policyNote: string;
  evaluateAnswer(params: {
    question: GeneratedQuestion;
    rawAnswer: string;
    rejectedBefore: string[];
  }): Promise<AnswerEvaluation>;
}

export interface QuestionGeneratorProvider {
  readonly name: string;
  readonly model: string | null;
  readonly isConfigured: boolean;
  generateBatch(params: {
    category: CategoryId;
    count: number;
    existingPrompts: string[];
  }): Promise<GeneratedQuestion[]>;
}

export type ProviderHealthSnapshot = {
  healthy: boolean;
  lastErrorCode: JudgeErrorCode | null;
  lastErrorMessage: string | null;
  lastErrorAt: number | null;
  consecutiveFailures: number;
  lastSuccessAt: number | null;
};
