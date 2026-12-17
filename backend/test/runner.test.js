const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "algolab-runner-test-"));
process.env.RUNNER_TEMP_DIR = tmpRoot;
process.env.RUN_TIMEOUT_MS = "500";
process.env.MAX_OUTPUT_BYTES = "4096";
process.env.SECRET_TEST_TOKEN = "should-not-leak";

const runJs = require("../runJs");

test.after(() => {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
});

test("runJs executes valid code with stdin and cleans up workspace", async () => {
  const res = await runJs(
    "const fs=require('fs'); const inp=fs.readFileSync(0,'utf8').trim(); console.log('hi ' + inp);",
    "world\n"
  );
  assert.equal(res.error, undefined);
  assert.equal(res.stdout.trim(), "hi world");
  assert.equal(fs.readdirSync(tmpRoot).length, 0);
});

test("runJs does not leak parent environment variables to child process", async () => {
  const res = await runJs("console.log(process.env.SECRET_TEST_TOKEN || 'NONE');");
  assert.equal(res.error, undefined);
  assert.equal(res.stdout.trim(), "NONE");
});

test("runJs terminates infinite loop on timeout and cleans up workspace", async () => {
  const res = await runJs("while (true) {}");
  assert.ok(res.error, "Expected timeout error");
  assert.match(res.error, /timed out/i);
  assert.equal(fs.readdirSync(tmpRoot).length, 0);
});

test("runJs caps excessive stdout output", async () => {
  const res = await runJs("console.log('a'.repeat(10000));");
  assert.ok(res.error, "Expected maxBuffer error");
  assert.equal(fs.readdirSync(tmpRoot).length, 0);
});

