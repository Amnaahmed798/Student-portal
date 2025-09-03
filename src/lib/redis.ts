import { Redis } from '@upstash/redis'

let redis: Redis | null = null

try {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN
  
  if (redisUrl && redisToken && redisUrl.startsWith('https://')) {
    redis = new Redis({
      url: redisUrl,
      token: redisToken,
    })
  }
} catch (error) {
  console.warn('Redis client initialization failed:', error)
  redis = null
}

export default redis
