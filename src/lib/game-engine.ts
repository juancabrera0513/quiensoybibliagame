import { BibleCharacter, GameSettings, GameState, Language } from '@/types/game';

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  mode: 'classic',
  difficulty: 'mixed',
  testament: 'all',
  category: 'all',
  rounds: 10,
  soundEnabled: true,
};

const categoryIds = {
  women: new Set([
    'maria',
    'ester',
    'rut',
    'maria-magdalena',
    'debora',
    'eva',
    'sara',
    'rebecca',
    'raquel',
    'miriam',
    'ana',
    'marta',
    'elisabet',
    'lidia',
    'priscila',
  ]),
  prophets: new Set([
    'moises',
    'daniel',
    'elias',
    'juan-bautista',
    'samuel',
    'isaias',
    'jeremias',
    'ezequiel',
    'debora',
  ]),
  disciples: new Set([
    'pedro',
    'pablo',
    'juan',
    'mateo',
    'andres',
    'felipe',
    'tomas',
    'timoteo',
    'bernabe',
    'silas',
  ]),
  kings: new Set(['david', 'salomon', 'saul', 'ester']),
  leaders: new Set([
    'moises',
    'josue',
    'nehemias',
    'gedeon',
    'debora',
    'caleb',
    'aaron',
    'abraham',
  ]),
};

export function createInitialGameState(
  characters: BibleCharacter[],
  language: Language = 'es'
): GameState {
  return createSetupState(characters, language, DEFAULT_GAME_SETTINGS);
}

export function createSetupState(
  characters: BibleCharacter[],
  language: Language,
  settings: GameSettings
): GameState {
  const normalizedSettings = normalizeSettings(characters, settings);

  return {
    phase: 'setup',
    language,
    settings: normalizedSettings,
    roundIds: [],
    roundIndex: 0,
    revealedClues: 1,
    score: 0,
    answered: 0,
    correctAnswers: 0,
    results: [],
    completed: false,
  };
}

export function startGame(state: GameState, characters: BibleCharacter[]): GameState {
  const settings = normalizeSettings(characters, state.settings);
  const playableCharacters = getPlayableCharacters(characters, settings);
  const roundIds = shuffle(playableCharacters.map((character) => character.id)).slice(
    0,
    settings.rounds
  );

  return {
    ...state,
    phase: 'playing',
    settings,
    roundIds,
    roundIndex: 0,
    revealedClues: 1,
    selectedOptionId: undefined,
    isCorrect: undefined,
    score: 0,
    answered: 0,
    correctAnswers: 0,
    results: [],
    completed: false,
  };
}

export function getCurrentCharacter(
  state: GameState,
  characters: BibleCharacter[]
): BibleCharacter {
  const currentId = state.roundIds[state.roundIndex];
  const character = characters.find((item) => item.id === currentId);

  if (!character) {
    throw new Error(`Character not found: ${currentId}`);
  }

  return character;
}

export function getVisibleClues(character: BibleCharacter, state: GameState) {
  return character.clues[state.language].slice(0, state.revealedClues);
}

export function revealNextClue(state: GameState, character: BibleCharacter): GameState {
  if (state.completed || state.phase !== 'playing') {
    return state;
  }

  return {
    ...state,
    revealedClues: Math.min(state.revealedClues + 1, character.clues[state.language].length),
  };
}

export function chooseOption(
  state: GameState,
  characters: BibleCharacter[],
  option: string
): GameState {
  if (state.selectedOptionId || state.phase !== 'playing') {
    return state;
  }

  const currentCharacter = getCurrentCharacter(state, characters);
  const selectedCharacter = findCharacterByLocalizedName(characters, option, state.language);
  const selectedOptionId = selectedCharacter?.id ?? option;
  const isCorrect = selectedOptionId === currentCharacter.id;
  const points = isCorrect ? pointsForClues(state.revealedClues) : 0;

  return {
    ...state,
    selectedOptionId,
    isCorrect,
    score: state.score + points,
    answered: state.answered + 1,
    correctAnswers: isCorrect ? state.correctAnswers + 1 : state.correctAnswers,
    results: [
      ...state.results,
      {
        characterId: currentCharacter.id,
        selectedAnswer: option,
        correctAnswer: currentCharacter.name[state.language],
        isCorrect,
        points,
        cluesUsed: state.revealedClues,
        reference: currentCharacter.reference,
      },
    ],
  };
}

export function goToNextCharacter(state: GameState): GameState {
  const isLastRound = state.roundIndex >= state.roundIds.length - 1;

  if (isLastRound) {
    return {
      ...state,
      phase: 'completed',
      completed: true,
    };
  }

  return {
    ...state,
    roundIndex: state.roundIndex + 1,
    revealedClues: 1,
    selectedOptionId: undefined,
    isCorrect: undefined,
  };
}

export function replayGame(state: GameState, characters: BibleCharacter[]): GameState {
  return startGame(state, characters);
}

export function returnToSetup(state: GameState, characters: BibleCharacter[]): GameState {
  return createSetupState(characters, state.language, state.settings);
}

export function setLanguage(state: GameState, language: Language): GameState {
  return {
    ...state,
    language,
  };
}

export function setGameSettings(
  state: GameState,
  characters: BibleCharacter[],
  settings: Partial<GameSettings>
): GameState {
  return {
    ...state,
    settings: normalizeSettings(characters, {
      ...state.settings,
      ...settings,
    }),
  };
}

export function getCharacterNameById(
  characters: BibleCharacter[],
  id: string | undefined,
  language: Language
) {
  if (!id) {
    return undefined;
  }

  return characters.find((character) => character.id === id)?.name[language] ?? id;
}

export function getPlayableCharacters(characters: BibleCharacter[], settings: GameSettings) {
  return characters.filter((character) => {
    const difficultyMatches =
      settings.difficulty === 'mixed' || character.difficulty === settings.difficulty;
    const testamentMatches =
      settings.testament === 'all' || character.testament === settings.testament;
    const categoryMatches =
      settings.category === 'all' || categoryIds[settings.category].has(character.id);

    return difficultyMatches && testamentMatches && categoryMatches;
  });
}

export function getMaxScore(totalRounds: number) {
  return totalRounds * pointsForClues(1);
}

export function pointsForClues(revealedClues: number) {
  return Math.max(1, 4 - revealedClues);
}

function normalizeSettings(characters: BibleCharacter[], settings: GameSettings): GameSettings {
  const playableCount = getPlayableCharacters(characters, settings).length;
  const fallbackSettings =
    playableCount > 0
      ? settings
      : {
          ...settings,
          difficulty: 'mixed' as const,
          testament: 'all' as const,
          category: 'all' as const,
        };
  const fallbackCount = getPlayableCharacters(characters, fallbackSettings).length;

  return {
    ...fallbackSettings,
    rounds: Math.min(Math.max(3, fallbackSettings.rounds), fallbackCount),
  };
}

function findCharacterByLocalizedName(
  characters: BibleCharacter[],
  option: string,
  language: Language
) {
  return characters.find((character) => character.name[language] === option);
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}
