import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOPICS_CONTENT, ROADMAP_TIERS } from '../src/data/topicsContent.js';
import { PATTERNS_GUIDE } from '../src/data/patternsContent.js';
import { ALGORITHM_GROUPS } from '../src/data/algorithmsReference.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(__dirname, '..');
const dsaIndex = JSON.parse(
  fs.readFileSync(path.join(frontendDir, 'src', 'data', 'dsaIndex.json'), 'utf8')
);

test('dsaIndex contains 339 unique problems across 16 sections', () => {
  assert.equal(dsaIndex.totalProblems, 339);
  assert.equal(dsaIndex.problems.length, 339);
  assert.equal(dsaIndex.sections.length, 16);

  const ids = new Set(dsaIndex.problems.map((p) => p.id));
  assert.equal(ids.size, 339);
});

test('TOPICS_CONTENT and ROADMAP_TIERS cover all 16 sections', () => {
  const tierSlugs = ROADMAP_TIERS.flatMap((t) => t.slugs);
  for (const sec of dsaIndex.sections) {
    assert.ok(TOPICS_CONTENT[sec.slug], `Missing TOPICS_CONTENT for ${sec.slug}`);
    assert.ok(tierSlugs.includes(sec.slug), `Missing ${sec.slug} in ROADMAP_TIERS`);
  }
});

test('PATTERNS_GUIDE and ALGORITHM_GROUPS are non-empty and well-formed', () => {
  assert.ok(PATTERNS_GUIDE.length >= 10);
  for (const pt of PATTERNS_GUIDE) {
    assert.ok(pt.id && pt.title && Array.isArray(pt.matchKeywords) && pt.matchKeywords.length > 0);
  }
  assert.ok(ALGORITHM_GROUPS.length >= 5);
  for (const ag of ALGORITHM_GROUPS) {
    assert.ok(ag.id && ag.title && Array.isArray(ag.columns) && Array.isArray(ag.rows));
  }
});

