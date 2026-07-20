import React from "react";
import "./InputBox.css";

export default function InputBox({ input, setInput }) {
  return (
    <div className="input-container">
      <div className="panel-header">
        <span className="panel-title">Standard Input</span>
      </div>
      <textarea
        className="input-textarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your input data here..."
        spellCheck="false"
      />
    </div>
  );
}
