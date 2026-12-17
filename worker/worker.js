const { Worker } = require("bullmq");

const runCpp = require("./runCpp");
const runPython = require("./runPy");
const runJs = require("./runJs");
const runJava = require("./runJava");

const RUNNERS = {
  cpp: runCpp,
  python: runPython,
  javascript: runJs,
  java: runJava,
};

function log(level, message, meta = {}) {
  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      service: "worker",
      level,
      message,
      ...meta,
    })
  );
}

const worker = new Worker(
  "code-runner",
  async (job) => {
    const { lang, code, input } = job.data || {};
    const runner = RUNNERS[lang];
    if (!runner) {
      throw new Error(`Unsupported language: ${lang}`);
    }
    log("info", "Executing job", { jobId: job.id, lang });
    return await runner(code, input || "");
  },
  {
    connection: {
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: Number(process.env.REDIS_PORT) || 6379,
      maxRetriesPerRequest: null,
    },
    concurrency: Number(process.env.WORKER_CONCURRENCY) || 4,
    lockDuration: 30000,
    autorun: true,
  }
);

worker.on("completed", (job) => {
  log("info", "Job completed", { jobId: job.id, lang: job.data?.lang });
});

worker.on("failed", (job, err) => {
  log("error", "Job failed", { jobId: job?.id, error: err?.message });
});

worker.on("error", (err) => {
  log("error", "Worker error", { error: err?.message });
});

async function shutdown(signal) {
  log("info", "Shutting down worker", { signal });
  try {
    await worker.close();
    process.exit(0);
  } catch (err) {
    log("error", "Error during worker shutdown", { error: err?.message });
    process.exit(1);
  }
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
