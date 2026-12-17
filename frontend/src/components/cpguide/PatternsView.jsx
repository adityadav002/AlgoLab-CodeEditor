import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import dsaIndex from '../../data/dsaIndex.json';
import { PATTERNS_GUIDE } from '../../data/patternsContent';
import { BookmarkButton, DifficultyBadge } from './StatusBadge';

export default function PatternsView({ progressApi }) {
  const { isBookmarked, toggleBookmark } = progressApi;
  const [selectedId, setSelectedId] = useState(PATTERNS_GUIDE[0].id);

  const activePattern = PATTERNS_GUIDE.find((p) => p.id === selectedId) || PATTERNS_GUIDE[0];

  const matchingProblems = useMemo(() => {
    const keys = activePattern.matchKeywords.map((k) => k.toLowerCase());
    return dsaIndex.problems
      .filter((p) => keys.some((k) => p.pattern.toLowerCase().includes(k)))
      .slice(0, 12);
  }, [activePattern]);

  return (
    <div className="cp-topic-layout">
      <aside className="cp-topic-sidebar">
        <div className="cp-sidebar-title">Core Patterns</div>
        <div className="cp-topic-nav-list">
          {PATTERNS_GUIDE.map((pt) => (
            <button
              key={pt.id}
              type="button"
              className={`cp-topic-nav-item ${pt.id === activePattern.id ? 'active' : ''}`}
              onClick={() => setSelectedId(pt.id)}
              style={{ textAlign: 'left', width: '100%' }}
            >
              <span className="cp-topic-nav-name">{pt.title}</span>
            </button>
          ))}
        </div>
      </aside>

      <div className="cp-topic-main">
        <div className="cp-page-header">
          <div>
            <div className="cp-breadcrumb">Problem-Solving Pattern</div>
            <h1 className="cp-page-title">{activePattern.title}</h1>
            <p className="cp-page-subtitle">{activePattern.complexity}</p>
          </div>
          <BookmarkButton
            active={isBookmarked('patterns', activePattern.id)}
            onClick={() => toggleBookmark('patterns', activePattern.id)}
            label={`Bookmark ${activePattern.title}`}
          />
        </div>

        <div className="cp-card">
          <h2>What It Is &amp; When to Use</h2>
          <p className="cp-body-text">{activePattern.whatItIs}</p>
          <p className="cp-body-text" style={{ marginTop: '0.75rem' }}>
            <strong>When to use:</strong> {activePattern.whenToUse}
          </p>
        </div>

        <div className="cp-two-col">
          <div className="cp-card">
            <h2>How to Recognize It</h2>
            <ul className="cp-md-list">
              {activePattern.howToRecognize.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cp-card">
            <h2>How to Approach</h2>
            <ul className="cp-md-list">
              {activePattern.approachSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cp-two-col">
          <div className="cp-card">
            <h2>Concrete Example</h2>
            <p className="cp-body-text">{activePattern.example}</p>
          </div>

          <div className="cp-card">
            <h2>Common Mistakes</h2>
            <ul className="cp-md-list">
              {activePattern.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cp-card">
          <div className="cp-card-header-between" style={{ marginBottom: '0.75rem' }}>
            <h2>Practice Problems Using This Pattern</h2>
            <Link to="/cp-guide/problems" className="cp-link-accent">
              Open Problem Library →
            </Link>
          </div>
          <div className="cp-table-wrap">
            <table className="cp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Problem</th>
                  <th>Pattern Tag</th>
                  <th>Difficulty</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {matchingProblems.map((p) => (
                  <tr key={p.id}>
                    <td className="cp-prob-id">{p.id}</td>
                    <td>
                      <Link to={`/cp-guide/problems/${p.id}`} className="cp-table-link">
                        {p.title}
                      </Link>
                    </td>
                    <td className="cp-muted-cell">{p.pattern}</td>
                    <td><DifficultyBadge difficulty={p.difficulty} /></td>
                    <td className="cp-mono-cell">{p.timeComplexity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

