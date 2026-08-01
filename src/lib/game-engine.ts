import { BibleCharacter, GameSettings, GameState, Language, PlayerSummary } from '@/types/game';

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  mode: 'classic',
  difficulty: 'mixed',
  testament: 'all',
  category: 'all',
  rounds: 10,
  soundEnabled: true,
  players: 1,
};

const STREAK_BONUS_THRESHOLD = 3;
const STREAK_BONUS_POINTS = 1;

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
    'rahab',
    'abigail',
    'dorcas',
    'febe',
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
    'eliseo',
    'natan',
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
    'santiago',
    'judas-iscariote',
    'lucas',
    'marcos',
    'apolos',
    'aquila',
  ]),
  kings: new Set(['david', 'salomon', 'saul', 'ester', 'josias', 'ciro']),
  leaders: new Set([
    'moises',
    'josue',
    'nehemias',
    'gedeon',
    'debora',
    'caleb',
    'aaron',
    'abraham',
    'esdras',
    'mardoqueo',
    'ciro',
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
    roundOptionIds: [],
    revealedClues: 1,
    freeRevealClues: 0,
    score: 0,
    answered: 0,
    correctAnswers: 0,
    streak: 0,
    bestStreak: 0,
    activePlayer: 1,
    player1Result: undefined,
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
  const firstCharacter = characters.find((character) => character.id === roundIds[0]);

  return {
    ...state,
    phase: 'playing',
    settings,
    roundIds,
    roundIndex: 0,
    roundOptionIds: firstCharacter ? buildRoundOptionIds(characters, firstCharacter) : [],
    revealedClues: 1,
    freeRevealClues: 0,
    selectedOptionId: undefined,
    isCorrect: undefined,
    score: 0,
    answered: 0,
    correctAnswers: 0,
    streak: 0,
    bestStreak: 0,
    activePlayer: 1,
    player1Result: undefined,
    results: [],
    completed: false,
  };
}

export function startNextPlayer(state: GameState, characters: BibleCharacter[]): GameState {
  const playableCharacters = getPlayableCharacters(characters, state.settings);
  const unusedCharacters = playableCharacters.filter(
    (character) => !state.roundIds.includes(character.id)
  );
  const pool = unusedCharacters.length >= state.settings.rounds ? unusedCharacters : playableCharacters;
  const roundIds = shuffle(pool.map((character) => character.id)).slice(0, state.settings.rounds);
  const firstCharacter = characters.find((character) => character.id === roundIds[0]);
  const player1Result: PlayerSummary = {
    score: state.score,
    correctAnswers: state.correctAnswers,
    bestStreak: state.bestStreak,
  };

  return {
    ...state,
    phase: 'playing',
    activePlayer: 2,
    player1Result,
    roundIds,
    roundIndex: 0,
    roundOptionIds: firstCharacter ? buildRoundOptionIds(characters, firstCharacter) : [],
    revealedClues: 1,
    freeRevealClues: 0,
    selectedOptionId: undefined,
    isCorrect: undefined,
    score: 0,
    answered: 0,
    correctAnswers: 0,
    streak: 0,
    bestStreak: 0,
    results: [],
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

export function revealClueWithAd(state: GameState, character: BibleCharacter): GameState {
  if (
    state.completed ||
    state.phase !== 'playing' ||
    state.revealedClues >= character.clues[state.language].length
  ) {
    return state;
  }

  return {
    ...state,
    revealedClues: state.revealedClues + 1,
    freeRevealClues: state.freeRevealClues + 1,
  };
}

export function getScoringClueCount(state: GameState) {
  return Math.max(1, state.revealedClues - state.freeRevealClues);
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
  const nextStreak = isCorrect ? state.streak + 1 : 0;
  const streakBonus = isCorrect && nextStreak >= STREAK_BONUS_THRESHOLD ? STREAK_BONUS_POINTS : 0;
  const points = isCorrect ? pointsForClues(getScoringClueCount(state)) + streakBonus : 0;

  return {
    ...state,
    selectedOptionId,
    isCorrect,
    score: state.score + points,
    answered: state.answered + 1,
    correctAnswers: isCorrect ? state.correctAnswers + 1 : state.correctAnswers,
    streak: nextStreak,
    bestStreak: Math.max(state.bestStreak, nextStreak),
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

export function goToNextCharacter(state: GameState, characters: BibleCharacter[]): GameState {
  const isLastRound = state.roundIndex >= state.roundIds.length - 1;

  if (isLastRound) {
    const isHandoffToPlayerTwo = state.settings.players === 2 && state.activePlayer === 1;

    return {
      ...state,
      phase: isHandoffToPlayerTwo ? 'handoff' : 'completed',
      completed: !isHandoffToPlayerTwo,
    };
  }

  const nextRoundIndex = state.roundIndex + 1;
  const nextCharacter = characters.find(
    (character) => character.id === state.roundIds[nextRoundIndex]
  );

  return {
    ...state,
    roundIndex: nextRoundIndex,
    roundOptionIds: nextCharacter ? buildRoundOptionIds(characters, nextCharacter) : [],
    revealedClues: 1,
    freeRevealClues: 0,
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

export function getRoundOptionLabels(
  characters: BibleCharacter[],
  optionIds: string[],
  language: Language
) {
  return optionIds
    .map((id) => characters.find((character) => character.id === id)?.name[language])
    .filter((name): name is string => Boolean(name));
}

export function getMaxScore(totalRounds: number) {
  const streakBonusRounds = Math.max(0, totalRounds - (STREAK_BONUS_THRESHOLD - 1));

  return totalRounds * pointsForClues(1) + streakBonusRounds * STREAK_BONUS_POINTS;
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

function getCharacterCategories(characterId: string) {
  return (Object.keys(categoryIds) as (keyof typeof categoryIds)[]).filter((category) =>
    categoryIds[category].has(characterId)
  );
}

function buildRoundOptionIds(characters: BibleCharacter[], character: BibleCharacter): string[] {
  const categories = getCharacterCategories(character.id);
  const categoryPool = characters.filter(
    (candidate) =>
      candidate.id !== character.id &&
      categories.some((category) => categoryIds[category].has(candidate.id))
  );
  const testamentPool = characters.filter(
    (candidate) => candidate.id !== character.id && candidate.testament === character.testament
  );
  const otherPool = characters.filter((candidate) => candidate.id !== character.id);
  const pool = categoryPool.length >= 3 ? categoryPool : testamentPool.length >= 3 ? testamentPool : otherPool;
  const distractorIds = shuffle(pool)
    .slice(0, 3)
    .map((candidate) => candidate.id);

  return shuffle([character.id, ...distractorIds]);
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
