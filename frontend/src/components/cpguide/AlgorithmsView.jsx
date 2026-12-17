import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ALGORITHM_GROUPS } from '../../data/algorithmsReference';
import AlgorithmVisualizer from './AlgorithmVisualizer';
import { BookmarkButton } from './StatusBadge';

export default function AlgorithmsView({ progressApi }) {
  const { isBookmarked, toggleBookmark } = progressApi;
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredGroups = ALGORITHM_GROUPS.filter((group) => {
    if (!q) return true;
    const inTitle = `${group.title} ${group.description}`.toLowerCase().includes(q);
    const inRows = group.rows.some((row) => row.join(' ').toLowerCase().includes(q));
    return inTitle || inRows;
  });

  return (
    <div className="cp-view-container">
      <div className="cp-page-header">
        <div>
          <h1 className="cp-page-title">Algorithm &amp; Complexity Quick Reference</h1>
          <p className="cp-page-subtitle">
            Verified time, auxiliary space, and practical C++ STL guarantees for fast lookup during practice.
          </p>
        </div>
        <div className="cp-search-input-wrap" style={{ maxWidth: '320px' }}>
          <Search size={16} className="cp-search-icon" />
          <input
            type="text"
            className="cp-search-input"
            placeholder="Filter algorithms or structures..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <AlgorithmVisualizer />

      <div className="cp-algo-groups">
        {filteredGroups.map((group) => (
          <div key={group.id} className="cp-card">
            <div className="cp-card-header-between" style={{ marginBottom: '0.5rem' }}>
              <h2>{group.title}</h2>
              <BookmarkButton
                active={isBookmarked('algorithms', group.id)}
                onClick={() => toggleBookmark('algorithms', group.id)}
                label={`Bookmark ${group.title}`}
              />
            </div>
            <p className="cp-muted-text" style={{ marginBottom: '1rem' }}>
              {group.description}
            </p>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    {group.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={
                            cIdx === 0 ? 'cp-table-strong' : cell.startsWith('O(') ? 'cp-mono-cell' : ''
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

