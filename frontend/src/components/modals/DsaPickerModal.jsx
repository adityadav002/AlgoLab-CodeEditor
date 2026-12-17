import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import { DifficultyBadge } from '../cpguide/StatusBadge';

export default function DsaPickerModal({ isOpen, onClose, onSelect, getProblemStatus }) {
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dsaIndex.problems
      .filter((p) => {
        if (topicFilter !== 'all' && p.sectionSlug !== topicFilter) return false;
        if (!q) return true;
        return `${p.id} ${p.title} ${p.pattern} ${p.section}`.toLowerCase().includes(q);
      })
      .slice(0, 40);
  }, [query, topicFilter]);

  if (!isOpen) return null;

  return (
    <div className="pg-modal-overlay" onClick={onClose}>
      <div className="pg-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="pg-modal-header">
          <div>
            <h3>Select a DSA Problem ({dsaIndex.totalProblems})</h3>
            <p className="pg-modal-sub">Load any problem from the CP Guide directly into the Playground.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="pg-modal-filters">
          <div className="pg-search-wrap">
            <Search size={15} className="pg-search-icon" />
            <input
              type="text"
              className="pg-search-input"
              placeholder="Search by ID (e.g. A04), title, or pattern..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <select
            className="lang-select"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
          >
            <option value="all">All Topics</option>
            {dsaIndex.sections.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.code} · {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="pg-picker-list">
          {filtered.length === 0 ? (
            <div className="pg-picker-empty">No matching problems found.</div>
          ) : (
            filtered.map((p) => {
              const status = getProblemStatus(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className="pg-picker-item"
                  onClick={() => {
                    onSelect(p);
                    onClose();
                  }}
                >
                  <div className="pg-picker-item-left">
                    <span className="pg-picker-id">{p.id}</span>
                    <span className="pg-picker-title">{p.title}</span>
                  </div>
                  <div className="pg-picker-item-right">
                    <span className="pg-picker-pattern">{p.pattern}</span>
                    <DifficultyBadge difficulty={p.difficulty} />
                    {status !== 'not_started' && (
                      <span className={`pg-picker-status pg-st-${status}`}>
                        {status.replace('_', ' ')}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

