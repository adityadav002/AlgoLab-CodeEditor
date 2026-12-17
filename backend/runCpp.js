const fs = require("fs");
const path = require("path");
const { COMPILE_TIMEOUT_MS, RUN_TIMEOUT_MS, runProcess, withTempWorkspace } = require("./runnerExec");

module.exports = async function runCpp(code, input = "") {
  return withTempWorkspace(async (folder) => {
    const codeFile = path.join(folder, "code.cpp");
    const outFile = path.join(folder, "a.out");
    const inputFile = path.join(folder, "input.txt");

    fs.writeFileSync(codeFile, code);
    fs.writeFileSync(inputFile, input);

    const compile = await runProcess("g++", ["-std=c++17", "-O2", codeFile, "-o", outFile], {
      cwd: folder,
      timeout: COMPILE_TIMEOUT_MS,
    });

    if (!compile.ok) {
      return {
        error: "Compilation failed",
        stdout: compile.stdout,
        stderr: compile.stderr || compile.error,
      };
    }

    const execRes = await runProcess(outFile, [], {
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
