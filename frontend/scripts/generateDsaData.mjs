import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(frontendDir, '..');
const dsaSolutionsDir = path.join(repoRoot, 'DSA_Problem', 'DSA_Solutions');
const metadataPath = path.join(dsaSolutionsDir, 'metadata', 'problems.json');

const outDataDir = path.join(frontendDir, 'src', 'data');
const outPublicProblemsDir = path.join(frontendDir, 'public', 'dsa-problems');

function slugifySection(section) {
  return section
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseExplanationSections(md) {
  const lines = md.split(/\r?\n/);
  const parsed = [];
  let current = null;

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+([A-K]\.\s+.+)$/);
    if (headingMatch) {
      if (current) {
        current.content = current.lines.join('\n').trim();
        delete current.lines;
        parsed.push(current);
      }
      const fullTitle = headingMatch[1].trim();
      const key = fullTitle.charAt(0);
      current = {
        key,
        title: fullTitle.replace(/^[A-K]\.\s+/, ''),
        lines: [],
      };
    } else if (current) {
      current.lines.push(line);
    }
  }

  if (current) {
    current.content = current.lines.join('\n').trim();
    delete current.lines;
    parsed.push(current);
  }

  return parsed;
}

function main() {
  if (!fs.existsSync(metadataPath)) {
    console.error(`Metadata file not found: ${metadataPath}`);
    process.exit(1);
  }

  const rawProblems = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));

  fs.mkdirSync(outDataDir, { recursive: true });
  fs.mkdirSync(outPublicProblemsDir, { recursive: true });

  const sectionMap = new Map();
  const patternMap = new Map();
  const indexProblems = [];

  for (const item of rawProblems) {
    const sectionFull = item.section;
    const sectionCode = sectionFull.split(' ')[0];
    const sectionName = sectionFull.slice(sectionCode.length).trim();
    const sectionSlug = slugifySection(sectionFull);

    if (!sectionMap.has(sectionFull)) {
      sectionMap.set(sectionFull, {
        code: sectionCode,
        name: sectionName,
        fullName: sectionFull,
        slug: sectionSlug,
        total: 0,
        difficulties: { Easy: 0, Medium: 0, Hard: 0, 'n/a': 0 },
      });
    }

    const secObj = sectionMap.get(sectionFull);
    secObj.total += 1;
    const diff = item.difficulty || 'n/a';
    secObj.difficulties[diff] = (secObj.difficulties[diff] || 0) + 1;

    const patternName = item.pattern || 'Uncategorized';
    patternMap.set(patternName, (patternMap.get(patternName) || 0) + 1);

    const codeRel = item.optimal_solution?.code_file;
    const expRel = item.optimal_solution?.explanation_file;

    const codePath = codeRel ? path.join(dsaSolutionsDir, codeRel) : null;
    const expPath = expRel ? path.join(dsaSolutionsDir, expRel) : null;

    const code = codePath && fs.existsSync(codePath) ? fs.readFileSync(codePath, 'utf8') : '';
    const explanationMd = expPath && fs.existsSync(expPath) ? fs.readFileSync(expPath, 'utf8') : '';
    const explanationSections = explanationMd ? parseExplanationSections(explanationMd) : [];

    const problemSummary = {
      id: item.id,
      numId: item.num_id,
      title: item.title,
      platform: item.platform || 'Unknown',
      problemUrl: item.problem_url || '',
      section: sectionFull,
      sectionCode,
      sectionName,
      sectionSlug,
      pattern: patternName,
      difficulty: diff,
      whatYouLearn: item.original_excel_data?.what_you_learn || '',
      excelApproach: item.original_excel_data?.approach || '',
      excelComplexity: item.original_excel_data?.complexity || '',
      optimalApproach: item.optimal_solution?.approach || '',
      timeComplexity: item.optimal_solution?.time_complexity || '',
      spaceComplexity: item.optimal_solution?.space_complexity || '',
      language: item.optimal_solution?.language || 'C++',
      standard: item.optimal_solution?.standard || 'C++17',
      verificationStatus: item.verification?.status || 'Unknown',
      compiled: Boolean(item.verification?.compiled),
      tested: Boolean(item.verification?.tested),
    };

    indexProblems.push(problemSummary);

    const detailPayload = {
      ...problemSummary,
      originalExcelData: item.original_excel_data || {},
      code,
      explanationSections,
    };

    fs.writeFileSync(
      path.join(outPublicProblemsDir, `${item.id}.json`),
      JSON.stringify(detailPayload),
      'utf8'
    );
  }

  const sections = Array.from(sectionMap.values());
  const patterns = Array.from(patternMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    totalProblems: indexProblems.length,
    sections,
    patterns,
    problems: indexProblems,
  };

  fs.writeFileSync(
    path.join(outDataDir, 'dsaIndex.json'),
    JSON.stringify(indexPayload),
    'utf8'
  );

  console.log(
    `Generated dsaIndex.json (${indexProblems.length} problems, ${sections.length} sections, ${patterns.length} patterns) and ${indexProblems.length} problem JSON files.`
  );
}

main();

