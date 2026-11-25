import { useState, useEffect, useCallback } from 'react';
import {
  PlayerProgressState,
  INITIAL_PROGRESS_STATE,
  loadPlayerProgress,
  savePlayerProgress,
  recordLevelCompletion,
} from '../storage/progress';

let globalState = INITIAL_PROGRESS_STATE;
const listeners = new Set<(state: PlayerProgressState) => void>();

function notify(newState: PlayerProgressState) {
  globalState = newState;
  listeners.forEach((listener) => listener(newState));
  savePlayerProgress(newState);
}

export function useGameProgress() {
  const [state, setState] = useState<PlayerProgressState>(globalState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    loadPlayerProgress().then((loaded) => {
      if (mounted) {
        globalState = loaded;
        setState(loaded);
        setIsLoading(false);
      }
    });

    const handler = (s: PlayerProgressState) => {
      setState(s);
    };
    listeners.add(handler);

    return () => {
      mounted = false;
      listeners.delete(handler);
    };
  }, []);

  const completeLevel = useCallback((levelId: number, stars: number, moves?: number, timeSeconds?: number) => {
    const updated = recordLevelCompletion(globalState, levelId, stars, moves, timeSeconds);
    notify(updated);
  }, []);

  const setCurrentLevel = useCallback((levelId: number) => {
    const updated = { ...globalState, currentLevel: levelId };
    notify(updated);
  }, []);

  const updateSettings = useCallback((settings: Partial<PlayerProgressState['settings']>) => {
    const updated = {
      ...globalState,
      settings: { ...globalState.settings, ...settings },
    };
    notify(updated);
  }, []);

  const resetAllProgress = useCallback(() => {
    notify(INITIAL_PROGRESS_STATE);
  }, []);

  return {
    progress: state,
    isLoading,
    completeLevel,
    setCurrentLevel,
    updateSettings,
    resetAllProgress,
  };
}
