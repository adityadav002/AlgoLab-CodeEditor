import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import dsaIndex from '../../data/dsaIndex.json';
import { ROADMAP_TIERS, TOPICS_CONTENT } from '../../data/topicsContent';

export default function RoadmapView({ progressApi }) {
  const { getProblemStatus, isTopicCompleted, toggleTopicCompleted } = progressApi;

  const sectionBySlug = Object.fromEntries(dsaIndex.sections.map((s) => [s.slug, s]));

  return (
    <div className="cp-view-container">
      <div className="cp-page-header">
        <div>
          <h1 className="cp-page-title">Structured Learning Roadmap</h1>
          <p className="cp-page-subtitle">
            Follow the 4-tier progression across all 16 topics ({dsaIndex.totalProblems} problems) from foundational array patterns to advanced range trees.
          </p>
        </div>
      </div>

      <div className="cp-roadmap-tiers">
        {ROADMAP_TIERS.map((tier, idx) => (
          <section key={tier.id} className="cp-tier-block">
            <div className="cp-tier-header">
              <span className="cp-tier-badge">Step {idx + 1}</span>
              <div>
                <h2 className="cp-tier-title">{tier.title}</h2>
                <p className="cp-tier-subtitle">{tier.subtitle}</p>
              </div>
            </div>

            <div className="cp-roadmap-grid">
              {tier.slugs.map((slug) => {
                const sec = sectionBySlug[slug];
                const content = TOPICS_CONTENT[slug];
                if (!sec) return null;

                const secProblems = dsaIndex.problems.filter((p) => p.sectionSlug === slug);
                const solved = secProblems.filter((p) => getProblemStatus(p.id) === 'solved').length;
                const pct = sec.total > 0 ? Math.round((solved / sec.total) * 100) : 0;
                const completed = isTopicCompleted(slug);

                return (
                  <div key={slug} className={`cp-roadmap-card ${completed ? 'completed' : ''}`}>
                    <div className="cp-roadmap-card-top">
                      <span className="cp-topic-code-lg">{sec.code}</span>
                      <button
                        type="button"
                        className={`cp-complete-toggle ${completed ? 'active' : ''}`}
                        onClick={() => toggleTopicCompleted(slug)}
                        title={completed ? 'Topic completed' : 'Mark topic completed'}
                      >
                        {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                        <span>{completed ? 'Completed' : 'Mark Done'}</span>
                      </button>
                    </div>

                    <h3 className="cp-roadmap-card-title">{sec.name}</h3>
                    {content?.intro && (
                      <p className="cp-roadmap-card-desc">{content.intro}</p>
                    )}

                    {content?.prerequisites?.length > 0 && (
                      <div className="cp-prereq-row">
                        <span className="cp-prereq-label">Prerequisites:</span>
                        {content.prerequisites.map((pre) => (
                          <span key={pre} className="cp-prereq-chip">
                            {sectionBySlug[pre]?.code} · {sectionBySlug[pre]?.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="cp-roadmap-footer">
                      <div className="cp-roadmap-prog">
                        <div className="cp-roadmap-prog-text">
                          <span>{solved} / {sec.total} solved</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="cp-progress-track">
                          <div className="cp-progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <Link to={`/cp-guide/topics/${slug}`} className="cp-btn cp-btn-secondary cp-btn-sm">
                        <span>Study</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

