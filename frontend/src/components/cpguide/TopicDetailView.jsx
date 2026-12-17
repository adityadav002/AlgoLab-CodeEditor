import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import { TOPICS_CONTENT } from '../../data/topicsContent';
import CodeBlock from './CodeBlock';
import { BookmarkButton, DifficultyBadge, StatusSelect } from './StatusBadge';

export default function TopicDetailView({ progressApi }) {
  const { topicSlug } = useParams();
  const activeSlug = topicSlug || dsaIndex.sections[0]?.slug;
  const [diffFilter, setDiffFilter] = useState('All');

  const {
    getProblemStatus,
    setProblemStatus,
    isTopicCompleted,
    toggleTopicCompleted,
    isBookmarked,
    toggleBookmark,
    recordTopicVisit,
  } = progressApi;

  const sectionIndex = dsaIndex.sections.findIndex((s) => s.slug === activeSlug);
  const section = dsaIndex.sections[sectionIndex] || dsaIndex.sections[0];
  const prevSection = sectionIndex > 0 ? dsaIndex.sections[sectionIndex - 1] : null;
  const nextSection =
    sectionIndex >= 0 && sectionIndex < dsaIndex.sections.length - 1
      ? dsaIndex.sections[sectionIndex + 1]
      : null;

  const content = TOPICS_CONTENT[section.slug];

  useEffect(() => {
    recordTopicVisit(section);
  }, [section, recordTopicVisit]);

  const sectionProblems = useMemo(() => {
    return dsaIndex.problems.filter((p) => {
      if (p.sectionSlug !== section.slug) return false;
      if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
      return true;
    });
  }, [section.slug, diffFilter]);

  const totalInSection = dsaIndex.problems.filter((p) => p.sectionSlug === section.slug);
  const solvedCount = totalInSection.filter((p) => getProblemStatus(p.id) === 'solved').length;
  const completed = isTopicCompleted(section.slug);

  return (
    <div className="cp-topic-layout">
      {/* Topic Navigation Sidebar */}
      <aside className="cp-topic-sidebar">
        <div className="cp-sidebar-title">Topics (A–P)</div>
        <div className="cp-topic-nav-list">
          {dsaIndex.sections.map((sec) => {
            const isActive = sec.slug === section.slug;
            const secDone = isTopicCompleted(sec.slug);
            return (
              <Link
                key={sec.slug}
                to={`/cp-guide/topics/${sec.slug}`}
                className={`cp-topic-nav-item ${isActive ? 'active' : ''}`}
              >
                <span className="cp-topic-code">{sec.code}</span>
                <span className="cp-topic-nav-name">{sec.name}</span>
                <span className="cp-topic-nav-meta">
                  {secDone ? <CheckCircle2 size={14} color="var(--status-success)" /> : sec.total}
                </span>
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Main Topic Content */}
      <div className="cp-topic-main">
        <div className="cp-page-header">
          <div>
            <div className="cp-breadcrumb">
              <span>{content?.tier || 'Topic Guide'}</span>
              <span>·</span>
              <span>Section {section.code}</span>
            </div>
            <h1 className="cp-page-title">{section.name}</h1>
            <p className="cp-page-subtitle">
              {solvedCount} / {totalInSection.length} problems solved
            </p>
          </div>
          <div className="cp-header-actions">
            <BookmarkButton
              active={isBookmarked('topics', section.slug)}
              onClick={() => toggleBookmark('topics', section.slug)}
              label="Bookmark topic"
            />
            <button
              type="button"
              className={`cp-complete-toggle ${completed ? 'active' : ''}`}
              onClick={() => toggleTopicCompleted(section.slug)}
            >
              {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
              <span>{completed ? 'Topic Completed' : 'Mark Topic Completed'}</span>
            </button>
          </div>
        </div>

        {content && (
          <>
            <div className="cp-card">
              <h2>Overview &amp; Core Concepts</h2>
              <p className="cp-body-text">{content.intro}</p>
              <div className="cp-two-col" style={{ marginTop: '1rem' }}>
                <div>
                  <h3 className="cp-subhead">Core Concepts</h3>
                  <ul className="cp-md-list">
                    {content.coreConcepts.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="cp-subhead">When to Use</h3>
                  <ul className="cp-md-list">
                    {content.whenToUse.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="cp-two-col">
              <div className="cp-card">
                <h2>How It Works</h2>
                <p className="cp-body-text">{content.howItWorks}</p>
                {content.visualTrace && (
                  <pre className="cp-visual-trace">{content.visualTrace}</pre>
                )}
              </div>

              <div className="cp-card">
                <h2>Complexity &amp; Common Mistakes</h2>
                <div className="cp-complexity-pills">
                  <div className="cp-cx-pill">
                    <span className="cp-cx-label">Time</span>
                    <code>{content.complexity.time}</code>
                  </div>
                  <div className="cp-cx-pill">
                    <span className="cp-cx-label">Space</span>
                    <code>{content.complexity.space}</code>
                  </div>
                </div>
                <h3 className="cp-subhead" style={{ marginTop: '1rem' }}>Common Pitfalls</h3>
                <ul className="cp-md-list">
                  {content.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="cp-card">
              <h2 style={{ marginBottom: '0.75rem' }}>Reference C++17 Template</h2>
              <CodeBlock
                code={content.templateCode}
                language="C++17"
                title={content.templateTitle}
              />
            </div>
          </>
        )}

        {/* Practice Problems in this Topic */}
        <div className="cp-card">
          <div className="cp-card-header-between" style={{ marginBottom: '0.75rem' }}>
            <h2>Practice Problems ({sectionProblems.length})</h2>
            <div className="cp-mini-tabs">
              {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`cp-mini-tab ${diffFilter === d ? 'active' : ''}`}
                  onClick={() => setDiffFilter(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="cp-table-wrap">
            <table className="cp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Problem</th>
                  <th>Pattern</th>
                  <th>Difficulty</th>
                  <th>Complexity</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {sectionProblems.map((p) => (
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
                    <td>
                      <StatusSelect
                        compact
                        value={getProblemStatus(p.id)}
                        onChange={(val) => setProblemStatus(p.id, val)}
                      />
                    </td>
                    <td>
                      <BookmarkButton
                        active={isBookmarked('problems', p.id)}
                        onClick={() => toggleBookmark('problems', p.id)}
                        label={`Bookmark ${p.title}`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Further Learning + Prev/Next */}
        {content?.references?.length > 0 && (
          <div className="cp-card">
            <h3 className="cp-subhead">Further Learning Resources</h3>
            <div className="cp-ref-links">
              {content.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="cp-ref-chip"
                >
                  <span>{ref.label}</span>
                  <ExternalLink size={13} />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="cp-prev-next">
          {prevSection ? (
            <Link to={`/cp-guide/topics/${prevSection.slug}`} className="cp-btn cp-btn-secondary">
              <ArrowLeft size={15} />
              <span>{prevSection.code} · {prevSection.name}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextSection && (
            <Link to={`/cp-guide/topics/${nextSection.slug}`} className="cp-btn cp-btn-secondary">
              <span>{nextSection.code} · {nextSection.name}</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

