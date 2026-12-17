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

const SUPPORTED_TYPES = new Set([
  'int',
  'long long',
  'double',
  'bool',
  'char',
  'string',
  'void',
  'vector<int>',
  'vector<long long>',
  'vector<double>',
  'vector<bool>',
  'vector<char>',
  'vector<string>',
  'vector<vector<int>>',
  'vector<vector<char>>',
  'vector<vector<string>>',
]);

function normalizeCppType(raw) {
  let t = raw
    .replace(/\bconst\b/g, '')
    .replace(/&/g, '')
    .replace(/\bstd::/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  t = t.replace(/\s*<\s*/g, '<').replace(/\s*>\s*/g, '>').replace(/>\s+>/g, '>>');
  return t;
}

function splitParams(paramsStr) {
  const parts = [];
  let cur = '';
  let depth = 0;
  for (const ch of paramsStr) {
    if (ch === '<') depth++;
    else if (ch === '>') depth--;
    if (ch === ',' && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function extractDriverMeta(code) {
  if (!code || /\bint\s+main\s*\(/.test(code)) return null;
  const classIdx = code.indexOf('class Solution');
  if (classIdx === -1) return null;

  const afterClass = code.slice(classIdx);
  const publicIdx = afterClass.indexOf('public:');
  if (publicIdx === -1) return null;

  const publicBody = afterClass.slice(publicIdx + 'public:'.length);
  // Match method signatures at class member indentation
  const methodRegex = /^\s{2,8}([a-zA-Z_][a-zA-Z0-9_:<>\s*&]*?)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*\{/gm;
  const matches = [];
  let m;
  while ((m = methodRegex.exec(publicBody)) !== null) {
    const rawRet = m[1].trim();
    const methodName = m[2].trim();
    const rawParams = m[3].trim();
    if (rawRet === 'return' || rawRet === 'if' || rawRet === 'else' || rawRet === 'for' || rawRet === 'while') {
      continue;
    }
    matches.push({ rawRet, methodName, rawParams });
  }

  if (matches.length === 0) return null;
  // In LeetCode C++ solutions, the main entry method is typically the last public method (helpers come first) or only method
  const chosen = matches[matches.length - 1];
  const returnType = normalizeCppType(chosen.rawRet);
  if (!SUPPORTED_TYPES.has(returnType)) return null;

  const paramList = chosen.rawParams ? splitParams(chosen.rawParams) : [];
  const params = [];
  for (const p of paramList) {
    const paramMatch = p.match(/^(.+?)\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
    if (!paramMatch) return null;
    const rawType = paramMatch[1].trim();
    const name = paramMatch[2].trim();
    const normType = normalizeCppType(rawType);
    if (!SUPPORTED_TYPES.has(normType)) return null;
    const isRef = rawType.includes('&') && !/\bconst\b/.test(rawType);
    params.push({ type: normType, rawType, name, isMutableRef: isRef });
  }

  if (returnType === 'void' && !params.some((p) => p.isMutableRef)) {
    return null;
  }

  const defaultRet =
    returnType === 'void'
      ? ''
      : returnType === 'bool'
      ? '        return false;\n'
      : returnType === 'string'
      ? '        return "";\n'
      : returnType === 'int' || returnType === 'long long' || returnType === 'double'
      ? '        return 0;\n'
      : returnType === 'char'
      ? "        return 'a';\n"
      : '        return {};\n';

  const starterCode = `#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ${chosen.rawRet} ${chosen.methodName}(${chosen.rawParams}) {\n${defaultRet}    }\n};`;

  return {
    methodName: chosen.methodName,
    returnType,
    params,
    starterCode,
  };
}

function defaultValueForType(type) {
  switch (type) {
    case 'int':
    case 'long long':
      return '0';
    case 'double':
      return '0.0';
    case 'bool':
      return 'false';
    case 'char':
      return 'a';
    case 'string':
      return '"abc"';
    case 'vector<int>':
    case 'vector<long long>':
      return '[1,2,3]';
    case 'vector<double>':
      return '[1.0,2.0]';
    case 'vector<bool>':
      return '[true,false]';
    case 'vector<char>':
      return '["a","b","c"]';
    case 'vector<string>':
      return '["a","b"]';
    case 'vector<vector<int>>':
      return '[[1,2],[3,4]]';
    case 'vector<vector<char>>':
      return '[["a","b"],["c","d"]]';
    case 'vector<vector<string>>':
      return '[["a","b"]]';
    default:
      return '';
  }
}

function extractSampleCases(explanationSections, driverMeta) {
  if (!driverMeta) return [];
  const dryRun = explanationSections.find((s) => s.key === 'H');
  const inputs = [];

  if (dryRun?.content) {
    const firstLine = dryRun.content
      .split(/\r?\n/)
      .find((l) => /Input\s*:/i.test(l));
    if (firstLine) {
      const afterInput = firstLine.replace(/^.*Input\s*:\s*/i, '').replace(/`/g, '');
      // Extract key = value pairs respecting brackets/quotes
      let i = 0;
      const parsedMap = new Map();
      while (i < afterInput.length) {
        const eqMatch = afterInput.slice(i).match(/^\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*/);
        if (!eqMatch) {
          i++;
          continue;
        }
        const varName = eqMatch[1];
        i += eqMatch[0].length;
        let depth = 0;
        let inQuote = null;
        const start = i;
        while (i < afterInput.length) {
          const ch = afterInput[i];
          if (inQuote) {
            if (ch === '\\') i++;
            else if (ch === inQuote) inQuote = null;
          } else {
            if (ch === '"' || ch === "'") inQuote = ch;
            else if (ch === '[' || ch === '{' || ch === '(') depth++;
            else if (ch === ']' || ch === '}' || ch === ')') depth--;
            else if (ch === ',' && depth === 0) break;
          }
          i++;
        }
        let val = afterInput.slice(start, i).trim();
        val = val.replace(/\s*\([^)]*\)\s*$/, '').trim();
        parsedMap.set(varName, val);
        i++;
      }

      if (parsedMap.size > 0) {
        const caseValues = driverMeta.params.map((p) => {
          const found = parsedMap.get(p.name);
          return found !== undefined ? found : defaultValueForType(p.type);
        });
        inputs.push({ name: 'Case 1', values: caseValues });
      }
    }
  }

  if (inputs.length === 0) {
    inputs.push({
      name: 'Case 1',
      values: driverMeta.params.map((p) => defaultValueForType(p.type)),
    });
  }

  return inputs;
}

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
    const headingMatch = line.match(/^#{1,2}\s+([A-K]\.\s+.+)$/);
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
  let leetcodeDriverCount = 0;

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
    const driverMeta = extractDriverMeta(code);
    const sampleCases = extractSampleCases(explanationSections, driverMeta);
    if (driverMeta) leetcodeDriverCount++;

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
      driverMeta,
      sampleCases,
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
    `Generated dsaIndex.json (${indexProblems.length} problems, ${leetcodeDriverCount} with LeetCode auto-driver) and ${indexProblems.length} problem JSON files.`
  );
}

main();
