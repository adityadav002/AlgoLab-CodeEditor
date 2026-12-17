import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, ExternalLink, Play, Terminal } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import CodeBlock from './CodeBlock';
import MarkdownSection from './MarkdownSection';
import { BookmarkButton, DifficultyBadge, StatusSelect } from './StatusBadge';

export default function ProblemDetailView({ progressApi }) {
  const { problemId } = useParams();
  const [fetchState, setFetchState] = useState({ id: null, data: null, error: null });
  const [openSections, setOpenSections] = useState({
    C: true,
    D: true,
    E: true,
    G: true,
    H: false,
    I: false,
    J: false,
    K: false,
    B: false,
  });

  const {
    getProblemStatus,
    setProblemStatus,
    isBookmarked,
    toggleBookmark,
    recordProblemVisit,
  } = progressApi;

  const summaryIndex = dsaIndex.problems.findIndex((p) => p.id === problemId);
  const summary = dsaIndex.problems[summaryIndex];
  const prevProblem = summaryIndex > 0 ? dsaIndex.problems[summaryIndex - 1] : null;
  const nextProblem =
    summaryIndex >= 0 && summaryIndex < dsaIndex.problems.length - 1
      ? dsaIndex.problems[summaryIndex + 1]
      : null;

  const loading = Boolean(problemId) && fetchState.id !== problemId;
  const detail = fetchState.id === problemId ? fetchState.data : null;
  const error = fetchState.id === problemId ? fetchState.error : null;

  useEffect(() => {
    if (!problemId) return;
    let cancelled = false;

    fetch(`/dsa-problems/${problemId}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load problem ${problemId}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setFetchState({ id: problemId, data, error: null });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchState({ id: problemId, data: null, error: err.message });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [problemId]);

  useEffect(() => {
    if (summary) {
      recordProblemVisit(summary);
    }
  }, [summary, recordProblemVisit]);

  const relatedProblems = useMemo(() => {
    if (!summary) return [];
    return dsaIndex.problems
      .filter(
        (p) =>
          p.id !== summary.id &&
          (p.pattern === summary.pattern || p.sectionSlug === summary.sectionSlug)
      )
      .slice(0, 6);
  }, [summary]);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!summary) {
    return (
      <div className="cp-view-container">
        <div className="cp-card">
          <h2>Problem Not Found</h2>
          <p className="cp-muted-text" style={{ marginTop: '0.5rem' }}>
            No problem with ID &ldquo;{problemId}&rdquo; exists in the DSA_Problem collection.
          </p>
          <Link to="/cp-guide/problems" className="cp-btn cp-btn-secondary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
            Back to Problem Library
          </Link>
        </div>
      </div>
    );
  }

  // Filter out A (header metadata already shown) and F (C++ Solution shown in dedicated CodeBlock)
  const visibleExpSections = (detail?.explanationSections || []).filter(
    (s) => s.key !== 'A' && s.key !== 'F'
  );

  return (
    <div className="cp-view-container">
      <div className="cp-breadcrumb-bar">
        <Link to="/cp-guide/problems" className="cp-link-accent">
          ← Problem Library
        </Link>
        <span>/</span>
        <Link to={`/cp-guide/topics/${summary.sectionSlug}`} className="cp-link-accent">
          {summary.section}
        </Link>
      </div>

      {/* Problem Header Card */}
      <div className="cp-card">
        <div className="cp-prob-header-top">
          <div>
            <div className="cp-inline-meta" style={{ marginBottom: '0.5rem' }}>
              <span className="cp-prob-id-lg">{summary.id}</span>
              <DifficultyBadge difficulty={summary.difficulty} />
              <span className="cp-pattern-chip">{summary.pattern}</span>
              <span className="cp-platform-chip">{summary.platform}</span>
            </div>
            <h1 className="cp-page-title">{summary.title}</h1>
          </div>

          <div className="cp-header-actions">
            <StatusSelect
              value={getProblemStatus(summary.id)}
              onChange={(val) => setProblemStatus(summary.id, val)}
            />
            <BookmarkButton
              active={isBookmarked('problems', summary.id)}
              onClick={() => toggleBookmark('problems', summary.id)}
              label="Bookmark problem"
            />
            <Link
              to={`/playground?problem=${summary.id}`}
              className="cp-btn cp-btn-primary cp-btn-sm"
            >
              <Terminal size={14} />
              <span>Solve in Playground</span>
            </Link>
            <Link
              to={`/playground?problem=${summary.id}&loadSolution=1`}
              className="cp-btn cp-btn-secondary cp-btn-sm"
            >
              <Play size={14} />
              <span>Run Solution</span>
            </Link>
            {summary.problemUrl && (
              <a
                href={summary.problemUrl}
                target="_blank"
                rel="noreferrer"
                className="cp-btn cp-btn-secondary cp-btn-sm"
              >
                <span>Original Problem</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        <div className="cp-complexity-pills" style={{ marginTop: '1rem' }}>
          <div className="cp-cx-pill">
            <span className="cp-cx-label">Time</span>
            <code>{summary.timeComplexity || 'Not specified'}</code>
          </div>
          <div className="cp-cx-pill">
            <span className="cp-cx-label">Space</span>
            <code>{summary.spaceComplexity || 'Not specified'}</code>
          </div>
          <div className="cp-cx-pill">
            <span className="cp-cx-label">Verification</span>
            <span>{summary.verificationStatus}</span>
          </div>
        </div>
      </div>

      {loading && (
        <div className="cp-card">
          <p className="cp-muted-text">Loading problem explanation and C++17 solution...</p>
        </div>
      )}

      {error && (
        <div className="cp-card">
          <p style={{ color: 'var(--status-error)' }}>{error}</p>
        </div>
      )}

      {!loading && !error && detail && (
        <div className="cp-prob-detail-grid">
          {/* Left: Structured Explanation Sections */}
          <div className="cp-prob-explanations">
            {visibleExpSections.map((sec) => {
              const isOpen = openSections[sec.key] ?? true;
              return (
                <div key={sec.key} className="cp-accordion-card">
                  <button
                    type="button"
                    className="cp-accordion-header"
                    onClick={() => toggleSection(sec.key)}
                  >
                    <span className="cp-accordion-title">
                      {sec.key}. {sec.title}
                    </span>
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>
                  {isOpen && (
                    <div className="cp-accordion-body">
                      <MarkdownSection content={sec.content} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: C++17 Solution */}
          <div className="cp-prob-solution">
            <div className="cp-card">
              <div className="cp-card-header-between" style={{ marginBottom: '0.75rem' }}>
                <h2>Optimal C++17 Solution</h2>
                <span className="cp-muted-text">
                  {summary.compiled ? 'Compiled (C++17)' : 'Source'}
                </span>
              </div>
              <CodeBlock
                code={detail.code}
                language={detail.standard || 'C++17'}
                title={`${detail.id} · solution.cpp`}
              />
            </div>

            {relatedProblems.length > 0 && (
              <div className="cp-card" style={{ marginTop: '1rem' }}>
                <h2 style={{ marginBottom: '0.75rem' }}>Related Problems</h2>
                <div className="cp-compact-list">
                  {relatedProblems.map((rp) => (
                    <div key={rp.id} className="cp-compact-row">
                      <Link to={`/cp-guide/problems/${rp.id}`} className="cp-compact-link">
                        <span className="cp-prob-id">{rp.id}</span> {rp.title}
                      </Link>
                      <DifficultyBadge difficulty={rp.difficulty} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="cp-prev-next">
        {prevProblem ? (
          <Link to={`/cp-guide/problems/${prevProblem.id}`} className="cp-btn cp-btn-secondary">
            <ArrowLeft size={15} />
            <span>{prevProblem.id} · {prevProblem.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextProblem && (
          <Link to={`/cp-guide/problems/${nextProblem.id}`} className="cp-btn cp-btn-secondary">
            <span>{nextProblem.id} · {nextProblem.title}</span>
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}

