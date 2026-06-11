import { useEffect } from 'react';

interface ShortcutHandlers {
  onToggleTheme?: () => void;
  onReset?: () => void;
  onFocusForm?: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }

      if (e.key === 'd' && e.altKey) {
        e.preventDefault();
        handlers.onToggleTheme?.();
      }
      if (e.key === 'r' && e.altKey) {
        e.preventDefault();
        handlers.onReset?.();
      }
      if (e.key === 'f' && e.altKey) {
        e.preventDefault();
        handlers.onFocusForm?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers]);
}
