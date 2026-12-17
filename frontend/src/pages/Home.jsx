import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Box,
  Code2,
  Cpu,
  FileCode2,
  FolderUp,
  Layers,
  Terminal,
} from 'lucide-react';
import './Home.css';

const WORKSPACES = [
  {
    icon: Terminal,
    title: 'Multi-Language Playground',
    description:
      'Write, compile, and run C++17, Python, JavaScript, and Java in isolated Docker containers with custom stdin, auto-save, and Monaco Editor.',
    cta: 'Open Playground',
    to: '/playground',
  },
  {
    icon: BookOpen,
    title: 'DSA & CP Learning Guide',
    description:
      'Master 339 curated DSA problems across 16 topics with a 4-tier roadmap, C++17 solutions, dry runs, pattern guides, and progress tracking.',
    cta: 'Explore CP Guide',
    to: '/cp-guide',
  },
  {
    icon: Code2,
    title: 'Frontend Compiler',
    description:
      'Prototype HTML, CSS, and JavaScript side-by-side with an instant live preview pane and one-click ZIP project export.',
    cta: 'Launch Compiler',
    to: '/frontend-compiler',
  },
];

const CAPABILITIES = [
  {
    icon: Box,
    title: 'Docker-Isolated Runners',
    description:
      'Every submission runs in dedicated language containers (cpp-runner, python-runner, js-runner, java-runner) for clean, reproducible output.',
  },
  {
    icon: Cpu,
    title: 'Queue-Backed Execution',
    description:
      'Node.js + Redis + BullMQ worker pipeline handles compilation and execution asynchronously without blocking the editor.',
  },
  {
    icon: FileCode2,
    title: 'Monaco Editor & Shortcuts',
    description:
      'VS Code-grade editing with syntax highlighting, customizable font size, word wrap, tab size, and keyboard shortcuts.',
  },
  {
    icon: FolderUp,
    title: 'Templates, Snippets & Auto-Save',
    description:
      'Save custom starter templates, upload or download source files, and pick up right where you left off with local persistence.',
  },
  {
    icon: Bot,
    title: 'Built-in DSA Assistant',
    description:
      'Query the integrated AI DSA Bot inside the playground for concept explanations, complexity breakdowns, and code reviews.',
  },
  {
    icon: Layers,
    title: '168 Problem-Solving Patterns',
    description:
      'Stop memorizing solutions—study reusable patterns from Two Pointers and Sliding Window to Segment Trees and Bitmask DP.',
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-glow" aria-hidden="true" />

      <div className="home-container">
        {/* Hero */}
        <section className="home-hero">
          <div>
            <div className="home-eyebrow">
              <span className="home-eyebrow-dot" />
              <span>Docker-Isolated IDE • 339 Curated DSA Problems</span>
            </div>

            <h1 className="home-title">
              Code, Compile &amp; Master{' '}
              <span className="home-title-accent">Algorithms</span> in One Place.
            </h1>

            <p className="home-subtitle">
              ALGO-Lab pairs a fast, Docker-powered multi-language IDE with a
              structured Competitive Programming Guide. Write C++, Python,
              JavaScript, and Java in isolated containers while mastering
              patterns, complexities, and solutions.
            </p>

            <div className="home-cta-row">
              <button
                type="button"
                className="home-btn home-btn-primary"
                onClick={() => navigate('/playground')}
              >
                <span>Launch Playground</span>
                <ArrowRight size={17} />
              </button>
              <Link to="/cp-guide" className="home-btn home-btn-secondary">
                <BookOpen size={17} />
                <span>Explore CP Guide</span>
              </Link>
            </div>

            <div className="home-tech-strip">
              <span>Built with</span>
              <span className="home-tech-pill">React</span>
              <span className="home-tech-pill">Monaco Editor</span>
              <span className="home-tech-pill">Node.js</span>
              <span className="home-tech-pill">Redis + BullMQ</span>
              <span className="home-tech-pill">Docker</span>
            </div>
          </div>

          {/* Code Preview Mockup */}
          <div className="home-preview-card" aria-label="ALGO-Lab editor preview">
            <div className="home-preview-topbar">
              <div className="home-window-dots">
                <span style={{ backgroundColor: '#EF4444' }} />
                <span style={{ backgroundColor: '#F59E0B' }} />
                <span style={{ backgroundColor: '#10B981' }} />
              </div>
              <span className="home-preview-tab">A04_two_sum.cpp</span>
              <span className="home-preview-badge">C++17 · Docker</span>
            </div>
            <pre className="home-preview-code">
              <code>
                <span className="home-code-cm">{'// Single-pass Hash Map — O(n) time, O(n) space\n'}</span>
                <span className="home-code-type">{'vector'}</span>
                {'<'}
                <span className="home-code-type">{'int'}</span>
                {'> twoSum('}
                <span className="home-code-kw">{'const '}</span>
                <span className="home-code-type">{'vector'}</span>
                {'<'}
                <span className="home-code-type">{'int'}</span>
                {'>& nums, '}
                <span className="home-code-type">{'int'}</span>
                {' target) {\n'}
                {'    '}
                <span className="home-code-type">{'unordered_map'}</span>
                {'<'}
                <span className="home-code-type">{'int'}</span>
                {', '}
                <span className="home-code-type">{'int'}</span>
                {'> seen;\n'}
                {'    '}
                <span className="home-code-kw">{'for'}</span>
                {' ('}
                <span className="home-code-type">{'int'}</span>
                {' i = '}
                <span className="home-code-num">{'0'}</span>
                {'; i < ('}
                <span className="home-code-type">{'int'}</span>
                {')nums.size(); ++i) {\n'}
                {'        '}
                <span className="home-code-type">{'int'}</span>
                {' need = target - nums[i];\n'}
                {'        '}
                <span className="home-code-kw">{'if'}</span>
                {' (seen.count(need)) '}
                <span className="home-code-kw">{'return'}</span>
                {' {seen[need], i};\n'}
                {'        seen[nums[i]] = i;\n'}
                {'    }\n'}
                {'    '}
                <span className="home-code-kw">{'return'}</span>
                {' {};\n'}
                {'}'}
              </code>
            </pre>
            <div className="home-preview-footer">
              <span className="home-status-ok">● Container Ready (cpp-runner)</span>
              <span className="home-status-meta">339 Verified Solutions</span>
            </div>
          </div>
        </section>

        {/* Three Core Workspaces */}
        <section>
          <div className="home-section-header">
            <span className="home-section-kicker">Workspaces</span>
            <h2 className="home-section-title">Everything you need to practice and ship</h2>
            <p className="home-section-desc">
              Switch seamlessly between algorithm study, multi-language container execution, and frontend prototyping.
            </p>
          </div>

          <div className="home-workspaces-grid">
            {WORKSPACES.map((ws) => {
              const IconComp = ws.icon;
              return (
                <div key={ws.title} className="home-workspace-card">
                  <div className="home-icon-box">
                    <IconComp size={20} />
                  </div>
                  <h3>{ws.title}</h3>
                  <p>{ws.description}</p>
                  <Link to={ws.to} className="home-card-link">
                    <span>{ws.cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Platform Capabilities */}
        <section>
          <div className="home-section-header">
            <span className="home-section-kicker">Architecture &amp; Features</span>
            <h2 className="home-section-title">Engineered for speed and focus</h2>
            <p className="home-section-desc">
              Clean dark interface, zero setup overhead in the browser, and real container isolation under the hood.
            </p>
          </div>

          <div className="home-features-grid">
            {CAPABILITIES.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div key={cap.title} className="home-feature-card">
                  <div className="home-feature-top">
                    <IconComp size={18} color="var(--accent-primary)" />
                    <span>{cap.title}</span>
                  </div>
                  <p>{cap.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="home-banner">
          <div>
            <h2>Ready to solve your next problem?</h2>
            <p>
              Start with the 4-tier DSA Roadmap or jump straight into the multi-language Docker playground.
            </p>
          </div>
          <div className="home-cta-row" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className="home-btn home-btn-primary"
              onClick={() => navigate('/playground')}
            >
              <span>Launch Playground</span>
              <ArrowRight size={16} />
            </button>
            <Link to="/cp-guide/roadmap" className="home-btn home-btn-secondary">
              <span>View DSA Roadmap</span>
            </Link>
          </div>
        </section>

        <footer className="home-footer">
          ALGO-Lab • Powered by React, Monaco Editor, Node.js, Redis &amp; Docker
        </footer>
      </div>
    </div>
  );
}
