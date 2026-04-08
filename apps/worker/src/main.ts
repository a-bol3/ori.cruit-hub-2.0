import Redis from "ioredis";

const host = process.env.REDIS_HOST || "localhost";
const port = Number(process.env.REDIS_PORT || 6379);

async function bootstrap() {
  const redis = new Redis({ host, port });

  redis.on("connect", () => {
    console.log(`[worker] connected to redis at ${host}:${port}`);
  });

  redis.on("error", (error) => {
    console.error("[worker] redis error", error);
  });

  console.log("[worker] bootstrap complete");
}

bootstrap();