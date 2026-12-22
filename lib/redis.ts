import Redis from "ioredis";

const redisurl = process.env.REDIS_URL;

if (!redisurl) {
    throw new Error("REDIS_URL is not defined!");
};

const globalForRedis = globalThis as unknown as {
    redis: Redis | undefined
};


const redis =
    globalForRedis.redis ??
    new Redis(redisurl, {
        maxRetriesPerRequest: 3,
        retryStrategy(times) {
            return Math.min(times * 500, 3000);
        },
    })


redis.on("Connect", () => {
    console.log("Redis Connecting...");
})

redis.on("ready", () => {
    console.log("Redis connected Successfuly!");
});

redis.on("error", (err) => {
    console.log("Redis connection error: ", err);
});

if (process.env.NODE_ENV !== "production") {
    globalForRedis.redis = redis
};


export default redis;