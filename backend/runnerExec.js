const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const COMPILE_TIMEOUT_MS = Number(process.env.COMPILE_TIMEOUT_MS) || 10000;
const RUN_TIMEOUT_MS = Number(process.env.RUN_TIMEOUT_MS) || 5000;
const MAX_OUTPUT_BYTES = Number(process.env.MAX_OUTPUT_BYTES) || 256 * 1024;
const TEMP_ROOT = process.env.RUNNER_TEMP_DIR || "/temp";

function runProcess(cmd, args, options = {}) {
  return new Promise((resolve) => {
    const child = execFile(
      cmd,
      args,
      {
        cwd: options.cwd,
        timeout: options.timeout ?? RUN_TIMEOUT_MS,
        maxBuffer: MAX_OUTPUT_BYTES,
        killSignal: "SIGKILL",
        env: {
          PATH: process.env.PATH || "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
        },
      },
      (error, stdout, stderr) => {
        if (error) {
          const isTimeout = Boolean(error.killed && error.signal === "SIGKILL");
          const msg = isTimeout
            ? `Execution timed out after ${options.timeout ?? RUN_TIMEOUT_MS}ms`
            : error.message;
          return resolve({ ok: false, error: msg, stdout: stdout || "", stderr: stderr || "" });
        }
        resolve({ ok: true, stdout: stdout || "", stderr: stderr || "" });
      }
    );

    if (options.stdinPath) {
      const stream = fs.createReadStream(options.stdinPath);
      stream.on("error", () => {});
      stream.pipe(child.stdin);
    } else if (child.stdin) {
      child.stdin.end();
    }
  });
}

async function withTempWorkspace(fn) {
  const jobId = uuid();
  const folder = path.join(TEMP_ROOT, jobId);
  fs.mkdirSync(folder, { recursive: true });
  try {
    return await fn(folder);
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

module.exports = {
  COMPILE_TIMEOUT_MS,
  RUN_TIMEOUT_MS,
  MAX_OUTPUT_BYTES,
  runProcess,
  withTempWorkspace,
};

