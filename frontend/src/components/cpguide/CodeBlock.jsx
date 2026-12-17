import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const CPP_KEYWORDS = new Set([
  'auto', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default',
  'delete', 'do', 'else', 'enum', 'explicit', 'false', 'for', 'friend', 'if',
  'inline', 'namespace', 'new', 'nullptr', 'operator', 'private', 'protected',
  'public', 'return', 'sizeof', 'static', 'struct', 'switch', 'template',
  'this', 'throw', 'true', 'try', 'typedef', 'typename', 'using', 'virtual',
  'while', 'move', 'std',
]);

const CPP_TYPES = new Set([
  'bool', 'char', 'double', 'float', 'int', 'long', 'short', 'signed',
  'size_t', 'string', 'unsigned', 'void', 'vector', 'unordered_map',
  'unordered_set', 'map', 'set', 'pair', 'stack', 'queue', 'deque',
  'priority_queue', 'array', 'ListNode', 'TreeNode', 'Node',
]);

function highlightLine(line) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // Preprocessor directive
    if (i === 0 && line.trimStart().startsWith('#')) {
      tokens.push({ type: 'preprocessor', text: line });
      break;
    }

    // String or char literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
        } else if (line[j] === quote) {
          j += 1;
          break;
        } else {
          j += 1;
        }
      }
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9a-fA-FxX.]/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword / type
    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (CPP_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (CPP_TYPES.has(word)) {
        tokens.push({ type: 'type', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Other chars
    let j = i + 1;
    while (
      j < line.length &&
      !/[a-zA-Z0-9_"'/]/.test(line[j])
    ) {
      j++;
    }
    tokens.push({ type: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

export default function CodeBlock({ code, language = 'C++17', title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');

  return (
    <div className="cp-code-block">
      <div className="cp-code-header">
        <div className="cp-code-title-group">
          <span className="cp-code-lang">{language}</span>
          {title && <span className="cp-code-title">{title}</span>}
        </div>
        <button
          type="button"
          className="cp-copy-btn"
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="cp-code-scroll">
        <pre className="cp-code-pre">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="cp-code-line">
                <span className="cp-line-num">{idx + 1}</span>
                <span className="cp-line-content">
                  {line.length === 0 ? ' ' : highlightLine(line).map((tok, tIdx) => (
                    <span key={tIdx} className={`cp-tok-${tok.type}`}>
                      {tok.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

