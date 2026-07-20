import React, { useState, useEffect, useRef } from "react";
import { Upload, Save, Download, Play, Settings, Code, FileCode2, SaveAll, CodeSquare } from "lucide-react";
import API from "../api";
import CodeEditor from "../components/editor/CodeEditor";
import InputBox from "../components/input/InputBox";
import OutputPanel from "../components/output/OutputPanel";
import SnippetsModal from "../components/modals/SnippetsModal";
import SettingsModal from "../components/modals/SettingsModal";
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
      const job = await API.post("/run", { code, lang, input });
      const jobId = job.data.jobId;
      
      setStatus("Running...");

      const interval = setInterval(async () => {
        const res = await API.get(`/result/${jobId}`);
        
        if (res.data.state === "completed") {
          const runTime = Date.now() - startTime;
          setResult(res.data.result.stdout);
          setError(res.data.result.stderr || (res.data.result.error ? res.data.result.error : null));
          setStatus("Success");
          setExecInfo({ time: `${runTime}ms`, lang, status: "Success", container: `${lang}-runner` });
          clearInterval(interval);
          setLoading(false);
        } else if (res.data.state === "failed") {
          const runTime = Date.now() - startTime;
          setError(res.data.error || "Execution failed completely.");
          setStatus("Failed");
          setExecInfo({ time: `${runTime}ms`, lang, status: "Failed", container: `${lang}-runner` });
          clearInterval(interval);
          setLoading(false);
        }
      }, 1000);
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
            className={`run-btn ${loading ? 'loading' : ''}`} 
            onClick={runCode} 
            disabled={loading}
          >
            <Play size={18} />
            {loading ? status : "Run Code"}
          </button>
        </div>
      </div>

      <div className="workspace">
        {/* Left Panel - Editor */}
        <div className="editor-panel">
          <CodeEditor code={code} setCode={setCode} lang={lang} settings={editorSettings} />
        </div>

        {/* Right Panel - Input & Output */}
        <div className="io-panel">
          <div className="io-section input-section">
            <InputBox input={input} setInput={setInput} />
          </div>
          <div className="io-section output-section">
            <OutputPanel result={result} error={error} execInfo={execInfo} status={status} />
          </div>
        </div>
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
          <div className={`status-badge ${status.toLowerCase()}`}>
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
    </div>
  );
}
