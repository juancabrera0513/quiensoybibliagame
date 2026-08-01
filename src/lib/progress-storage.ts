import AsyncStorage from '@react-native-async-storage/async-storage';

import { CharacterCategory, SavedGameProgress } from '@/types/game';

const STORAGE_KEY = 'quien-soy-biblia:progress';

export const emptyProgress: SavedGameProgress = {
  gamesPlayed: 0,
  bestScore: 0,
  bestAccuracy: 0,
  lastScore: 0,
  lastAccuracy: 0,
  bestStreak: 0,
  perfectGames: 0,
  oldTestamentCorrect: 0,
  newTestamentCorrect: 0,
  categoryBests: {},
  reviewPromptCount: 0,
  lastReviewPromptAtGamesPlayed: 0,
  hasRequestedNativeReview: false,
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

export type CompletedGameStats = {
  score: number;
  accuracy: number;
  bestStreak: number;
  isPerfect: boolean;
  oldTestamentCorrectDelta: number;
  newTestamentCorrectDelta: number;
  category: CharacterCategory;
};

export async function saveCompletedGame(
  currentProgress: SavedGameProgress,
  stats: CompletedGameStats
) {
  const previousCategoryRecord = currentProgress.categoryBests[stats.category];

  const nextProgress: SavedGameProgress = {
    ...currentProgress,
    gamesPlayed: currentProgress.gamesPlayed + 1,
    bestScore: Math.max(currentProgress.bestScore, stats.score),
    bestAccuracy: Math.max(currentProgress.bestAccuracy, stats.accuracy),
    lastScore: stats.score,
    lastAccuracy: stats.accuracy,
    bestStreak: Math.max(currentProgress.bestStreak, stats.bestStreak),
    perfectGames: currentProgress.perfectGames + (stats.isPerfect ? 1 : 0),
    oldTestamentCorrect: currentProgress.oldTestamentCorrect + stats.oldTestamentCorrectDelta,
    newTestamentCorrect: currentProgress.newTestamentCorrect + stats.newTestamentCorrectDelta,
    categoryBests: {
      ...currentProgress.categoryBests,
      [stats.category]: {
        bestScore: Math.max(previousCategoryRecord?.bestScore ?? 0, stats.score),
        bestAccuracy: Math.max(previousCategoryRecord?.bestAccuracy ?? 0, stats.accuracy),
      },
    },
  };

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));

  return nextProgress;
}

export async function recordReviewPromptOutcome(
  currentProgress: SavedGameProgress,
  requestedNativeReview: boolean
) {
  const nextProgress: SavedGameProgress = {
    ...currentProgress,
    reviewPromptCount: currentProgress.reviewPromptCount + 1,
    lastReviewPromptAtGamesPlayed: currentProgress.gamesPlayed,
    hasRequestedNativeReview: currentProgress.hasRequestedNativeReview || requestedNativeReview,
  };

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));

  return nextProgress;
}

export async function resetProgress() {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(emptyProgress));

  return emptyProgress;
}
