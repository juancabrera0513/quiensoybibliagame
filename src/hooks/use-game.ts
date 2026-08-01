import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Vibration } from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { isAvailableAsync, requestReview } from 'expo-store-review';

import { bibleCharacters } from '@/data/characters';
import {
  chooseOption,
  createInitialGameState,
  getCharacterNameById,
  getCurrentCharacter,
  getMaxScore,
  getPlayableCharacters,
  getRoundOptionLabels,
  getScoringClueCount,
  getVisibleClues,
  goToNextCharacter,
  pointsForClues,
  replayGame,
  returnToSetup,
  revealClueWithAd,
  revealNextClue,
  setGameSettings,
  setLanguage,
  startGame,
  startNextPlayer as startNextPlayerRound,
} from '@/lib/game-engine';
import {
  emptyProgress,
  loadProgress,
  recordReviewPromptOutcome,
  resetProgress,
  saveCompletedGame,
} from '@/lib/progress-storage';
import { shouldShowReviewPrompt } from '@/lib/review-prompt';
import { GameSettings, Language } from '@/types/game';

const TIMED_ROUND_SECONDS = 20;
const timeoutAnswer = {
  es: 'Sin respuesta',
  en: 'No answer',
};

export function useGame() {
  const characters = useMemo(() => bibleCharacters, []);
  const [state, setState] = useState(() => createInitialGameState(characters, 'es'));
  const [progress, setProgress] = useState(emptyProgress);
  const [timeLeft, setTimeLeft] = useState(TIMED_ROUND_SECONDS);
  const [showReviewPrompt, setShowReviewPrompt] = useState(false);
  const savedCompletedRoundKey = useRef<string | undefined>(undefined);
  const correctPlayer = useAudioPlayer(require('@/assets/audio/correct.wav'));
  const wrongPlayer = useAudioPlayer(require('@/assets/audio/wrong.wav'));
  const currentCharacter =
    state.roundIds.length > 0 ? getCurrentCharacter(state, characters) : undefined;
  const visibleClues = currentCharacter ? getVisibleClues(currentCharacter, state) : [];
  const answerOptions = getRoundOptionLabels(characters, state.roundOptionIds, state.language);
  const selectedOption = getCharacterNameById(characters, state.selectedOptionId, state.language);
  const playableCharacters = getPlayableCharacters(characters, state.settings);
  const totalRounds = state.roundIds.length || state.settings.rounds;
  const accuracy = totalRounds > 0 ? Math.round((state.correctAnswers / totalRounds) * 100) : 0;

  useEffect(() => {
    let isMounted = true;

    loadProgress().then((storedProgress) => {
      if (isMounted) {
        setProgress(storedProgress);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (state.phase !== 'completed') {
      savedCompletedRoundKey.current = undefined;
      return;
    }

    const completedRoundKey = `${state.roundIds.join(',')}:${state.score}:${state.correctAnswers}:${state.activePlayer}`;

    if (savedCompletedRoundKey.current === completedRoundKey) {
      return;
    }

    savedCompletedRoundKey.current = completedRoundKey;

    const player1Accuracy = state.player1Result
      ? totalRounds > 0
        ? Math.round((state.player1Result.correctAnswers / totalRounds) * 100)
        : 0
      : undefined;
    const finalScore = state.player1Result
      ? Math.max(state.player1Result.score, state.score)
      : state.score;
    const finalAccuracy = state.player1Result
      ? Math.max(player1Accuracy ?? 0, accuracy)
      : accuracy;
    const finalBestStreak = Math.max(state.bestStreak, state.player1Result?.bestStreak ?? 0);
    const isPerfect = accuracy === 100 || player1Accuracy === 100;

    let oldTestamentCorrectDelta = 0;
    let newTestamentCorrectDelta = 0;
    state.results.forEach((result) => {
      if (!result.isCorrect) {
        return;
      }
      const character = characters.find((item) => item.id === result.characterId);
      if (character?.testament === 'old') {
        oldTestamentCorrectDelta += 1;
      } else if (character?.testament === 'new') {
        newTestamentCorrectDelta += 1;
      }
    });

    saveCompletedGame(progress, {
      score: finalScore,
      accuracy: finalAccuracy,
      bestStreak: finalBestStreak,
      isPerfect,
      oldTestamentCorrectDelta,
      newTestamentCorrectDelta,
      category: state.settings.category,
    }).then(async (nextProgress) => {
      setProgress(nextProgress);

      if (shouldShowReviewPrompt(nextProgress, finalAccuracy) && (await isAvailableAsync())) {
        const updatedProgress = await recordReviewPromptOutcome(nextProgress, false);
        setProgress(updatedProgress);
        setShowReviewPrompt(true);
      }
    });
  }, [
    accuracy,
    characters,
    progress,
    state.activePlayer,
    state.bestStreak,
    state.correctAnswers,
    state.phase,
    state.player1Result,
    state.results,
    state.roundIds,
    state.score,
    state.settings.category,
    totalRounds,
  ]);

  const chooseAnswer = useCallback(
    (option: string) => {
      if (!currentCharacter || state.selectedOptionId) {
        return;
      }

      const isCorrect = option === currentCharacter.name[state.language];
      if (state.settings.soundEnabled) {
        const player = isCorrect ? correctPlayer : wrongPlayer;
        player.seekTo(0);
        player.play();
        Vibration.vibrate(isCorrect ? 35 : [0, 35, 40, 35]);
      }
      setState((current) => chooseOption(current, characters, option));
    },
    [
      characters,
      correctPlayer,
      currentCharacter,
      state.language,
      state.selectedOptionId,
      state.settings.soundEnabled,
      wrongPlayer,
    ]
  );

  useEffect(() => {
    if (state.phase !== 'playing' || state.settings.mode !== 'timed' || state.selectedOptionId) {
      return;
    }

    if (timeLeft <= 0) {
      const timeout = setTimeout(() => chooseAnswer(timeoutAnswer[state.language]), 0);

      return () => clearTimeout(timeout);
    }

    const timer = setTimeout(() => setTimeLeft((current) => current - 1), 1000);

    return () => clearTimeout(timer);
  }, [chooseAnswer, state.language, state.phase, state.selectedOptionId, state.settings.mode, timeLeft]);

  function clearProgress() {
    resetProgress().then(setProgress);
  }

  return {
    state,
    characters,
    showReviewPrompt,
    dismissReviewPrompt: () => setShowReviewPrompt(false),
    acceptReviewPrompt: () => {
      requestReview();
      recordReviewPromptOutcome(progress, true).then(setProgress);
    },
    currentCharacter,
    visibleClues,
    answerOptions,
    selectedOption,
    playableCharacters,
    progress,
    timeLeft,
    timedRoundSeconds: TIMED_ROUND_SECONDS,
    totalRounds,
    maxScore: getMaxScore(totalRounds),
    accuracy,
    canRevealMore:
      !!currentCharacter &&
      !state.selectedOptionId &&
      state.revealedClues < currentCharacter.clues[state.language].length,
    currentPoints: pointsForClues(getScoringClueCount(state)),
    revealCost: Math.max(
      0,
      pointsForClues(getScoringClueCount(state)) - pointsForClues(getScoringClueCount(state) + 1)
    ),
    startGame: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => startGame(current, characters));
    },
    startNextPlayer: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => startNextPlayerRound(current, characters));
    },
    revealClue: () =>
      setState((current) =>
        currentCharacter ? revealNextClue(current, currentCharacter) : current
      ),
    revealClueWithAd: useCallback(() => {
      setState((current) =>
        currentCharacter ? revealClueWithAd(current, currentCharacter) : current
      );
    }, [currentCharacter]),
    chooseAnswer,
    nextCharacter: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => goToNextCharacter(current, characters));
    },
    replayGame: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => replayGame(current, characters));
    },
    returnToSetup: () => setState((current) => returnToSetup(current, characters)),
    resetProgress: clearProgress,
    changeLanguage: (language: Language) => setState((current) => setLanguage(current, language)),
    changeSettings: (settings: Partial<GameSettings>) =>
      setState((current) => setGameSettings(current, characters, settings)),
  };
}
