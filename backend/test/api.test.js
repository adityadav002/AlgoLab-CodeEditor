const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const { codeQueue, queueEvents } = require("../queue");
const { app } = require("../index");

let server;
let baseUrl;

test.before(async () => {
  // Stub queue methods so API tests run without requiring a live Redis server
  codeQueue.add = async (name, data) => ({ id: "job-test-1", name, data });
  codeQueue.getJob = async (id) => {
    if (id === "job-test-1") {
      return {
        getState: async () => "completed",
        returnvalue: { stdout: "42\n", stderr: "" },
      };
    }
    return null;
  };

  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  try {
    await queueEvents.close();
    await codeQueue.close();
  } catch {
    // ignore if never connected
  }
});

test("POST /run rejects missing code or unsupported language", async () => {
  const r1 = await fetch(`${baseUrl}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: "", lang: "cpp" }),
  });
  assert.equal(r1.status, 400);

  const r2 = await fetch(`${baseUrl}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: "echo hi", lang: "bash" }),
  });
  assert.equal(r2.status, 400);
});

test("POST /run accepts valid payload and GET /result/:id returns result or 404", async () => {
  const sub = await fetch(`${baseUrl}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: "console.log(42)", lang: "javascript", input: "" }),
  });
  assert.equal(sub.status, 202);
  const subJson = await sub.json();
  assert.equal(subJson.jobId, "job-test-1");

  const okRes = await fetch(`${baseUrl}/result/job-test-1`);
  assert.equal(okRes.status, 200);
  const okJson = await okRes.json();
  assert.equal(okJson.state, "completed");
  assert.equal(okJson.result.stdout, "42\n");

  const missingRes = await fetch(`${baseUrl}/result/does-not-exist`);
  assert.equal(missingRes.status, 404);
});

test("GET /api/examples returns example prompts", async () => {
  const res = await fetch(`${baseUrl}/api/examples`);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.ok(Array.isArray(json.examples) && json.examples.length > 0);
});

