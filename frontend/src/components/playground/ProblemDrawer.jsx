import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, ExternalLink, X } from 'lucide-react';
import MarkdownSection from '../cpguide/MarkdownSection';
import { DifficultyBadge } from '../cpguide/StatusBadge';
import { wrapWithMainHarness } from '../../utils/cppHarness';

export default function ProblemDrawer({
  problemSummary,
  problemDetail,
  loading,
  onClose,
  onLoadSolution,
}) {
  if (!problemSummary) return null;

  const keySections = (problemDetail?.explanationSections || []).filter((s) =>
    ['C', 'D', 'E', 'G', 'H', 'I'].includes(s.key)
  );

  const hasDriver = Boolean(problemDetail?.driverMeta);
  const needsHarness = Boolean(!hasDriver && problemDetail?.code && !/\bint\s+main\s*\(/.test(problemDetail.code));

  return (
    <aside className="pg-problem-drawer">
      <div className="pg-drawer-header">
        <div>
          <div className="pg-drawer-badges">
            <span className="pg-picker-id">{problemSummary.id}</span>
            <DifficultyBadge difficulty={problemSummary.difficulty} />
            <span className="pg-drawer-pattern">{problemSummary.pattern}</span>
          </div>
          <h3 className="pg-drawer-title">{problemSummary.title}</h3>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} title="Close problem panel">
          <X size={16} />
        </button>
      </div>

      <div className="pg-drawer-actions">
        <button
          type="button"
          className="pg-drawer-btn pg-drawer-btn-primary"
          disabled={!problemDetail?.code}
          onClick={() =>
            onLoadSolution(
              needsHarness
                ? wrapWithMainHarness(problemDetail.code, problemSummary.title)
                : problemDetail.code
            )
          }
          title={
            hasDriver
              ? 'Loads clean C++17 Solution (auto-wrapped with test runner on Run)'
              : needsHarness
              ? 'Loads solution wrapped with an int main() driver'
              : 'Loads standalone C++17 solution'
          }
        >
          <Code2 size={14} />
          <span>{needsHarness ? 'Load with main() Harness' : 'Load C++17 Solution'}</span>
        </button>
        {hasDriver && problemDetail?.driverMeta?.starterCode && (
          <button
            type="button"
            className="pg-drawer-btn pg-drawer-btn-secondary"
            onClick={() => onLoadSolution(problemDetail.driverMeta.starterCode)}
            title="Reset editor to starter Solution signature"
          >
            <span>Starter</span>
          </button>
        )}
        <Link
          to={`/cp-guide/problems/${problemSummary.id}`}
          className="pg-drawer-btn pg-drawer-btn-secondary"
        >
          <span>Full Guide</span>
          <ExternalLink size={13} />
        </Link>
      </div>

      <div className="pg-drawer-body">
        {loading && <p className="pg-drawer-muted">Loading problem details...</p>}
        {!loading &&
          keySections.map((sec) => (
            <div key={sec.key} className="pg-drawer-section">
              <h4>{sec.key}. {sec.title}</h4>
              <MarkdownSection content={sec.content} />
            </div>
          ))}
      </div>
    </aside>
  );
}

