import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Editor } from '@monaco-editor/react';
import {
  Play, Download, RotateCcw, Maximize2, Minimize2,
  Monitor, Tablet, Smartphone, Zap, ZapOff,
  ChevronDown, ChevronRight, Trash2, Copy, Plus, X
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import './FrontendCompiler.css';

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Start building your frontend here.</p>
</body>
</html>`;

const DEFAULT_CSS = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #1a1a2e;
  color: #eee;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

h1 {
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 3rem;
}`;

const DEFAULT_JS = `// Your JavaScript here
console.log("Frontend Compiler loaded!");`;

const FRONTEND_SNIPPETS = [
  { id: 'f1', category: 'HTML', title: 'Button', code: '<button class="btn">Click Me</button>' },
  { id: 'f2', category: 'HTML', title: 'Navbar', code: '<nav class="navbar">\n  <a href="#">Home</a>\n  <a href="#">About</a>\n  <a href="#">Contact</a>\n</nav>' },
  { id: 'f3', category: 'HTML', title: 'Card', code: '<div class="card">\n  <h3>Card Title</h3>\n  <p>Card content goes here.</p>\n</div>' },
  { id: 'f4', category: 'HTML', title: 'Modal', code: '<div class="modal-overlay" id="modal">\n  <div class="modal-box">\n    <h2>Modal Title</h2>\n    <p>Modal content here.</p>\n    <button onclick="document.getElementById(\'modal\').style.display=\'none\'">Close</button>\n  </div>\n</div>' },
  { id: 'f5', category: 'CSS', title: 'Flexbox Center', code: 'display: flex;\njustify-content: center;\nalign-items: center;' },
  { id: 'f6', category: 'CSS', title: 'Grid Layout', code: 'display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 1rem;' },
  { id: 'f7', category: 'CSS', title: 'Card Style', code: '.card {\n  background: #222;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 4px 20px rgba(0,0,0,0.3);\n}' },
  { id: 'f8', category: 'CSS', title: 'Button Style', code: '.btn {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n  color: #fff;\n  border: none;\n  padding: 0.75rem 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: transform 0.2s;\n}\n.btn:hover {\n  transform: translateY(-2px);\n}' },
  { id: 'f9', category: 'JS', title: 'Fetch API', code: 'fetch("https://jsonplaceholder.typicode.com/posts/1")\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));' },
  { id: 'f10', category: 'JS', title: 'Async/Await', code: 'async function fetchData() {\n  try {\n    const res = await fetch("https://api.example.com/data");\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.error(err);\n  }\n}' },
  { id: 'f11', category: 'JS', title: 'Event Listener', code: 'document.querySelector(".btn").addEventListener("click", (e) => {\n  console.log("Button clicked!", e.target);\n});' },
  { id: 'f12', category: 'JS', title: 'DOM Query', code: 'const el = document.querySelector("#myElement");\nel.textContent = "Updated!";\nel.style.color = "red";' },
];

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export default function FrontendCompiler() {
  const [html, setHtml] = useLocalStorage('fc_html', DEFAULT_HTML);
  const [css, setCss] = useLocalStorage('fc_css', DEFAULT_CSS);
  const [js, setJs] = useLocalStorage('fc_js', DEFAULT_JS);
  const [autoRun, setAutoRun] = useLocalStorage('fc_autorun', true);
  const [previewSize, setPreviewSize] = useLocalStorage('fc_preview_size', 'desktop');

  const [srcDoc, setSrcDoc] = useState('');
  const [errors, setErrors] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [snippetsOpen, setSnippetsOpen] = useState(false);
  const [snippetFilter, setSnippetFilter] = useState('All');

  const [collapsed, setCollapsed] = useLocalStorage('fc_collapsed', {
    html: false,
    css: false,
    js: false,
  });

  const iframeRef = useRef(null);

  // Build the preview document
  const buildDocument = useCallback(() => {
    // Extract only the body content from the HTML if it has full structure
    let bodyContent = html;
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      bodyContent = bodyMatch[1];
    }

    const doc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>${css}</style>
</head>
<body>
  ${bodyContent}
  <script>
    // Error capture
    window.onerror = function(msg, url, line, col, error) {
      parent.postMessage({ type: 'fc-error', data: { message: msg, line: line, col: col } }, '*');
      return true;
    };
    window.addEventListener('unhandledrejection', function(e) {
      parent.postMessage({ type: 'fc-error', data: { message: 'Unhandled Promise: ' + e.reason } }, '*');
    });
    // Capture console.log
    const _log = console.log;
    const _err = console.error;
    const _warn = console.warn;
    console.log = function(...args) {
      parent.postMessage({ type: 'fc-log', data: args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') }, '*');
      _log.apply(console, args);
    };
    console.error = function(...args) {
      parent.postMessage({ type: 'fc-error', data: { message: args.map(a => String(a)).join(' ') } }, '*');
      _err.apply(console, args);
    };
    console.warn = function(...args) {
      parent.postMessage({ type: 'fc-log', data: '⚠ ' + args.map(a => String(a)).join(' ') }, '*');
      _warn.apply(console, args);
    };
    try {
      ${js}
    } catch(e) {
      parent.postMessage({ type: 'fc-error', data: { message: e.message, line: e.lineNumber } }, '*');
    }
  ${'</'}script>
</body>
</html>`;
    return doc;
  }, [html, css, js]);

  const runPreview = useCallback(() => {
    setErrors([]);
    setSrcDoc(buildDocument());
  }, [buildDocument]);

  // Listen for errors from the iframe
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === 'fc-error') {
        setErrors(prev => [...prev, e.data.data]);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Auto-run with debounce
  const debouncedHtml = useDebounce(html, 800);
  const debouncedCss = useDebounce(css, 800);
  const debouncedJs = useDebounce(js, 800);

  useEffect(() => {
    if (!autoRun) return;
    const timer = setTimeout(() => {
      setErrors([]);
      setSrcDoc(buildDocument());
    }, 0);
    return () => clearTimeout(timer);
  }, [debouncedHtml, debouncedCss, debouncedJs, autoRun, buildDocument]);

  // Initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      setErrors([]);
      setSrcDoc(buildDocument());
    }, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDownloadZip = async () => {
    // Simple multi-file download as individual files
    const files = [
      { name: 'index.html', content: html },
      { name: 'style.css', content: css },
      { name: 'script.js', content: js },
    ];
    files.forEach(f => {
      const blob = new Blob([f.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = f.name;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const handleReset = () => {
    if (window.confirm('Reset all editors to default templates?')) {
      setHtml(DEFAULT_HTML);
      setCss(DEFAULT_CSS);
      setJs(DEFAULT_JS);
      setTimeout(runPreview, 100);
    }
  };

  const toggleCollapse = (panel) => {
    setCollapsed(prev => ({ ...prev, [panel]: !prev[panel] }));
  };

  const previewWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  useKeyboardShortcuts([
    { key: 'Enter', ctrlKey: true, action: runPreview },
    { key: 's', ctrlKey: true, action: () => {} },
  ]);

  const insertSnippet = (code, category) => {
    if (category === 'HTML') setHtml(prev => prev + '\n' + code);
    else if (category === 'CSS') setCss(prev => prev + '\n' + code);
    else if (category === 'JS') setJs(prev => prev + '\n' + code);
    setSnippetsOpen(false);
  };

  const filteredSnippets = snippetFilter === 'All'
    ? FRONTEND_SNIPPETS
    : FRONTEND_SNIPPETS.filter(s => s.category === snippetFilter);

  function handleBeforeMount(monaco) {
    monaco.editor.defineTheme('algoTheme', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: { 'editor.background': '#0B0B0F' },
    });
  }

  return (
    <div className={`fc-container ${isFullscreen ? 'fc-fullscreen-mode' : ''}`}>
      {/* Toolbar */}
      <div className="fc-toolbar">
        <div className="fc-toolbar-left">
          <span className="fc-title">Frontend Compiler</span>
          <button
            className={`fc-auto-toggle ${autoRun ? 'active' : ''}`}
            onClick={() => setAutoRun(!autoRun)}
            title={autoRun ? 'Auto-run ON' : 'Auto-run OFF'}
          >
            {autoRun ? <Zap size={16} /> : <ZapOff size={16} />}
            {autoRun ? 'Auto' : 'Manual'}
          </button>
        </div>
        <div className="fc-toolbar-right">
          <button className="fc-icon-btn" onClick={() => setSnippetsOpen(true)} title="Snippets">
            <Plus size={18} />
          </button>
          <button className="fc-icon-btn" onClick={handleDownloadZip} title="Download Files">
            <Download size={18} />
          </button>
          <button className="fc-icon-btn" onClick={handleReset} title="Reset All">
            <RotateCcw size={18} />
          </button>

          <div className="fc-preview-sizes">
            <button
              className={`fc-size-btn ${previewSize === 'desktop' ? 'active' : ''}`}
              onClick={() => setPreviewSize('desktop')}
              title="Desktop"
            >
              <Monitor size={16} />
            </button>
            <button
              className={`fc-size-btn ${previewSize === 'tablet' ? 'active' : ''}`}
              onClick={() => setPreviewSize('tablet')}
              title="Tablet"
            >
              <Tablet size={16} />
            </button>
            <button
              className={`fc-size-btn ${previewSize === 'mobile' ? 'active' : ''}`}
              onClick={() => setPreviewSize('mobile')}
              title="Mobile"
            >
              <Smartphone size={16} />
            </button>
          </div>

          <button className="fc-icon-btn" onClick={() => setIsFullscreen(!isFullscreen)} title="Toggle Fullscreen Preview">
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          <button className="fc-run-btn" onClick={runPreview}>
            <Play size={18} /> Run
          </button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="fc-workspace">
        {/* Editors */}
        {!isFullscreen && (
          <div className="fc-editors">
            {/* HTML Editor */}
            <div className={`fc-editor-section ${collapsed.html ? 'collapsed' : ''}`}>
              <div className="fc-section-header" onClick={() => toggleCollapse('html')}>
                {collapsed.html ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                <span className="fc-section-label html-label">HTML</span>
              </div>
              {!collapsed.html && (
                <div className="fc-editor-wrapper">
                  <Editor
                    height="100%"
                    language="html"
                    value={html}
                    theme="algoTheme"
                    beforeMount={handleBeforeMount}
                    onChange={(v) => setHtml(v ?? '')}
                    options={{
                      automaticLayout: true,
                      minimap: { enabled: false },
                      fontSize: 14,
                      wordWrap: 'on',
                      formatOnPaste: true,
                      autoClosingBrackets: 'always',
                      tabSize: 2,
                    }}
                  />
                </div>
              )}
            </div>

            {/* CSS Editor */}
            <div className={`fc-editor-section ${collapsed.css ? 'collapsed' : ''}`}>
              <div className="fc-section-header" onClick={() => toggleCollapse('css')}>
                {collapsed.css ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                <span className="fc-section-label css-label">CSS</span>
              </div>
              {!collapsed.css && (
                <div className="fc-editor-wrapper">
                  <Editor
                    height="100%"
                    language="css"
                    value={css}
                    theme="algoTheme"
                    beforeMount={handleBeforeMount}
                    onChange={(v) => setCss(v ?? '')}
                    options={{
                      automaticLayout: true,
                      minimap: { enabled: false },
                      fontSize: 14,
                      wordWrap: 'on',
                      formatOnPaste: true,
                      autoClosingBrackets: 'always',
                      tabSize: 2,
                    }}
                  />
                </div>
              )}
            </div>

            {/* JS Editor */}
            <div className={`fc-editor-section ${collapsed.js ? 'collapsed' : ''}`}>
              <div className="fc-section-header" onClick={() => toggleCollapse('js')}>
                {collapsed.js ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                <span className="fc-section-label js-label">JavaScript</span>
              </div>
              {!collapsed.js && (
                <div className="fc-editor-wrapper">
                  <Editor
                    height="100%"
                    language="javascript"
                    value={js}
                    theme="algoTheme"
                    beforeMount={handleBeforeMount}
                    onChange={(v) => setJs(v ?? '')}
                    options={{
                      automaticLayout: true,
                      minimap: { enabled: false },
                      fontSize: 14,
                      wordWrap: 'on',
                      formatOnPaste: true,
                      autoClosingBrackets: 'always',
                      tabSize: 2,
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Preview */}
        <div className="fc-preview-panel">
          <div className="fc-preview-header">
            <span>Live Preview</span>
            <span className="fc-preview-size-label">{previewSize}</span>
          </div>
          <div className="fc-preview-container">
            <iframe
              ref={iframeRef}
              className="fc-iframe"
              srcDoc={srcDoc}
              title="Frontend Preview"
              sandbox="allow-scripts allow-modals"
              style={{ maxWidth: previewWidths[previewSize] }}
            />
          </div>

          {/* Error Console */}
          {errors.length > 0 && (
            <div className="fc-error-panel">
              <div className="fc-error-header">
                <span>Errors ({errors.length})</span>
                <button className="fc-icon-btn" onClick={() => setErrors([])}><X size={14} /></button>
              </div>
              <div className="fc-error-list">
                {errors.map((err, i) => (
                  <div key={i} className="fc-error-item">
                    <span className="fc-error-msg">{err.message}</span>
                    {err.line && <span className="fc-error-line">Line {err.line}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="fc-statusbar">
        <span>Ctrl+Enter: Run</span>
        <span>Auto-run: {autoRun ? 'ON' : 'OFF'}</span>
        <span>Preview: {previewSize}</span>
      </div>

      {/* Snippets Modal */}
      {snippetsOpen && (
        <div className="modal-overlay" onClick={() => setSnippetsOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Frontend Snippets</h2>
              <button className="icon-btn" onClick={() => setSnippetsOpen(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="fc-snippet-filters">
                {['All', 'HTML', 'CSS', 'JS'].map(f => (
                  <button
                    key={f}
                    className={`fc-filter-btn ${snippetFilter === f ? 'active' : ''}`}
                    onClick={() => setSnippetFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="snippets-list">
                {filteredSnippets.map(s => (
                  <div key={s.id} className="snippet-item">
                    <div className="snippet-info">
                      <strong>
                        <span className={`fc-snippet-badge ${s.category.toLowerCase()}-badge`}>{s.category}</span>
                        {s.title}
                      </strong>
                      <pre className="snippet-preview">{s.code.substring(0, 60)}...</pre>
                    </div>
                    <div className="snippet-actions">
                      <button className="icon-btn" onClick={() => insertSnippet(s.code, s.category)} title="Insert">
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
