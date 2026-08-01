export type Language = 'es' | 'en';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type DifficultyFilter = Difficulty | 'mixed';

export type Testament = 'old' | 'new';

export type TestamentFilter = Testament | 'all';

export type GamePhase = 'setup' | 'playing' | 'handoff' | 'completed';

export type GameMode = 'classic' | 'timed';

export type CharacterCategory = 'all' | 'women' | 'prophets' | 'disciples' | 'kings' | 'leaders';

export type PlayerCount = 1 | 2;

export type GameSettings = {
  mode: GameMode;
  difficulty: DifficultyFilter;
  testament: TestamentFilter;
  category: CharacterCategory;
  rounds: number;
  soundEnabled: boolean;
  players: PlayerCount;
};

export type RoundResult = {
  characterId: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  points: number;
  cluesUsed: number;
  reference?: string;
};

export type PlayerSummary = {
  score: number;
  correctAnswers: number;
  bestStreak: number;
};

export type CategoryRecord = {
  bestScore: number;
  bestAccuracy: number;
};

export type SavedGameProgress = {
  gamesPlayed: number;
  bestScore: number;
  bestAccuracy: number;
  lastScore: number;
  lastAccuracy: number;
  bestStreak: number;
  perfectGames: number;
  oldTestamentCorrect: number;
  newTestamentCorrect: number;
  categoryBests: Partial<Record<CharacterCategory, CategoryRecord>>;
  reviewPromptCount: number;
  lastReviewPromptAtGamesPlayed: number;
  hasRequestedNativeReview: boolean;
};

export type LocalizedText = {
  es: string;
  en: string;
};

export type LocalizedList = {
  es: string[];
  en: string[];
};

export type BibleCharacter = {
  id: string;
  difficulty: Difficulty;
  testament: Testament;
  name: LocalizedText;
  clues: LocalizedList;
  options: LocalizedList;
  reference?: string;
};

export type GameState = {
  phase: GamePhase;
  language: Language;
  settings: GameSettings;
  roundIds: string[];
  roundIndex: number;
  roundOptionIds: string[];
  revealedClues: number;
  freeRevealClues: number;
  selectedOptionId?: string;
  isCorrect?: boolean;
  score: number;
  answered: number;
  correctAnswers: number;
  streak: number;
  bestStreak: number;
  activePlayer: PlayerCount;
  player1Result?: PlayerSummary;
  results: RoundResult[];
  completed: boolean;
};
