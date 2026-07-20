const express = require("express");
const cors = require("cors");
const codeQueue = require("./queue");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// Gemini initialization
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

function classifyQuery(message) {
  const msg = message.toLowerCase();

  // ✅ Detect raw code or code blocks
  if (/```|#include|int main|def |console.log|class |public static void/.test(msg)) {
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
  if (/(in\s+)?javascript|js|console.log/.test(msg)) return "javascript";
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
    concept_definition: `${base}
Explain the concept briefly in 3-5 lines only.

Question: ${message}`,

    complexity_analysis: `${base}
State only time and space complexity with a short reason.

Question: ${message}`,

    code_request: `${base}
Return ONLY simple, correct code.
No long explanation.
No overengineering.

Question: ${message}`,

    problem_solving: `${base}
Give only a short approach and solution steps.

Question: ${message}`,

    example_request: `${base}
Give only a simple example.

Question: ${message}`,

    comparison: `${base}
Give only a short comparison table.

Question: ${message}`,

    // ✅ NEW: CODE REVIEW MODE
    code_review: `
You are an expert code reviewer and debugger.

Rules:
- Detect bugs or mistakes
- Explain error briefly
- Suggest fixes
- Optimize performance if possible
- Rewrite corrected version if needed
- Keep response short and precise

Analyze this code:
${message}
`,

    general_dsa: `${base}
Give a short direct answer.

Question: ${message}`
  };

  return prompts[queryType] || prompts.general_dsa;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    const queryType = classifyQuery(message);
    const prompt = generateTeachingPrompt(message, queryType);

    // Build conversation context
    const contents = [];

    conversationHistory.forEach(msg => {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      });
    });

    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: prompt }]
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

    const reply = response.response?.text() ||
      "I couldn't generate a response. Try rephrasing your request.";

    res.json({
      reply,
      queryType,
      metadata: {
        detectedLanguage: detectLanguage(message),
        teachingMode: queryType
      }
    });

  } catch (error) {
    console.error("🔥 AI Service Error:", error);
    res.status(500).json({
      error: "AI service encountered an error. Please try again.",
      details: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "DSA Tutor AI" });
});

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
      "Difference between stack and queue"
    ]
  });
});

// Submit job
app.post("/run", async (req, res) => {
  const { code, lang, input } = req.body;

  if (!code || !lang) {
    return res.status(400).json({ error: "code and lang are required" });
  }

  const job = await codeQueue.add("run", { code, lang, input });

  res.json({
    jobId: job.id,
    message: "Job submitted!"
  });
});

// Get job result
app.get("/result/:id", async (req, res) => {
  const id = req.params.id;

  const job = await codeQueue.getJob(id);
  if (!job) {
    return res.json({ error: "Job not found" });
  }

  const state = await job.getState();
  const response = { state };

  if (state === "completed") {
    response.result = await job.returnvalue;
  } else if (state === "failed") {
    response.error = job.failedReason;
  }

  res.json(response);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
