const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { codeQueue, queueEvents } = require("./queue");
const logger = require("./logger");

dotenv.config();

const ALLOWED_LANGS = new Set(["cpp", "python", "javascript", "java"]);
const MAX_CODE_BYTES = 64 * 1024;
const MAX_INPUT_BYTES = 64 * 1024;

const app = express();

app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS origin not allowed"));
    },
  })
);

app.use(express.json({ limit: "100kb" }));

const runLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: Number(process.env.RUN_RATE_LIMIT) || 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many execution requests, please try again shortly." },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: Number(process.env.CHAT_RATE_LIMIT) || 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many AI chat requests, please try again shortly." },
});

const geminiKey = process.env.GEMINI_API_KEY;
const model = geminiKey
  ? new GoogleGenerativeAI(geminiKey).getGenerativeModel({ model: "gemini-2.5-flash" })
  : null;

function classifyQuery(message) {
  const msg = message.toLowerCase();
  if (/```|#include|int main|def |console\.log|class |public static void/.test(msg)) {
    return "code_review";
  }
  if (/^(what is|define|explain)\s+(a\s+)?(array|linked list|tree|graph|hash|stack|queue|heap|trie)/i.test(message)) {
    return "concept_definition";
  }
  if (/(time complexity|space complexity|big o|analysis)/i.test(msg)) {
    return "complexity_analysis";
  }
  if (/(code|implementation|program|write|cpp|c\+\+|java|python|solve)/i.test(msg)) {
    return "code_request";
  }
  if (/(how to|approach|solve|algorithm for|strategy)/i.test(msg)) {
    return "problem_solving";
  }
  if (/(example|demonstrate|show me)/i.test(msg)) {
    return "example_request";
  }
  if (/(difference between|compare|vs)/i.test(msg)) {
    return "comparison";
  }
  return "general_dsa";
}

function detectLanguage(message) {
  const msg = message.toLowerCase();
  if (/(in\s+)?c\+\+|cpp|#include/.test(msg)) return "cpp";
  if (/(in\s+)?java|public static void/.test(msg)) return "java";
  if (/(in\s+)?python|def /.test(msg)) return "python";
  if (/(in\s+)?javascript|js|console\.log/.test(msg)) return "javascript";
  return "cpp";
}

function generateTeachingPrompt(message, queryType) {
  const base = `You are a simple and precise DSA assistant.
Rules:
- Keep answers short and clear
- No unnecessary theory
- If code is asked, give only simple working code
- No long explanations
- Be accurate and minimal`;

  const prompts = {
    concept_definition: `${base}\nExplain the concept briefly in 3-5 lines only.\n\nQuestion: ${message}`,
    complexity_analysis: `${base}\nState only time and space complexity with a short reason.\n\nQuestion: ${message}`,
    code_request: `${base}\nReturn ONLY simple, correct code.\nNo long explanation.\nNo overengineering.\n\nQuestion: ${message}`,
    problem_solving: `${base}\nGive only a short approach and solution steps.\n\nQuestion: ${message}`,
    example_request: `${base}\nGive only a simple example.\n\nQuestion: ${message}`,
    comparison: `${base}\nGive only a short comparison table.\n\nQuestion: ${message}`,
    code_review: `You are an expert code reviewer and debugger.\nRules:\n- Detect bugs or mistakes\n- Explain error briefly\n- Suggest fixes\n- Optimize performance if possible\n- Rewrite corrected version if needed\n- Keep response short and precise\n\nAnalyze this code:\n${message}`,
    general_dsa: `${base}\nGive a short direct answer.\n\nQuestion: ${message}`,
  };

  return prompts[queryType] || prompts.general_dsa;
}

app.post("/api/chat", chatLimiter, async (req, res, next) => {
  try {
    if (!model) {
      return res.status(503).json({ error: "AI service is not configured (missing GEMINI_API_KEY)." });
    }

    const { message, conversationHistory = [] } = req.body || {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "A non-empty message string is required." });
    }
    if (message.length > 8000) {
      return res.status(400).json({ error: "Message exceeds maximum length of 8000 characters." });
    }
    if (!Array.isArray(conversationHistory)) {
      return res.status(400).json({ error: "conversationHistory must be an array." });
    }

    const queryType = classifyQuery(message);
    const prompt = generateTeachingPrompt(message, queryType);

    const contents = conversationHistory.slice(-20).map((msg) => ({
      role: msg?.role === "user" ? "user" : "model",
      parts: [{ text: String(msg?.content || "").slice(0, 4000) }],
    }));

    contents.push({
      role: "user",
      parts: [{ text: prompt }],
    });

    const response = await model.generateContent({
      contents,
      generationConfig: {
        temperature: 0.25,
        maxOutputTokens: queryType === "code_review" ? 2500 : 1500,
        topP: 0.9,
        topK: 40,
      },
    });

    const reply =
      response.response?.text() ||
      "I couldn't generate a response. Try rephrasing your request.";

    res.json({
      reply,
      queryType,
      metadata: {
        detectedLanguage: detectLanguage(message),
        teachingMode: queryType,
      },
    });
  } catch (error) {
    logger.error("AI service error", { error: error.message });
    next(error);
  }
});

async function healthHandler(req, res) {
  try {
    const client = await codeQueue.client;
    await client.ping();
    res.json({ status: "healthy", redis: "connected" });
  } catch (err) {
    logger.error("Health check failed", { error: err.message });
    res.status(503).json({ status: "unhealthy", redis: "disconnected" });
  }
}

app.get("/health", healthHandler);
app.get("/api/health", healthHandler);

app.get("/api/examples", (req, res) => {
  res.json({
    examples: [
      "What is a binary search tree?",
      "Explain time complexity of quicksort",
      "Write code to reverse a linked list in C++",
      "Debug my C++ code",
      "Optimize my Python code",
      "Fix my JavaScript function",
      "Show DFS traversal example",
      "Difference between stack and queue",
    ],
  });
});

app.post("/run", runLimiter, async (req, res, next) => {
  try {
    const { code, lang, input = "" } = req.body || {};

    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({ error: "code must be a non-empty string" });
    }
    if (typeof lang !== "string" || !ALLOWED_LANGS.has(lang)) {
      return res.status(400).json({
        error: `Unsupported language. Allowed: ${Array.from(ALLOWED_LANGS).join(", ")}`,
      });
    }
    if (typeof input !== "string") {
      return res.status(400).json({ error: "input must be a string" });
    }
    if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
      return res.status(413).json({ error: "code exceeds maximum size of 64KB" });
    }
    if (Buffer.byteLength(input, "utf8") > MAX_INPUT_BYTES) {
      return res.status(413).json({ error: "input exceeds maximum size of 64KB" });
    }

    const job = await codeQueue.add("run", { code, lang, input });
    logger.info("Job submitted", { jobId: job.id, lang });

    res.status(202).json({
      jobId: job.id,
      message: "Job submitted!",
    });
  } catch (error) {
    next(error);
  }
});

app.get("/result/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const job = await codeQueue.getJob(id);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    const state = await job.getState();
    const response = { state };

    if (state === "completed") {
      response.result = job.returnvalue;
    } else if (state === "failed") {
      response.error = job.failedReason;
    }

    res.json(response);
  } catch (error) {
    next(error);
  }
});

app.get("/result/:id/stream", async (req, res, next) => {
  try {
    const id = req.params.id;
    const job = await codeQueue.getJob(id);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const sendAndClose = (payload) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
        res.end();
      }
    };

    const currentState = await job.getState();
    if (currentState === "completed") {
      return sendAndClose({ state: "completed", result: job.returnvalue });
    }
    if (currentState === "failed") {
      return sendAndClose({ state: "failed", error: job.failedReason });
    }

    const onCompleted = async ({ jobId, returnvalue }) => {
      if (jobId !== id) return;
      cleanup();
      let parsed = returnvalue;
      if (typeof returnvalue === "string") {
        try { parsed = JSON.parse(returnvalue); } catch { /* keep string */ }
      }
      sendAndClose({ state: "completed", result: parsed });
    };

    const onFailed = ({ jobId, failedReason }) => {
      if (jobId !== id) return;
      cleanup();
      sendAndClose({ state: "failed", error: failedReason || "Execution failed" });
    };

    const timeout = setTimeout(() => {
      cleanup();
      sendAndClose({ state: "failed", error: "Execution stream timed out" });
    }, 30000);

    const cleanup = () => {
      clearTimeout(timeout);
      queueEvents.off("completed", onCompleted);
      queueEvents.off("failed", onFailed);
    };

    queueEvents.on("completed", onCompleted);
    queueEvents.on("failed", onFailed);
    req.on("close", cleanup);
  } catch (error) {
    next(error);
  }
});

// Centralized error handler
app.use((err, req, res, next) => {
  if (err?.message === "CORS origin not allowed") {
    return res.status(403).json({ error: err.message });
  }
  logger.error("Unhandled request error", { path: req.path, error: err?.message });
  if (res.headersSent) return next(err);
  res.status(500).json({
    error: "Internal server error",
    details: process.env.NODE_ENV === "development" ? err?.message : undefined,
  });
});

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 4000;
  const server = app.listen(PORT, () => {
    logger.info("Backend server started", { port: PORT });
  });

  const shutdown = async (signal) => {
    logger.info("Shutting down backend", { signal });
    server.close(async () => {
      try {
        await queueEvents.close();
        await codeQueue.close();
      } catch (err) {
        logger.error("Error closing queue", { error: err.message });
      }
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

module.exports = { app, ALLOWED_LANGS };
