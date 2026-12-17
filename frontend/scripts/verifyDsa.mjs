import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(frontendDir, '..');

const indexPath = path.join(frontendDir, 'src', 'data', 'dsaIndex.json');
const problemsDir = path.join(frontendDir, 'public', 'dsa-problems');
const sourceProblemsDir = path.join(repoRoot, 'DSA_Problem', 'DSA_Solutions');

const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
let failures = 0;

for (const p of index.problems) {
  const detailPath = path.join(problemsDir, `${p.id}.json`);
  if (!fs.existsSync(detailPath)) {
    console.error(`Missing detail JSON: ${p.id}`);
    failures++;
    continue;
  }
  const detail = JSON.parse(fs.readFileSync(detailPath, 'utf8'));
  if (!detail.code?.trim()) {
    console.error(`Empty code: ${p.id}`);
    failures++;
  }
  if (!Array.isArray(detail.explanationSections) || detail.explanationSections.length === 0) {
    console.error(`Empty explanationSections: ${p.id}`);
    failures++;
  }
}

console.log(`Verified ${index.problems.length} problem JSONs (failures: ${failures}).`);

if (process.argv.includes('--compile')) {
  const raw = JSON.parse(
    fs.readFileSync(path.join(sourceProblemsDir, 'metadata', 'problems.json'), 'utf8')
  );
  let compiled = 0;
  for (const item of raw) {
    const cppPath = path.join(sourceProblemsDir, item.optimal_solution.code_file);
    try {
      execFileSync('g++', ['-std=c++17', '-fsyntax-only', '-Wall', cppPath], {
        stdio: 'pipe',
      });
      compiled++;
    } catch (err) {
      console.error(`Compile failed for ${item.id}: ${err.stderr?.toString() || err.message}`);
      failures++;
    }
  }
  console.log(`Compiled ${compiled} / ${raw.length} C++17 solutions.`);
}

if (failures > 0) process.exit(1);

