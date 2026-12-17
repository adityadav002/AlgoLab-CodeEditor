import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'algo_dsa_progress_v1';

export const PROBLEM_STATUSES = {
  not_started: { label: 'Not Started', color: 'var(--text-muted)' },
  attempted: { label: 'Attempted', color: 'var(--status-warning)' },
  solved: { label: 'Solved', color: 'var(--status-success)' },
  review_needed: { label: 'Review Needed', color: 'var(--status-info)' },
};

const INITIAL_PROGRESS = {
  problemStatuses: {},
  completedTopics: {},
  bookmarks: {
    problems: [],
    topics: [],
    patterns: [],
    algorithms: [],
  },
  lastVisited: null,
  recentProblems: [],
};

export function useDsaProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_PROGRESS;
    } catch {
      return INITIAL_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const getProblemStatus = useCallback(
    (problemId) => progress.problemStatuses?.[problemId] || 'not_started',
    [progress.problemStatuses]
  );

  const setProblemStatus = useCallback((problemId, status) => {
    setProgress((prev) => {
      const nextStatuses = { ...(prev.problemStatuses || {}) };
      if (status === 'not_started') {
        delete nextStatuses[problemId];
      } else {
        nextStatuses[problemId] = status;
      }
      return { ...prev, problemStatuses: nextStatuses };
    });
  }, []);

  const isTopicCompleted = useCallback(
    (slug) => Boolean(progress.completedTopics?.[slug]),
    [progress.completedTopics]
  );

  const toggleTopicCompleted = useCallback((slug) => {
    setProgress((prev) => ({
      ...prev,
      completedTopics: {
        ...(prev.completedTopics || {}),
        [slug]: !prev.completedTopics?.[slug],
      },
    }));
  }, []);

  const isBookmarked = useCallback(
    (category, id) => Boolean(progress.bookmarks?.[category]?.includes(id)),
    [progress.bookmarks]
  );

  const toggleBookmark = useCallback((category, id) => {
    setProgress((prev) => {
      const currentList = prev.bookmarks?.[category] || [];
      const exists = currentList.includes(id);
      const nextList = exists
        ? currentList.filter((item) => item !== id)
        : [id, ...currentList];
      return {
        ...prev,
        bookmarks: {
          ...(prev.bookmarks || {}),
          [category]: nextList,
        },
      };
    });
  }, []);

  const recordProblemVisit = useCallback((problem) => {
    if (!problem?.id) return;
    setProgress((prev) => {
      if (
        prev.lastVisited?.type === 'problem' &&
        prev.lastVisited?.id === problem.id &&
        prev.recentProblems?.[0] === problem.id
      ) {
        return prev;
      }
      const recent = (prev.recentProblems || []).filter((id) => id !== problem.id);
      return {
        ...prev,
        recentProblems: [problem.id, ...recent].slice(0, 8),
        lastVisited: {
          type: 'problem',
          id: problem.id,
          title: `${problem.id} · ${problem.title}`,
          path: `/cp-guide/problems/${problem.id}`,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const recordTopicVisit = useCallback((section) => {
    if (!section?.slug) return;
    setProgress((prev) => {
      if (prev.lastVisited?.type === 'topic' && prev.lastVisited?.id === section.slug) {
        return prev;
      }
      return {
        ...prev,
        lastVisited: {
          type: 'topic',
          id: section.slug,
          title: section.fullName,
          path: `/cp-guide/topics/${section.slug}`,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  return {
    progress,
    getProblemStatus,
    setProblemStatus,
    isTopicCompleted,
    toggleTopicCompleted,
    isBookmarked,
    toggleBookmark,
    recordProblemVisit,
    recordTopicVisit,
  };
}

