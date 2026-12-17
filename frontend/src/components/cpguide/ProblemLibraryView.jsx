import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import { PROBLEM_STATUSES } from '../../hooks/useDsaProgress';
import { BookmarkButton, DifficultyBadge, StatusSelect } from './StatusBadge';

const PAGE_SIZE = 50;

export default function ProblemLibraryView({ progressApi }) {
  const { getProblemStatus, setProblemStatus, isBookmarked, toggleBookmark } = progressApi;

  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [patternFilter, setPatternFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dsaIndex.problems.filter((p) => {
      if (topicFilter !== 'all' && p.sectionSlug !== topicFilter) return false;
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      if (patternFilter !== 'all' && p.pattern !== patternFilter) return false;
      if (statusFilter !== 'all' && getProblemStatus(p.id) !== statusFilter) return false;
      if (bookmarkedOnly && !isBookmarked('problems', p.id)) return false;

      if (q) {
        const hay = `${p.id} ${p.title} ${p.pattern} ${p.section} ${p.optimalApproach} ${p.whatYouLearn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, topicFilter, difficultyFilter, patternFilter, statusFilter, bookmarkedOnly, getProblemStatus, isBookmarked]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setQuery('');
    setTopicFilter('all');
    setDifficultyFilter('all');
    setPatternFilter('all');
    setStatusFilter('all');
    setBookmarkedOnly(false);
    setPage(1);
  };

  return (
    <div className="cp-view-container">
      <div className="cp-page-header">
        <div>
          <h1 className="cp-page-title">Problem Library</h1>
          <p className="cp-page-subtitle">
            Showing {filtered.length} of {dsaIndex.totalProblems} problems from DSA_Problem with C++17 solutions &amp; explanations.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="cp-card cp-filters-card">
        <div className="cp-search-row">
          <div className="cp-search-input-wrap">
            <Search size={16} className="cp-search-icon" />
            <input
              type="text"
              className="cp-search-input"
              placeholder="Search by ID (e.g. A01), title, pattern, or approach..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <button type="button" className="cp-btn cp-btn-secondary" onClick={resetFilters}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>

        <div className="cp-filter-controls">
          <select
            className="cp-filter-select"
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by topic"
          >
            <option value="all">All Topics (16)</option>
            {dsaIndex.sections.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.fullName} ({s.total})
              </option>
            ))}
          </select>

          <select
            className="cp-filter-select"
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by difficulty"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
            <option value="n/a">n/a</option>
          </select>

          <select
            className="cp-filter-select"
            value={patternFilter}
            onChange={(e) => {
              setPatternFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by pattern"
          >
            <option value="all">All Patterns ({dsaIndex.patterns.length})</option>
            {dsaIndex.patterns.map((pt) => (
              <option key={pt.name} value={pt.name}>
                {pt.name} ({pt.count})
              </option>
            ))}
          </select>

          <select
            className="cp-filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            {Object.entries(PROBLEM_STATUSES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <label className="cp-checkbox-chip">
            <input
              type="checkbox"
              checked={bookmarkedOnly}
              onChange={(e) => {
                setBookmarkedOnly(e.target.checked);
                setPage(1);
              }}
            />
            <span>Bookmarked only</span>
          </label>
        </div>
      </div>

      {/* Results Table */}
      <div className="cp-card">
        {visible.length === 0 ? (
          <div className="cp-empty-state">
            <p>No problems match your current search and filter criteria.</p>
            <button type="button" className="cp-btn cp-btn-secondary" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="cp-table-wrap">
            <table className="cp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Problem</th>
                  <th>Topic</th>
                  <th>Pattern</th>
                  <th>Difficulty</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr key={p.id}>
                    <td className="cp-prob-id">{p.id}</td>
                    <td>
                      <Link to={`/cp-guide/problems/${p.id}`} className="cp-table-link">
                        {p.title}
                      </Link>
                    </td>
                    <td>
                      <Link to={`/cp-guide/topics/${p.sectionSlug}`} className="cp-muted-link">
                        {p.sectionCode} · {p.sectionName}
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
        )}

        {totalPages > 1 && (
          <div className="cp-pagination">
            <button
              type="button"
              className="cp-btn cp-btn-secondary cp-btn-sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <span className="cp-muted-text">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              className="cp-btn cp-btn-secondary cp-btn-sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

