import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { BookOpen, Compass, Cpu, LayoutDashboard, Layers, Sparkles } from 'lucide-react';
import { useDsaProgress } from '../hooks/useDsaProgress';
import DashboardView from '../components/cpguide/DashboardView';
import RoadmapView from '../components/cpguide/RoadmapView';
import TopicDetailView from '../components/cpguide/TopicDetailView';
import ProblemLibraryView from '../components/cpguide/ProblemLibraryView';
import ProblemDetailView from '../components/cpguide/ProblemDetailView';
import PatternsView from '../components/cpguide/PatternsView';
import AlgorithmsView from '../components/cpguide/AlgorithmsView';
import './CpGuide.css';

const SUBNAV_ITEMS = [
  { to: '/cp-guide', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/cp-guide/roadmap', label: 'Roadmap', icon: Compass },
  { to: '/cp-guide/topics', label: 'Topics (A–P)', icon: BookOpen },
  { to: '/cp-guide/problems', label: 'Problem Library', icon: Layers },
  { to: '/cp-guide/patterns', label: 'Patterns', icon: Sparkles },
  { to: '/cp-guide/algorithms', label: 'Algorithms & Complexity', icon: Cpu },
];

export default function CpGuide() {
  const progressApi = useDsaProgress();

  return (
    <div className="cp-shell">
      <nav className="cp-subnav" aria-label="DSA Guide sections">
        {SUBNAV_ITEMS.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `cp-subnav-link ${isActive ? 'active' : ''}`}
            >
              <IconComponent size={16} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="cp-content-area">
        <Routes>
          <Route index element={<DashboardView progressApi={progressApi} />} />
          <Route path="roadmap" element={<RoadmapView progressApi={progressApi} />} />
          <Route path="topics" element={<TopicDetailView progressApi={progressApi} />} />
          <Route path="topics/:topicSlug" element={<TopicDetailView progressApi={progressApi} />} />
          <Route path="problems" element={<ProblemLibraryView progressApi={progressApi} />} />
          <Route path="problems/:problemId" element={<ProblemDetailView progressApi={progressApi} />} />
          <Route path="patterns" element={<PatternsView progressApi={progressApi} />} />
          <Route path="algorithms" element={<AlgorithmsView progressApi={progressApi} />} />
          <Route path="*" element={<Navigate to="/cp-guide" replace />} />
        </Routes>
      </div>
    </div>
  );
}
