import AsyncStorage from '@react-native-async-storage/async-storage';

import { SavedGameProgress } from '@/types/game';

const STORAGE_KEY = 'quien-soy-biblia:progress';

export const emptyProgress: SavedGameProgress = {
  gamesPlayed: 0,
  bestScore: 0,
  bestAccuracy: 0,
  lastScore: 0,
  lastAccuracy: 0,
};

export async function loadProgress() {
  const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

  if (!storedValue) {
    return emptyProgress;
  }

  try {
    return {
      ...emptyProgress,
      ...JSON.parse(storedValue),
    } as SavedGameProgress;
  } catch {
    return emptyProgress;
  }
}

export async function saveCompletedGame(
  currentProgress: SavedGameProgress,
  score: number,
  accuracy: number
) {
  const nextProgress: SavedGameProgress = {
    gamesPlayed: currentProgress.gamesPlayed + 1,
    bestScore: Math.max(currentProgress.bestScore, score),
    bestAccuracy: Math.max(currentProgress.bestAccuracy, accuracy),
    lastScore: score,
    lastAccuracy: accuracy,
  };

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));

  return nextProgress;
}

export async function resetProgress() {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(emptyProgress));

  return emptyProgress;
}
