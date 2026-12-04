
import { useEffect, useState } from 'react';

import {
  clues,
  investigationActs,
  type ActId,
} from '../data/investigation';

const STORAGE_KEY = 'future-store-investigation';

function useInvestigation() {
  const [discoveredClues, setDiscoveredClues] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save progress automatically
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(discoveredClues)
    );
  }, [discoveredClues]);

  // Check whether a clue has already been discovered
  function isDiscovered(clueId: string) {
    return discoveredClues.includes(clueId);
  }

  // Count discovered clues in an act
  function getActProgress(actId: ActId) {
    const actClues = clues.filter(
      (clue) => clue.actId === actId
    );

    const discovered = actClues.filter(
      (clue) => isDiscovered(clue.id)
    ).length;

    return {
      discovered,
      total: actClues.length,
      completed: discovered === actClues.length,
    };
  }

  // Check whether an act is unlocked
  function isActUnlocked(actId: ActId) {
    if (actId === 1) return true;

    const previousAct = (actId - 1) as ActId;

    return getActProgress(previousAct).completed;
  }

  // Register a new discovery
  function discoverClue(clueId: string) {
    const clue = clues.find((item) => item.id === clueId);

    if (!clue) return;

    if (!isActUnlocked(clue.actId)) return;

    setDiscoveredClues((previous) => {
      if (previous.includes(clueId)) {
        return previous;
      }

      return [...previous, clueId];
    });
  }

  // Overall progress
  const totalDiscovered = discoveredClues.length;
  const totalClues = clues.length;

  const currentAct = investigationActs.find(
    (act) => !getActProgress(act.id).completed
  );

  const investigationCompleted = totalDiscovered === totalClues;

  return {
    discoveredClues,
    totalDiscovered,
    totalClues,
    currentAct,
    investigationCompleted,
    isDiscovered,
    getActProgress,
    isActUnlocked,
    discoverClue,
  };
}

export default useInvestigation;
