import React from 'react';
import './CpShared.css';

function renderInline(text) {
  // Strip local file:/// links to solution.cpp since code is shown right below
  const cleaned = text.replace(/\[([^\]]+)\]\(file:\/\/\/[^)]+\)/g, '$1');
  const parts = cleaned.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*|\$[^$]+\$|https?:\/\/[^\s)]+)/g);

  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="cp-inline-code">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return <code key={i} className="cp-inline-math">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('http://') || part.startsWith('https://')) {
      return (
        <a key={i} href={part} target="_blank" rel="noreferrer" className="cp-ext-link">
          {part}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export default function MarkdownSection({ content }) {
  if (!content) return null;

  const lines = content.split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems });
      listItems = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushList();
      continue;
    }

    const bulletMatch = line.match(/^(\s*)[-*]\s+(.+)$/);
    const numMatch = line.match(/^(\s*)\d+\.\s+(.+)$/);

    if (bulletMatch) {
      listItems.push({ indent: bulletMatch[1].length >= 2, text: bulletMatch[2] });
    } else if (numMatch) {
      listItems.push({ indent: numMatch[1].length >= 2, text: numMatch[2], ordered: true });
    } else {
      flushList();
      blocks.push({ type: 'p', text: line.trim() });
    }
  }
  flushList();

  return (
    <div className="cp-md-body">
      {blocks.map((block, idx) => {
        if (block.type === 'list') {
          return (
            <ul key={idx} className="cp-md-list">
              {block.items.map((item, j) => (
                <li key={j} className={item.indent ? 'cp-md-subitem' : ''}>
                  {renderInline(item.text)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="cp-md-para">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}

