import React from 'react';
import { Bookmark } from 'lucide-react';
import { PROBLEM_STATUSES } from '../../hooks/useDsaProgress';
import './CpShared.css';

export function DifficultyBadge({ difficulty }) {
  const norm = (difficulty || 'n/a').toLowerCase();
  const cls =
    norm === 'easy'
      ? 'cp-diff-easy'
      : norm === 'medium'
      ? 'cp-diff-medium'
      : norm === 'hard'
      ? 'cp-diff-hard'
      : 'cp-diff-na';

  return <span className={`cp-diff-badge ${cls}`}>{difficulty || 'n/a'}</span>;
}

export function StatusSelect({ value, onChange, compact = false }) {
  const current = PROBLEM_STATUSES[value] || PROBLEM_STATUSES.not_started;
  return (
    <select
      className={`cp-status-select ${compact ? 'compact' : ''}`}
      value={value || 'not_started'}
      onChange={(e) => onChange(e.target.value)}
      style={{ borderColor: current.color, color: current.color }}
      aria-label="Problem completion status"
    >
      {Object.entries(PROBLEM_STATUSES).map(([key, meta]) => (
        <option key={key} value={key} style={{ background: '#17171C', color: '#FFFFFF' }}>
          {meta.label}
        </option>
      ))}
    </select>
  );
}

export function BookmarkButton({ active, onClick, label = 'Bookmark' }) {
  return (
    <button
      type="button"
      className={`cp-bookmark-btn ${active ? 'active' : ''}`}
      onClick={onClick}
      aria-label={label}
      title={active ? 'Remove bookmark' : 'Add bookmark'}
    >
      <Bookmark size={15} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

