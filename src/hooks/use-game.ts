import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Vibration } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

import { bibleCharacters } from '@/data/characters';
import {
  chooseOption,
  createInitialGameState,
  getCharacterNameById,
  getCurrentCharacter,
  getMaxScore,
  getPlayableCharacters,
  getVisibleClues,
  goToNextCharacter,
  replayGame,
  returnToSetup,
  revealNextClue,
  setGameSettings,
  setLanguage,
  startGame,
} from '@/lib/game-engine';
import {
  emptyProgress,
  loadProgress,
  resetProgress,
  saveCompletedGame,
} from '@/lib/progress-storage';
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
  const savedCompletedRoundKey = useRef<string | undefined>(undefined);
  const correctPlayer = useAudioPlayer(require('@/assets/audio/correct.wav'));
  const wrongPlayer = useAudioPlayer(require('@/assets/audio/wrong.wav'));
  const currentCharacter =
    state.roundIds.length > 0 ? getCurrentCharacter(state, characters) : undefined;
  const visibleClues = currentCharacter ? getVisibleClues(currentCharacter, state) : [];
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

    const completedRoundKey = `${state.roundIds.join(',')}:${state.score}:${state.correctAnswers}`;

    if (savedCompletedRoundKey.current === completedRoundKey) {
      return;
    }

    savedCompletedRoundKey.current = completedRoundKey;
    saveCompletedGame(progress, state.score, accuracy).then(setProgress);
  }, [accuracy, progress, state.correctAnswers, state.phase, state.roundIds, state.score]);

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
    currentCharacter,
    visibleClues,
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
    startGame: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => startGame(current, characters));
    },
    revealClue: () =>
      setState((current) =>
        currentCharacter ? revealNextClue(current, currentCharacter) : current
      ),
    chooseAnswer,
    nextCharacter: () => {
      setTimeLeft(TIMED_ROUND_SECONDS);
      setState((current) => goToNextCharacter(current));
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
