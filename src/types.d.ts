interface Ticket {
  userId: string;
  body: string;
  email?: string;
  subject?: string;
  timestamp?: Date | string;
}

interface TicketInput extends Ticket {}

interface Classification {
  category: "bug" | "billing" | "feature" | "other" | string;
  confidence: number;
  priority: number;
  reasoning?: string;
  requiresHumanReview?: boolean;
  reason?: string;
}

interface TicketResult {
  classification?: Classification | null;
  action: string;
  source?: string;
}

declare class ValidationError extends Error {
  constructor(message?: string);
}

declare function generateId(): string;

declare const rateLimiter: { consume: (key: string) => Promise<void> };
declare const userLimiter: { consume: (key: string) => Promise<void> };
declare const globalLimiter: { consume: (key: string) => Promise<void> };

declare const logger: {
  info: (...args: any[]) => void;
  warn: (...args: any[]) => void;
  error: (...args: any[]) => void;
  log: (obj: any) => Promise<void> | void;
  logError: (requestId: string, error: any) => Promise<void> | void;
};

declare const metrics: { increment: (metric: string) => Promise<void> | void };

declare function callLLM(ticket: Ticket): Promise<Classification>;
declare function classifyTicket(ticket: Ticket): Promise<any>;
declare function sendToAgent(ticket: Ticket, classification: Classification): Promise<void>;
declare function sendToReviewQueue(ticket: Ticket, classification: Classification): Promise<void>;
declare function calculateCost(tokensUsed: number): number;

declare class AICache {
  constructor(redisClient?: any, ttlSeconds?: number);
  get<T = any>(input: string): Promise<T | null>;
  set<T = any>(input: string, result: T): Promise<void>;
}

export {};
