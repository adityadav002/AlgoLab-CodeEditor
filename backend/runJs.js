const fs = require("fs");
const path = require("path");
const { RUN_TIMEOUT_MS, runProcess, withTempWorkspace } = require("./runnerExec");

module.exports = async function runJs(code, input = "") {
  return withTempWorkspace(async (folder) => {
    const codeFile = path.join(folder, "code.js");
    const inputFile = path.join(folder, "input.txt");

    fs.writeFileSync(codeFile, code);
    fs.writeFileSync(inputFile, input);

    const execRes = await runProcess("node", ["--max-old-space-size=256", codeFile], {
      cwd: folder,
      timeout: RUN_TIMEOUT_MS,
      stdinPath: inputFile,
    });

    if (!execRes.ok) {
      return {
        error: execRes.error,
        stdout: execRes.stdout,
        stderr: execRes.stderr,
      };
    }

    return { stdout: execRes.stdout, stderr: execRes.stderr };
  });
};
