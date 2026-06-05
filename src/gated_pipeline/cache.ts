// 2. Cache layer
import { createHash } from "crypto";
import Redis from "ioredis";

export class AICache {
  private redis: Redis;
  private ttl: number;

  constructor(redisClient?: Redis, ttlSeconds = 3600) {
    this.redis = redisClient || new Redis({
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT) || 6379
    });
    this.ttl = ttlSeconds;
  }

  hashInput(input: string): string {
    return createHash("sha256").update(input).digest("hex");
  }

  async get<T = any>(input: string): Promise<T | null> {
    const key = `ai:cache:${this.hashInput(input)}`;
    const cached = await this.redis.get(key);

    if (cached) {
      await (global as any).metrics?.increment?.("ai.cache.hits");
      return JSON.parse(cached) as T;
    }

    await (global as any).metrics?.increment?.("ai.cache.misses");
    return null;
  }

  async set<T = any>(input: string, result: T): Promise<void> {
    const key = `ai:cache:${this.hashInput(input)}`;
    await this.redis.setex(key, this.ttl, JSON.stringify(result));
  }
}

export default AICache;