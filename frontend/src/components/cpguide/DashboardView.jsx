import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock, Compass, Layers } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import { PATTERNS_GUIDE } from '../../data/patternsContent';
import { ALGORITHM_GROUPS } from '../../data/algorithmsReference';
import { DifficultyBadge, StatusSelect } from './StatusBadge';

export default function DashboardView({ progressApi }) {
  const { progress, getProblemStatus, setProblemStatus, isTopicCompleted } = progressApi;
  const [bookmarkTab, setBookmarkTab] = useState('problems');

  const stats = useMemo(() => {
    let solved = 0;
    let attempted = 0;
    let review = 0;
    for (const p of dsaIndex.problems) {
      const st = getProblemStatus(p.id);
      if (st === 'solved') solved++;
      else if (st === 'attempted') attempted++;
      else if (st === 'review_needed') review++;
    }
    const total = dsaIndex.totalProblems;
    const remaining = total - solved;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
    const topicsDone = dsaIndex.sections.filter((s) => isTopicCompleted(s.slug)).length;
    return { total, solved, attempted, review, remaining, pct, topicsDone };
  }, [getProblemStatus, isTopicCompleted]);

  const problemMap = useMemo(() => {
    const map = new Map();
    for (const p of dsaIndex.problems) map.set(p.id, p);
    return map;
  }, []);

  const sectionMap = useMemo(() => {
    const map = new Map();
    for (const s of dsaIndex.sections) map.set(s.slug, s);
    return map;
  }, []);

  const recommendedProblem = useMemo(() => {
    return (
      dsaIndex.problems.find((p) => getProblemStatus(p.id) === 'review_needed') ||
      dsaIndex.problems.find((p) => getProblemStatus(p.id) === 'attempted') ||
      dsaIndex.problems.find((p) => getProblemStatus(p.id) === 'not_started' && p.difficulty === 'Easy') ||
      dsaIndex.problems.find((p) => getProblemStatus(p.id) === 'not_started') ||
      dsaIndex.problems[0]
    );
  }, [getProblemStatus]);

  const recentList = (progress.recentProblems || [])
    .map((id) => problemMap.get(id))
    .filter(Boolean);

  const bookmarkedProblems = (progress.bookmarks?.problems || [])
    .map((id) => problemMap.get(id))
    .filter(Boolean);
  const bookmarkedTopics = (progress.bookmarks?.topics || [])
    .map((slug) => sectionMap.get(slug))
    .filter(Boolean);
  const bookmarkedPatterns = (progress.bookmarks?.patterns || [])
    .map((id) => PATTERNS_GUIDE.find((pt) => pt.id === id))
    .filter(Boolean);
  const bookmarkedAlgos = (progress.bookmarks?.algorithms || [])
    .map((id) => ALGORITHM_GROUPS.find((ag) => ag.id === id))
    .filter(Boolean);

  return (
    <div className="cp-view-container">
      <div className="cp-page-header">
        <div>
          <h1 className="cp-page-title">DSA &amp; Competitive Programming Guide</h1>
          <p className="cp-page-subtitle">
            {dsaIndex.totalProblems} curated problems with C++17 solutions, explanations, complexity analysis, and pattern guides.
          </p>
        </div>
        <div className="cp-header-actions">
          <Link to="/cp-guide/roadmap" className="cp-btn cp-btn-secondary">
            <Compass size={16} />
            <span>Learning Roadmap</span>
          </Link>
          <Link to="/cp-guide/problems" className="cp-btn cp-btn-primary">
            <Layers size={16} />
            <span>Browse Problems</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="cp-stats-grid">
        <div className="cp-stat-card">
          <span className="cp-stat-label">Overall Completion</span>
          <div className="cp-stat-value">{stats.pct}%</div>
          <div className="cp-progress-track">
            <div className="cp-progress-fill" style={{ width: `${stats.pct}%` }} />
          </div>
          <span className="cp-stat-meta">{stats.solved} of {stats.total} solved</span>
        </div>
        <div className="cp-stat-card">
          <span className="cp-stat-label">Problems Remaining</span>
          <div className="cp-stat-value">{stats.remaining}</div>
          <span className="cp-stat-meta">
            {stats.attempted} attempted · {stats.review} review needed
          </span>
        </div>
        <div className="cp-stat-card">
          <span className="cp-stat-label">Topics Completed</span>
          <div className="cp-stat-value">{stats.topicsDone} / {dsaIndex.sections.length}</div>
          <span className="cp-stat-meta">16 structured sections (A–P)</span>
        </div>
        <div className="cp-stat-card">
          <span className="cp-stat-label">Bookmarks</span>
          <div className="cp-stat-value">
            {bookmarkedProblems.length + bookmarkedTopics.length + bookmarkedPatterns.length + bookmarkedAlgos.length}
          </div>
          <span className="cp-stat-meta">Saved problems, topics &amp; references</span>
        </div>
      </div>

      {/* Resume + Recommended */}
      <div className="cp-two-col">
        <div className="cp-card">
          <div className="cp-card-header">
            <Clock size={18} color="var(--accent-primary)" />
            <h2>Resume Where You Left Off</h2>
          </div>
          {progress.lastVisited ? (
            <div className="cp-resume-box">
              <div className="cp-resume-title">{progress.lastVisited.title}</div>
              <Link to={progress.lastVisited.path} className="cp-btn cp-btn-primary cp-btn-sm">
                <span>Continue</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <p className="cp-muted-text">
              You haven&apos;t opened a topic or problem yet. Start with the Learning Roadmap or pick a problem below.
            </p>
          )}
        </div>

        <div className="cp-card">
          <div className="cp-card-header">
            <CheckCircle2 size={18} color="var(--status-success)" />
            <h2>Recommended Next Problem</h2>
          </div>
          {recommendedProblem && (
            <div className="cp-resume-box">
              <div>
                <div className="cp-resume-title">
                  {recommendedProblem.id} · {recommendedProblem.title}
                </div>
                <div className="cp-inline-meta">
                  <DifficultyBadge difficulty={recommendedProblem.difficulty} />
                  <span>{recommendedProblem.section}</span>
                </div>
              </div>
              <Link
                to={`/cp-guide/problems/${recommendedProblem.id}`}
                className="cp-btn cp-btn-secondary cp-btn-sm"
              >
                <span>Study</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Topic-Wise Progress */}
      <div className="cp-card">
        <div className="cp-card-header-between">
          <h2>Topic-Wise Progress</h2>
          <Link to="/cp-guide/topics" className="cp-link-accent">View all topics →</Link>
        </div>
        <div className="cp-topic-progress-grid">
          {dsaIndex.sections.map((sec) => {
            const secProblems = dsaIndex.problems.filter((p) => p.sectionSlug === sec.slug);
            const secSolved = secProblems.filter((p) => getProblemStatus(p.id) === 'solved').length;
            const secPct = sec.total > 0 ? Math.round((secSolved / sec.total) * 100) : 0;
            const done = isTopicCompleted(sec.slug);

            return (
              <Link key={sec.slug} to={`/cp-guide/topics/${sec.slug}`} className="cp-topic-prog-item">
                <div className="cp-topic-prog-top">
                  <span className="cp-topic-prog-name">
                    <span className="cp-topic-code">{sec.code}</span> {sec.name}
                  </span>
                  <span className="cp-topic-prog-count">
                    {done && <CheckCircle2 size={14} color="var(--status-success)" />}
                    {secSolved}/{sec.total}
                  </span>
                </div>
                <div className="cp-progress-track">
                  <div className="cp-progress-fill" style={{ width: `${secPct}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent & Bookmarks */}
      <div className="cp-two-col">
        <div className="cp-card">
          <div className="cp-card-header">
            <Clock size={18} color="var(--text-secondary)" />
            <h2>Recently Studied Problems</h2>
          </div>
          {recentList.length === 0 ? (
            <p className="cp-muted-text">No recently studied problems yet.</p>
          ) : (
            <div className="cp-compact-list">
              {recentList.map((p) => (
                <div key={p.id} className="cp-compact-row">
                  <Link to={`/cp-guide/problems/${p.id}`} className="cp-compact-link">
                    <span className="cp-prob-id">{p.id}</span> {p.title}
                  </Link>
                  <div className="cp-compact-right">
                    <DifficultyBadge difficulty={p.difficulty} />
                    <StatusSelect
                      compact
                      value={getProblemStatus(p.id)}
                      onChange={(val) => setProblemStatus(p.id, val)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cp-card">
          <div className="cp-card-header-between">
            <div className="cp-card-header" style={{ marginBottom: 0 }}>
              <Bookmark size={18} color="var(--accent-primary)" />
              <h2>Bookmarks</h2>
            </div>
            <div className="cp-mini-tabs">
              {[
                ['problems', `Problems (${bookmarkedProblems.length})`],
                ['topics', `Topics (${bookmarkedTopics.length})`],
                ['patterns', `Patterns (${bookmarkedPatterns.length})`],
                ['algorithms', `Algos (${bookmarkedAlgos.length})`],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`cp-mini-tab ${bookmarkTab === key ? 'active' : ''}`}
                  onClick={() => setBookmarkTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="cp-compact-list" style={{ marginTop: '0.85rem' }}>
            {bookmarkTab === 'problems' &&
              (bookmarkedProblems.length === 0 ? (
                <p className="cp-muted-text">No bookmarked problems yet.</p>
              ) : (
                bookmarkedProblems.map((p) => (
                  <div key={p.id} className="cp-compact-row">
                    <Link to={`/cp-guide/problems/${p.id}`} className="cp-compact-link">
                      <span className="cp-prob-id">{p.id}</span> {p.title}
                    </Link>
                    <DifficultyBadge difficulty={p.difficulty} />
                  </div>
                ))
              ))}

            {bookmarkTab === 'topics' &&
              (bookmarkedTopics.length === 0 ? (
                <p className="cp-muted-text">No bookmarked topics yet.</p>
              ) : (
                bookmarkedTopics.map((s) => (
                  <div key={s.slug} className="cp-compact-row">
                    <Link to={`/cp-guide/topics/${s.slug}`} className="cp-compact-link">
                      {s.fullName}
                    </Link>
                    <span className="cp-muted-text">{s.total} problems</span>
                  </div>
                ))
              ))}

            {bookmarkTab === 'patterns' &&
              (bookmarkedPatterns.length === 0 ? (
                <p className="cp-muted-text">No bookmarked patterns yet.</p>
              ) : (
                bookmarkedPatterns.map((pt) => (
                  <div key={pt.id} className="cp-compact-row">
                    <Link to="/cp-guide/patterns" className="cp-compact-link">
                      {pt.title}
                    </Link>
                  </div>
                ))
              ))}

            {bookmarkTab === 'algorithms' &&
              (bookmarkedAlgos.length === 0 ? (
                <p className="cp-muted-text">No bookmarked algorithm references yet.</p>
              ) : (
                bookmarkedAlgos.map((ag) => (
                  <div key={ag.id} className="cp-compact-row">
                    <Link to="/cp-guide/algorithms" className="cp-compact-link">
                      {ag.title}
                    </Link>
                  </div>
                ))
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

