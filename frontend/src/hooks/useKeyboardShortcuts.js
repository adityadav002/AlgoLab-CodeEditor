import { useEffect, useRef } from 'react';

export function useKeyboardShortcuts(shortcuts) {
  const shortcutsRef = useRef(shortcuts);

  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      shortcutsRef.current.forEach(({ key, ctrlKey, shiftKey, altKey, action }) => {
        if (
          e.key.toLowerCase() === key.toLowerCase() &&
          !!e.ctrlKey === !!ctrlKey &&
          !!e.shiftKey === !!shiftKey &&
          !!e.altKey === !!altKey
        ) {
          e.preventDefault();
          action();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
