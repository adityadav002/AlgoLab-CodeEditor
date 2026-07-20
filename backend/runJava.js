const { exec } = require("child_process");
const { v4: uuid } = require("uuid");
const fs = require("fs");

module.exports = async function runJava(code, input = "") {
  return new Promise((resolve) => {
    const id = uuid();
    const folder = `/temp/${id}`;
    const codeFile = `${folder}/Main.java`;
    const inputFile = `${folder}/input.txt`;

    fs.mkdirSync(folder, { recursive: true });

    fs.writeFileSync(codeFile, code);
    fs.writeFileSync(inputFile, input);

    // Compile then run
    const cmd = `
      javac ${codeFile} 2>&1 &&
      java -cp ${folder} Main < ${inputFile}
    `;

    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        return resolve({
          error: error.message,
          stdout,
          stderr,
        });
      }

      resolve({ stdout, stderr });
    });
  });
};
