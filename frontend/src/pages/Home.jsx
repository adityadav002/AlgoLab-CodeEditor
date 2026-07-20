import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        flexDirection: "column",
        backgroundColor: "var(--bg-main)",
        color: "var(--text-primary)",
        textAlign: "center",
        maxWidth: "900px",
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <h1
        style={{
          fontSize: "3.5rem",
          marginBottom: "1rem",
          background: "var(--accent-gradient)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "800",
        }}
      >
        Welcome to ALGO-Lab
      </h1>

      <p
        style={{
          fontSize: "1.3rem",
          color: "var(--text-secondary)",
          lineHeight: "1.8",
          marginBottom: "2rem",
          maxWidth: "750px",
        }}
      >
        A modern, Docker-powered online IDE built for developers, students, and
        competitive programmers. Write, compile, and execute C++, Python,
        JavaScript, and Java inside secure isolated containers with a fast,
        responsive, and professional coding experience.
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "2.5rem",
        }}
      >
        <span>🐳 Docker Execution</span>
        <span>⚡ Multi-Language Support</span>
        <span>📂 Upload & Download</span>
        <span>📝 Templates & Snippets</span>
        <span>💾 Auto Save</span>
        <span>🎨 Monaco Editor</span>
      </div>

      <button
        onClick={() => navigate("/playground")}
        style={{
          background: "var(--accent-primary)",
          color: "#fff",
          padding: "14px 30px",
          borderRadius: "var(--radius-md)",
          fontSize: "1rem",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Launch Playground →
      </button>

      <p
        style={{
          marginTop: "2rem",
          color: "var(--text-muted)",
          fontSize: ".95rem",
        }}
      >
        Powered by React • Node.js • Docker • Monaco Editor
      </p>
    </div>
  );
}
