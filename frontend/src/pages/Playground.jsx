import React, { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Upload, Download, Play, Settings, FileCode2, SaveAll, CodeSquare, BookOpen, PanelLeftOpen, X, ExternalLink, Bot } from "lucide-react";
import API from "../api";
import CodeEditor from "../components/editor/CodeEditor";
import InputBox from "../components/input/InputBox";
import OutputPanel from "../components/output/OutputPanel";
import SnippetsModal from "../components/modals/SnippetsModal";
import SettingsModal from "../components/modals/SettingsModal";
import DsaPickerModal from "../components/modals/DsaPickerModal";
import ProblemDrawer from "../components/playground/ProblemDrawer";
import TestCasesPanel from "../components/playground/TestCasesPanel";
import { buildLeetCodeSubmission, serializeTestCasesToStdin, wrapWithMainHarness } from "../utils/cppHarness";
import DsaBot from "../components/AI/DsaBot";
import { DifficultyBadge, StatusSelect } from "../components/cpguide/StatusBadge";
import dsaIndex from "../data/dsaIndex.json";
import { useDsaProgress } from "../hooks/useDsaProgress";
import { LANGUAGE_CONFIG } from "../utils/languageConfig";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import "./Playground.css";

export default function Playground() {
  const [lang, setLang] = useLocalStorage("algo_lang", "cpp");
  const [code, setCode] = useLocalStorage("algo_code", LANGUAGE_CONFIG["cpp"].defaultTemplate);
  const [input, setInput] = useLocalStorage("algo_input", "");
  
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [execInfo, setExecInfo] = useState(null);
  
  const [status, setStatus] = useState("Ready"); // Ready, Preparing, Running, Success, Failed
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const [snippetsOpen, setSnippetsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [drawerWidth, setDrawerWidth] = useLocalStorage("algo_pg_drawer_width", 380);
  const [ioWidthPct, setIoWidthPct] = useLocalStorage("algo_pg_io_width_pct", 38);
  const [inputHeightPct, setInputHeightPct] = useLocalStorage("algo_pg_input_height_pct", 45);
  const [isDragging, setIsDragging] = useState(false);
  const workspaceRef = useRef(null);
  const ioPanelRef = useRef(null);
  const pollTimerRef = useRef(null);
  const eventSourceRef = useRef(null);
  const setLangRef = useRef(setLang);
  const setCodeRef = useRef(setCode);

  useEffect(() => {
    setLangRef.current = setLang;
    setCodeRef.current = setCode;
  });

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
      if (eventSourceRef.current) eventSourceRef.current.close();
    };
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeProblemId = searchParams.get("problem");
  const shouldLoadSolution = searchParams.get("loadSolution") === "1";

  const [testCases, setTestCases] = useState([]);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [useRawStdin, setUseRawStdin] = useState(false);

  const { getProblemStatus, setProblemStatus, recordProblemVisit } = useDsaProgress();
  const [problemFetch, setProblemFetch] = useState({ id: null, data: null });

  const activeProblemSummary = activeProblemId
    ? dsaIndex.problems.find((p) => p.id === activeProblemId) || null
    : null;
  const problemLoading = Boolean(activeProblemId) && problemFetch.id !== activeProblemId;
  const activeProblemDetail = problemFetch.id === activeProblemId ? problemFetch.data : null;

  useEffect(() => {
    if (!activeProblemId) return;
    let cancelled = false;
    fetch(`/dsa-problems/${activeProblemId}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setProblemFetch({ id: activeProblemId, data });
        if (data.driverMeta && Array.isArray(data.sampleCases)) {
          setTestCases(data.sampleCases);
          setActiveCaseIdx(0);
          setUseRawStdin(false);
        } else {
          setTestCases([]);
        }

        if (shouldLoadSolution && data.code) {
          setLangRef.current("cpp");
          setCodeRef.current(
            data.driverMeta || /\bint\s+main\s*\(/.test(data.code)
              ? data.code
              : wrapWithMainHarness(data.code, data.title)
          );
        } else if (data.driverMeta?.starterCode) {
          setLangRef.current("cpp");
          setCodeRef.current(data.driverMeta.starterCode);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeProblemId, shouldLoadSolution]);

  useEffect(() => {
    if (activeProblemSummary) {
      recordProblemVisit(activeProblemSummary);
    }
  }, [activeProblemSummary, recordProblemVisit]);

  const handleSelectProblem = (problem) => {
    setSearchParams({ problem: problem.id });
    setDrawerOpen(true);
  };

  const handleClearProblem = () => {
    setSearchParams({});
    setDrawerOpen(false);
    setTestCases([]);
  };

  const handleChangeTestCaseValue = (caseIdx, paramIdx, value) => {
    setTestCases((prev) =>
      prev.map((tc, i) => {
        if (i !== caseIdx) return tc;
        const nextVals = [...tc.values];
        nextVals[paramIdx] = value;
        return { ...tc, values: nextVals };
      })
    );
  };

  const handleAddTestCase = () => {
    setTestCases((prev) => {
      const base = prev[prev.length - 1]?.values || [];
      const next = [...prev, { name: `Case ${prev.length + 1}`, values: [...base] }];
      setActiveCaseIdx(next.length - 1);
      return next;
    });
  };

  const handleRemoveTestCase = (idx) => {
    setTestCases((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((_, i) => i !== idx).map((tc, i) => ({ ...tc, name: `Case ${i + 1}` }));
      setActiveCaseIdx((cur) => Math.min(cur, next.length - 1));
      return next;
    });
  };

  const handleLoadSolutionCode = (solutionCode) => {
    if (!solutionCode) return;
    setLang("cpp");
    setCode(solutionCode);
  };

  const startDrag = (type) => (e) => {
    e.preventDefault();
    setIsDragging(true);

    const onMouseMove = (moveEvent) => {
      if (type === "drawer" && workspaceRef.current) {
        const rect = workspaceRef.current.getBoundingClientRect();
        const nextWidth = Math.min(Math.max(moveEvent.clientX - rect.left, 240), Math.min(680, rect.width * 0.55));
        setDrawerWidth(Math.round(nextWidth));
      } else if (type === "io" && workspaceRef.current) {
        const rect = workspaceRef.current.getBoundingClientRect();
        const pct = ((rect.right - moveEvent.clientX) / rect.width) * 100;
        setIoWidthPct(Math.round(Math.min(Math.max(pct, 20), 65) * 10) / 10);
      } else if (type === "io-vertical" && ioPanelRef.current) {
        const rect = ioPanelRef.current.getBoundingClientRect();
        const pct = ((moveEvent.clientY - rect.top) / rect.height) * 100;
        setInputHeightPct(Math.round(Math.min(Math.max(pct, 20), 80) * 10) / 10);
      }
    };

    const onMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const [customTemplates, setCustomTemplates] = useLocalStorage("algo_custom_templates", {});
  const [editorSettings, setEditorSettings] = useLocalStorage("algo_settings", {
    fontSize: 14,
    wordWrap: "on",
    minimap: false,
    tabSize: 4,
  });

  // Handle language switch
  const handleLangChange = (newLang) => {
    if (code && code !== LANGUAGE_CONFIG[lang].defaultTemplate && code !== customTemplates[lang]) {
      if (!window.confirm("You have modified code. Switching language will reset it. Continue?")) {
        return;
      }
    }
    setLang(newLang);
    setCode(customTemplates[newLang] || LANGUAGE_CONFIG[newLang].defaultTemplate);
  };

  const handleSaveTemplate = () => {
    if (window.confirm(`Save current code as custom template for ${LANGUAGE_CONFIG[lang].name}?`)) {
      setCustomTemplates({ ...customTemplates, [lang]: code });
      alert("Template saved!");
    }
  };

  const handleResetTemplate = () => {
    if (window.confirm("Reset to default template?")) {
      const newTemplates = { ...customTemplates };
      delete newTemplates[lang];
      setCustomTemplates(newTemplates);
      setCode(LANGUAGE_CONFIG[lang].defaultTemplate);
    }
  };

  const handleInsertSnippet = (snippetCode) => {
    setCode(prev => prev + '\n' + snippetCode);
    setSnippetsOpen(false);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `main${LANGUAGE_CONFIG[lang].extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ext = "." + file.name.split('.').pop();
    const matchedLang = Object.values(LANGUAGE_CONFIG).find(c => c.extension === ext);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (matchedLang) setLang(matchedLang.id);
      setCode(event.target.result);
    };
    reader.readAsText(file);
    e.target.value = null; // reset
  };

  const runCode = async () => {
    setLoading(true);
    setStatus("Preparing Container...");
    setResult(null);
    setError(null);
    setExecInfo(null);

    const startTime = Date.now();

    try {
      const isLeetCodeMode =
        lang === "cpp" &&
        Boolean(activeProblemDetail?.driverMeta) &&
        !useRawStdin &&
        !/\bint\s+main\s*\(/.test(code);

      const submissionCode = isLeetCodeMode
        ? buildLeetCodeSubmission(code, activeProblemDetail.driverMeta)
        : code;
      const submissionInput = isLeetCodeMode
        ? serializeTestCasesToStdin(testCases)
        : input;

      const job = await API.post("/run", {
        code: submissionCode,
        lang,
        input: submissionInput,
      });
      const jobId = job.data.jobId;
      
      setStatus("Running...");

      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      const handleCompletion = (payload) => {
        const runTime = Date.now() - startTime;
        if (payload.state === "completed") {
          const hasErr = Boolean(payload.result?.error);
          const finalStatus = hasErr ? "Failed" : "Success";
          setResult(payload.result?.stdout ?? "");
          setError(payload.result?.stderr || (payload.result?.error ? payload.result.error : null));
          setStatus(finalStatus);
          setExecInfo({ time: `${runTime}ms`, lang, status: finalStatus, container: `${lang}-runner` });
          if (!hasErr && activeProblemSummary && getProblemStatus(activeProblemSummary.id) === "not_started") {
            setProblemStatus(activeProblemSummary.id, "attempted");
          }
        } else {
          setError(payload.error || "Execution failed completely.");
          setStatus("Failed");
          setExecInfo({ time: `${runTime}ms`, lang, status: "Failed", container: `${lang}-runner` });
        }
        setLoading(false);
      };

      const startPollingFallback = () => {
        const MAX_POLL_MS = 30000;
        pollTimerRef.current = setInterval(async () => {
          try {
            if (Date.now() - startTime > MAX_POLL_MS) {
              clearInterval(pollTimerRef.current);
              pollTimerRef.current = null;
              setLoading(false);
              setStatus("Failed");
              setError("Polling timed out waiting for execution result.");
              return;
            }
            const res = await API.get(`/result/${jobId}`);
            if (res.data.state === "completed" || res.data.state === "failed") {
              clearInterval(pollTimerRef.current);
              pollTimerRef.current = null;
              handleCompletion(res.data);
            }
          } catch {
            clearInterval(pollTimerRef.current);
            pollTimerRef.current = null;
            setLoading(false);
            setStatus("Failed");
            setError("Lost connection to backend while polling for job result.");
          }
        }, 1000);
      };

      if (typeof EventSource !== "undefined") {
        const streamUrl = `${API.defaults.baseURL}/result/${jobId}/stream`;
        const es = new EventSource(streamUrl);
        eventSourceRef.current = es;
        es.onmessage = (event) => {
          es.close();
          eventSourceRef.current = null;
          try {
            handleCompletion(JSON.parse(event.data));
          } catch {
            startPollingFallback();
          }
        };
        es.onerror = () => {
          es.close();
          eventSourceRef.current = null;
          startPollingFallback();
        };
      } else {
        startPollingFallback();
      }
    } catch {
      setLoading(false);
      setStatus("Failed");
      setError("Network or server error while submitting job.");
    }
  };

  useKeyboardShortcuts([
    { key: 'Enter', ctrlKey: true, action: () => { if (!loading) runCode(); } },
    { key: 's', ctrlKey: true, action: () => { console.log('Saved to localStorage implicitly'); } },
    { key: 'o', ctrlKey: true, action: () => { fileInputRef.current?.click(); } },
    { key: 'S', ctrlKey: true, shiftKey: true, action: () => { setSnippetsOpen(true); } }
  ]);

  return (
    <div className="playground-container">
      {/* Top Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <FileCode2 size={20} color="var(--accent-primary)" />
          <select 
            className="lang-select" 
            value={lang} 
            onChange={(e) => handleLangChange(e.target.value)}
          >
            {Object.values(LANGUAGE_CONFIG).map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button
            type="button"
            className="pg-dsa-picker-btn"
            onClick={() => setPickerOpen(true)}
            title="Pick a DSA Problem from CP Guide"
          >
            <BookOpen size={15} />
            <span>{activeProblemSummary ? `${activeProblemSummary.id} · Switch` : "DSA Problems"}</span>
          </button>
        </div>
        
        <div className="toolbar-right">
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
            onChange={handleUpload}
            accept=".cpp,.c,.py,.js,.java"
          />
          <button className="icon-btn" onClick={() => fileInputRef.current?.click()} title="Upload (Ctrl+O)">
            <Upload size={18} />
          </button>
          <button className="icon-btn" onClick={handleDownload} title="Download">
            <Download size={18} />
          </button>
          <button className="icon-btn" onClick={handleSaveTemplate} title="Save Template">
            <SaveAll size={18} />
          </button>
          <button className="icon-btn" onClick={() => setSnippetsOpen(true)} title="Snippets (Ctrl+Shift+S)">
            <CodeSquare size={18} />
          </button>
          <button className="icon-btn" onClick={() => setSettingsOpen(true)} title="Settings">
            <Settings size={18} />
          </button>
          <button
            type="button"
            className={`pg-bar-btn ${botOpen ? "active" : ""}`}
            onClick={() => setBotOpen((v) => !v)}
            title="Toggle AI DSA Assistant"
          >
            <Bot size={16} />
            <span>AI Bot</span>
          </button>
          <button 
            className={`run-btn ${loading ? 'loading' : ''}`} 
            onClick={runCode} 
            disabled={loading}
          >
            <Play size={18} />
            {loading ? status : "Run Code"}
          </button>
        </div>
      </div>

      {/* Active DSA Problem Context Bar */}
      {activeProblemSummary && (
        <div className="pg-problem-bar">
          <div className="pg-problem-bar-left">
            <span className="pg-picker-id">{activeProblemSummary.id}</span>
            <span className="pg-problem-bar-title">{activeProblemSummary.title}</span>
            <DifficultyBadge difficulty={activeProblemSummary.difficulty} />
            <span className="pg-problem-bar-pattern">{activeProblemSummary.pattern}</span>
          </div>
          <div className="pg-problem-bar-right">
            <StatusSelect
              compact
              value={getProblemStatus(activeProblemSummary.id)}
              onChange={(val) => setProblemStatus(activeProblemSummary.id, val)}
            />
            <button
              type="button"
              className={`pg-bar-btn ${drawerOpen ? "active" : ""}`}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <PanelLeftOpen size={14} />
              <span>{drawerOpen ? "Hide Guide" : "Problem Guide"}</span>
            </button>
            <Link
              to={`/cp-guide/problems/${activeProblemSummary.id}`}
              className="pg-bar-btn"
              title="Open full problem page"
            >
              <ExternalLink size={14} />
            </Link>
            <button
              type="button"
              className="pg-bar-btn"
              onClick={handleClearProblem}
              title="Detach problem"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <div className={`workspace ${isDragging ? "is-dragging" : ""}`} ref={workspaceRef}>
        {activeProblemSummary && drawerOpen && (
          <>
            <div className="pg-drawer-wrap" style={{ width: `${drawerWidth}px` }}>
              <ProblemDrawer
                problemSummary={activeProblemSummary}
                problemDetail={activeProblemDetail}
                loading={problemLoading}
                onClose={() => setDrawerOpen(false)}
                onLoadSolution={handleLoadSolutionCode}
              />
            </div>
            <div
              className="pg-resizer pg-resizer-col"
              onMouseDown={startDrag("drawer")}
              title="Drag to resize problem guide"
            />
          </>
        )}
        {/* Left Panel - Editor */}
        <div className="editor-panel">
          <CodeEditor code={code} setCode={setCode} lang={lang} settings={editorSettings} />
        </div>

        <div
          className="pg-resizer pg-resizer-col"
          onMouseDown={startDrag("io")}
          title="Drag to resize editor and input/output panels"
        />

        {/* Right Panel - Input & Output */}
        <div className="io-panel" ref={ioPanelRef} style={{ width: `${ioWidthPct}%` }}>
          <div className="io-section input-section" style={{ height: `${inputHeightPct}%`, flex: "none" }}>
            {activeProblemDetail?.driverMeta ? (
              <div className="pg-tc-wrapper">
                <div className="pg-tc-header">
                  <span>Test Cases</span>
                  <button
                    type="button"
                    className="pg-tc-mode-btn"
                    onClick={() => setUseRawStdin((v) => !v)}
                  >
                    {useRawStdin ? "Switch to Test Cases" : "Raw Stdin"}
                  </button>
                </div>
                {useRawStdin ? (
                  <InputBox input={input} setInput={setInput} />
                ) : (
                  <TestCasesPanel
                    params={activeProblemDetail.driverMeta.params}
                    testCases={testCases}
                    activeIdx={activeCaseIdx}
                    setActiveIdx={setActiveCaseIdx}
                    onChangeValue={handleChangeTestCaseValue}
                    onAddCase={handleAddTestCase}
                    onRemoveCase={handleRemoveTestCase}
                  />
                )}
              </div>
            ) : (
              <InputBox input={input} setInput={setInput} />
            )}
          </div>
          <div
            className="pg-resizer pg-resizer-row"
            onMouseDown={startDrag("io-vertical")}
            title="Drag to resize input and output panels"
          />
          <div className="io-section output-section" style={{ flex: 1 }}>
            <OutputPanel result={result} error={error} execInfo={execInfo} status={status} />
          </div>
        </div>

        {botOpen && (
          <aside className="pg-bot-drawer">
            <div className="pg-drawer-header">
              <h3 className="pg-drawer-title">AI DSA Assistant</h3>
              <button type="button" className="icon-btn" onClick={() => setBotOpen(false)} title="Close AI Assistant">
                <X size={16} />
              </button>
            </div>
            <div className="pg-bot-body">
              <DsaBot code={code} />
            </div>
          </aside>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="statusbar">
        <div className="status-left">
          <span className="status-item">Ctrl+Enter: Run</span>
          <span className="status-item">Ctrl+S: Save</span>
          <span className="status-item">Ctrl+O: Upload</span>
          {customTemplates[lang] && (
            <span className="status-item" style={{ color: 'var(--status-info)', cursor: 'pointer' }} onClick={handleResetTemplate}>
              (Reset Template)
            </span>
          )}
        </div>
        <div className="status-right">
          <div className={`status-badge ${status.toLowerCase().split(" ")[0].replace(/[^a-z]/g, "")}`}>
            {status}
          </div>
        </div>
      </div>

      <SnippetsModal 
        isOpen={snippetsOpen} 
        onClose={() => setSnippetsOpen(false)} 
        currentLang={lang} 
        onInsert={handleInsertSnippet} 
      />
      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
        settings={editorSettings}
        setSettings={setEditorSettings}
      />
      <DsaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={handleSelectProblem}
        getProblemStatus={getProblemStatus}
      />
    </div>
  );
}
