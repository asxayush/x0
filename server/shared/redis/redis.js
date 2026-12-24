import Redis from "ioredis"

const redisUrl = process.env.REDIS_URL?.replace(/^["']|["']$/g, "")

const redis = new Redis(redisUrl || "redis://127.0.0.1:6380", {
    maxRetriesPerRequest: 3
})

redis.on("connect", () => {
    console.log("redis connected")
})

redis.on("error", (error) => {
    console.error("redis connection error:", error.message)
})

export default redis