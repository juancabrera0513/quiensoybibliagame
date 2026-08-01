import { SavedGameProgress } from '@/types/game';

const GAMES_BEFORE_FIRST_PROMPT = 3;
const COOLDOWN_GAMES_BETWEEN_PROMPTS = 10;
const MAX_PROMPTS = 3;
const MIN_ACCURACY_FOR_PROMPT = 60;

export function shouldShowReviewPrompt(progress: SavedGameProgress, lastGameAccuracy: number) {
  if (progress.hasRequestedNativeReview) {
    return false;
  }

  if (progress.reviewPromptCount >= MAX_PROMPTS) {
    return false;
  }

  if (lastGameAccuracy < MIN_ACCURACY_FOR_PROMPT) {
    return false;
  }

  if (progress.reviewPromptCount === 0) {
    return progress.gamesPlayed >= GAMES_BEFORE_FIRST_PROMPT;
  }

  const gamesSinceLastPrompt = progress.gamesPlayed - progress.lastReviewPromptAtGamesPlayed;

  return gamesSinceLastPrompt >= COOLDOWN_GAMES_BETWEEN_PROMPTS;
}
