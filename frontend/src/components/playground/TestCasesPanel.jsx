import React from 'react';
import { Plus, X } from 'lucide-react';

export default function TestCasesPanel({
  params,
  testCases,
  activeIdx,
  setActiveIdx,
  onChangeValue,
  onAddCase,
  onRemoveCase,
}) {
  const activeCase = testCases[activeIdx] || testCases[0];

  return (
    <div className="pg-tc-container">
      <div className="pg-tc-tabs">
        {testCases.map((tc, idx) => (
          <div
            key={idx}
            className={`pg-tc-tab ${idx === activeIdx ? 'active' : ''}`}
          >
            <button
              type="button"
              className="pg-tc-tab-btn"
              onClick={() => setActiveIdx(idx)}
            >
              {tc.name || `Case ${idx + 1}`}
            </button>
            {testCases.length > 1 && (
              <button
                type="button"
                className="pg-tc-close"
                onClick={() => onRemoveCase(idx)}
                title="Remove test case"
                aria-label={`Remove Case ${idx + 1}`}
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          className="pg-tc-add"
          onClick={onAddCase}
          title="Add custom test case"
          aria-label="Add test case"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="pg-tc-body">
        {activeCase &&
          params.map((param, pIdx) => (
            <div key={param.name} className="pg-tc-field">
              <label className="pg-tc-label">
                <span>{param.name}</span>
                <span className="pg-tc-type">{param.type}</span>
              </label>
              <input
                type="text"
                className="pg-tc-input"
                value={activeCase.values[pIdx] ?? ''}
                onChange={(e) => onChangeValue(activeIdx, pIdx, e.target.value)}
                placeholder={`Enter ${param.name} (${param.type})`}
              />
            </div>
          ))}
      </div>
    </div>
  );
}

