const { Queue, QueueEvents } = require("bullmq");
const logger = require("./logger");

const connection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
};

const codeQueue = new Queue("code-runner", {
  connection,
  defaultJobOptions: {
    removeOnComplete: { age: 300, count: 500 },
    removeOnFail: { age: 600, count: 500 },
  },
});

const queueEvents = new QueueEvents("code-runner", { connection });

codeQueue.on("error", (err) => {
  logger.error("Queue error", { error: err.message });
});

queueEvents.on("error", (err) => {
  logger.error("QueueEvents error", { error: err.message });
});

module.exports = { codeQueue, queueEvents };
