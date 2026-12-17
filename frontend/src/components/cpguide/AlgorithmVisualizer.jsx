import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';

function buildBinarySearchSteps(arr, target) {
  const steps = [];
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const val = arr[mid];
    if (val === target) {
      steps.push({ lo, hi, mid, found: mid, msg: `Found ${target} at index ${mid}!` });
      break;
    } else if (val < target) {
      steps.push({ lo, hi, mid, found: -1, msg: `arr[${mid}] = ${val} < ${target} → move lo = ${mid + 1}` });
      lo = mid + 1;
    } else {
      steps.push({ lo, hi, mid, found: -1, msg: `arr[${mid}] = ${val} > ${target} → move hi = ${mid - 1}` });
      hi = mid - 1;
    }
  }
  if (steps.length === 0 || steps[steps.length - 1].found === -1) {
    steps.push({ lo, hi, mid: -1, found: -1, msg: `${target} not found in array.` });
  }
  return steps;
}

function buildSlidingWindowSteps(arr, k) {
  const steps = [];
  let sum = 0;
  let best = -Infinity;
  for (let r = 0; r < arr.length; r++) {
    sum += arr[r];
    if (r >= k - 1) {
      const l = r - k + 1;
      best = Math.max(best, sum);
      steps.push({
        l,
        r,
        sum,
        best,
        msg: `Window [${l}..${r}] sum = ${sum} (best = ${best})`,
      });
      sum -= arr[l];
    }
  }
  return steps;
}

const BS_ARRAY = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
const SW_ARRAY = [4, 2, 1, 7, 8, 1, 2, 8, 1, 0];

export default function AlgorithmVisualizer() {
  const [mode, setMode] = useState('binary-search');
  const [target, setTarget] = useState(23);
  const [windowK, setWindowK] = useState(3);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps =
    mode === 'binary-search'
      ? buildBinarySearchSteps(BS_ARRAY, target)
      : buildSlidingWindowSteps(SW_ARRAY, windowK);

  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const current = steps[safeIdx] || {};

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => clearInterval(timer);
  }, [playing, steps.length]);

  const reset = (nextMode = mode) => {
    setPlaying(false);
    setStepIdx(0);
    if (nextMode !== mode) setMode(nextMode);
  };

  const activeArray = mode === 'binary-search' ? BS_ARRAY : SW_ARRAY;

  return (
    <div className="cp-card">
      <div className="cp-card-header-between" style={{ marginBottom: '0.85rem' }}>
        <div>
          <h2>Interactive Algorithm Visualizer</h2>
          <p className="cp-muted-text">Step through Binary Search and Sliding Window pointer states.</p>
        </div>
        <div className="cp-mini-tabs">
          <button
            type="button"
            className={`cp-mini-tab ${mode === 'binary-search' ? 'active' : ''}`}
            onClick={() => reset('binary-search')}
          >
            Binary Search
          </button>
          <button
            type="button"
            className={`cp-mini-tab ${mode === 'sliding-window' ? 'active' : ''}`}
            onClick={() => reset('sliding-window')}
          >
            Sliding Window
          </button>
        </div>
      </div>

      <div className="cp-viz-controls">
        {mode === 'binary-search' ? (
          <label className="cp-viz-param">
            <span>Target:</span>
            <select
              className="cp-filter-select"
              value={target}
              onChange={(e) => {
                setTarget(Number(e.target.value));
                setPlaying(false);
                setStepIdx(0);
              }}
            >
              {[2, 12, 23, 56, 91, 40].map((v) => (
                <option key={v} value={v}>
                  {v} {v === 40 ? '(missing)' : ''}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label className="cp-viz-param">
            <span>Window k:</span>
            <select
              className="cp-filter-select"
              value={windowK}
              onChange={(e) => {
                setWindowK(Number(e.target.value));
                setPlaying(false);
                setStepIdx(0);
              }}
            >
              {[2, 3, 4].map((k) => (
                <option key={k} value={k}>k = {k}</option>
              ))}
            </select>
          </label>
        )}

        <div className="cp-header-actions">
          <button
            type="button"
            className="cp-btn cp-btn-primary cp-btn-sm"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            className="cp-btn cp-btn-secondary cp-btn-sm"
            disabled={safeIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
          >
            <StepForward size={14} />
            <span>Step</span>
          </button>
          <button type="button" className="cp-btn cp-btn-secondary cp-btn-sm" onClick={() => reset()}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="cp-viz-array">
        {activeArray.map((val, idx) => {
          let cellCls = 'cp-viz-cell';
          let tag = '';
          if (mode === 'binary-search') {
            if (idx === current.found) {
              cellCls += ' found';
              tag = 'FOUND';
            } else if (idx === current.mid) {
              cellCls += ' mid';
              tag = 'mid';
            } else if (idx >= current.lo && idx <= current.hi) {
              cellCls += ' active-range';
            } else {
              cellCls += ' dimmed';
            }
            if (idx === current.lo && idx !== current.mid && idx !== current.found) tag = tag || 'lo';
            if (idx === current.hi && idx !== current.mid && idx !== current.found) tag = tag ? `${tag}/hi` : 'hi';
          } else {
            if (idx >= current.l && idx <= current.r) {
              cellCls += ' active-range';
              if (idx === current.l) tag = 'L';
              if (idx === current.r) tag = tag ? 'L/R' : 'R';
            }
          }

          return (
            <div key={idx} className={cellCls}>
              <span className="cp-viz-idx">{idx}</span>
              <span className="cp-viz-val">{val}</span>
              <span className="cp-viz-tag">{tag || '\u00A0'}</span>
            </div>
          );
        })}
      </div>

      <div className="cp-viz-status">
        <span>Step {safeIdx + 1} / {steps.length}:</span>
        <strong>{current.msg}</strong>
      </div>
    </div>
  );
}

