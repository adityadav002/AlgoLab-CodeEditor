import React, { useState } from "react";
import "./OutputPanel.css";

export default function OutputPanel({ result, error, execInfo, status }) {
  const [activeTab, setActiveTab] = useState("output");

  return (
    <div className="output-container">
      <div className="output-tabs">
        <button 
          className={`tab-btn ${activeTab === 'output' ? 'active' : ''}`}
          onClick={() => setActiveTab('output')}
        >
          Output
        </button>
        <button 
          className={`tab-btn ${activeTab === 'errors' ? 'active' : ''}`}
          onClick={() => setActiveTab('errors')}
        >
          Errors {error ? <span className="dot error-dot"></span> : null}
        </button>
        <button 
          className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Execution Info
        </button>
      </div>

      <div className="output-content">
        {activeTab === 'output' && (
          <div className="output-text result-text">
            {result !== null ? result : <span className="placeholder">Run your code to see output here.</span>}
          </div>
        )}

        {activeTab === 'errors' && (
          <div className="output-text error-text">
            {error ? error : <span className="placeholder">No errors!</span>}
          </div>
        )}

        {activeTab === 'info' && (
          <div className="info-panel">
            {execInfo ? (
              <table className="info-table">
                <tbody>
                  <tr><td>Language:</td><td>{execInfo.lang}</td></tr>
                  <tr><td>Status:</td><td>{execInfo.status}</td></tr>
                  <tr><td>Time:</td><td>{execInfo.time}</td></tr>
                  <tr><td>Container:</td><td>{execInfo.container}</td></tr>
                </tbody>
              </table>
            ) : (
              <span className="placeholder">Execution metadata will appear here.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
